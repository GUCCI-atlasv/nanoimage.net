import { GIFEncoder, quantize, applyPalette } from './gifenc/gifenc.esm.js';

// Exclusive decimal limits. A file exactly at the displayed limit needs another pass.
const LIMITS = new Map([
  ['50mb', 50_000_000], ['25mb', 25_000_000], ['20mb', 20_000_000],
  ['10mb', 10_000_000], ['discord', 8_000_000], ['5mb', 5_000_000],
  ['512kb', 512_000], ['256kb', 256_000],
]);

export function byteLimit(key, customKB) {
  if (key !== 'custom') return LIMITS.get(key) ?? null;
  const kb = Number(customKB);
  return Number.isSafeInteger(kb) && kb > 0 && Number.isSafeInteger(kb * 1000) ? kb * 1000 : null;
}

const state = { file: null, frames: [], width: 0, height: 0, delays: [], resultUrl: null };
const $ = (sel) => document.querySelector(sel);
const local = (en, zh) => $('.gc-wrap')?.dataset.gcLang === 'zh' ? zh : en;
const exact = (n) => n.toLocaleString('en-US') + ' B';
const fmtBytes = (n) => n < 1000 ? exact(n) : n < 1_000_000
  ? Math.floor(n / 100) / 10 + ' KB' : Math.floor(n / 10_000) / 100 + ' MB';

function setStatus(msg, isError) {
  const el = $('#gc-status');
  if (!el) return;
  el.textContent = msg || '';
  el.classList.toggle('gc-error', !!isError);
}

function decodeGif(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const reader = new GifReader(bytes);
  const w = reader.width, h = reader.height;
  const frames = [], delays = [];
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  // Compose frames with simple disposal handling via full RGBA blit
  const composed = ctx.createImageData(w, h);
  for (let i = 0; i < reader.numFrames(); i++) {
    const info = reader.frameInfo(i);
    delays.push((info.delay || 10) * 10);
    const pixels = new Uint8ClampedArray(w * h * 4);
    reader.decodeAndBlitFrameRGBA(i, pixels);
    // overlay onto composed
    for (let p = 0; p < pixels.length; p += 4) {
      if (pixels[p+3] === 0) continue;
      composed.data[p] = pixels[p];
      composed.data[p+1] = pixels[p+1];
      composed.data[p+2] = pixels[p+2];
      composed.data[p+3] = pixels[p+3];
    }
    frames.push(new ImageData(new Uint8ClampedArray(composed.data), w, h));
    if (info.disposal === 2) {
      // clear frame region — approximate clear all
      composed.data.fill(0);
    }
  }
  return { width: w, height: h, frames, delays, repeat: reader.loopCount() ?? -1 };
}

function scaleImageData(imageData, tw, th) {
  const c1 = document.createElement('canvas');
  c1.width = imageData.width; c1.height = imageData.height;
  c1.getContext('2d').putImageData(imageData, 0, 0);
  const c2 = document.createElement('canvas');
  c2.width = tw; c2.height = th;
  const ctx = c2.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c1, 0, 0, tw, th);
  return ctx.getImageData(0, 0, tw, th);
}

export function encodeGif(frames, delays, opts) {
  const encoder = GIFEncoder();
  const skip = Math.max(1, opts.frameSkip | 0);
  const { width: tw, height: th, colors } = opts;
  for (let i = 0; i < frames.length; i += skip) {
    let frame = frames[i];
    if (frame.width !== tw || frame.height !== th) frame = scaleImageData(frame, tw, th);
    const palette = quantize(frame.data, colors, { format: 'rgb565' });
    const indexed = applyPalette(frame.data, palette);
    // Each retained frame occupies the whole interval up to the next one.
    let remaining = 0;
    for (let j = i; j < Math.min(i + skip, frames.length); j++) remaining += delays[j] || 100;
    // GIF frame delays are unsigned 16-bit counts of hundredths of a second.
    while (remaining > 0) {
      const delay = Math.min(remaining, 655_350);
      encoder.writeFrame(indexed, tw, th, { palette, delay, repeat: opts.repeat ?? 0 });
      remaining -= delay;
    }
  }
  encoder.finish();
  return new Blob([encoder.bytes()], { type: 'image/gif' });
}

// Retain the smallest candidate even if a subsequent attempt is larger.
export function fitGif(source, { limit, scale, frameSkip, colors }, encode = encodeGif) {
  if (!Number.isSafeInteger(limit) || limit <= 0) throw new RangeError('Invalid GIF size limit');
  let blob = source.file;
  const colorSteps = [256, 128, 64, 32].filter(c => c <= colors);
  // Keep frame sampling under the user's control. Try reduced palettes and scales first.
  outer: for (const multiplier of [1, 0.85, 0.7, 0.55]) {
    const width = Math.max(1, Math.round(source.width * scale * multiplier));
    const height = Math.max(1, Math.round(source.height * scale * multiplier));
    for (const c of colorSteps) {
      const candidate = encode(source.frames, source.delays, {
        width, height, colors: c, frameSkip, repeat: source.repeat,
      });
      if (candidate.size < blob.size) blob = candidate;
      if (blob.size < limit) break outer;
    }
  }
  return { blob, met: blob.size < limit, keptOriginal: blob === source.file };
}

function resetResult() {
  if (state.resultUrl) {
    URL.revokeObjectURL(state.resultUrl);
    state.resultUrl = null;
    window.dispatchEvent(new Event('nanoimage:gif-reset'));
  }
  const dl = $('#gc-download');
  dl.hidden = true;
  dl.removeAttribute('href');
  dl.removeAttribute('download');
  $('#gc-preview-after').hidden = true;
  $('#gc-preview-after').removeAttribute('src');
  $('#gc-after-size').textContent = '—';
}

function updateLimit() {
  const preset = $('#gc-preset').value;
  $('#gc-custom-wrap').hidden = preset !== 'custom';
  const limit = byteLimit(preset, $('#gc-custom-kb').value);
  $('#gc-limit').textContent = limit
    ? local(`Target < ${exact(limit)}`, `目标小于 ${exact(limit)}`)
    : local('Enter a positive whole number of KB.', '请填写大于零的整数 KB。');
  $('#gc-compress').disabled = !limit;
  return limit;
}

function compressToTarget() {
  resetResult();
  const limit = updateLimit();
  if (!state.frames.length || !limit) return;
  const t0 = performance.now();
  const presetKey = $('#gc-preset').value;
  const slug = location.pathname.includes('compress-gif-for-discord') ? 'compress-gif-for-discord' : 'gif-compressor';
  setStatus(local('Compressing locally…', '正在本地压缩…'));
  const { blob, met, keptOriginal } = fitGif(state, {
    limit,
    scale: Number($('#gc-scale').value) / 100,
    frameSkip: Number($('#gc-frame-skip').value),
    colors: Number($('#gc-colors').value),
  });
  const size = exact(blob.size);
  const target = exact(limit);
  if (!met) {
    setStatus(local(
      `Target missed. Smallest file ${size}. Aim below ${target}. Reduce scale, increase frame skip or choose a larger limit.`,
      `最小结果为 ${size}，未能压到 ${target} 以下。请缩小尺寸、增加抽帧间隔或放宽限制。`
    ), true);
    return;
  }

  state.resultUrl = URL.createObjectURL(blob);
  const preview = $('#gc-preview-after');
  preview.src = state.resultUrl; preview.hidden = false;
  $('#gc-after-size').textContent = fmtBytes(blob.size);
  const dl = $('#gc-download');
  dl.hidden = false; dl.href = state.resultUrl;
  const base = (state.file.name || 'image').replace(/\.gif$/i, '');
  const outName = keptOriginal ? (state.file.name || 'image.gif') : (base + '-compressed.gif');
  dl.download = outName;
  setStatus(keptOriginal
    ? local(`Original kept. ${size} < ${target}.`, `原图已达标，保留原图。${size} < ${target}。`)
    : local(`Target met. ${size} < ${target}.`, `已达标。${size} < ${target}。`));
  window.dispatchEvent(new CustomEvent('nanoimage:gif-compressed', {
    detail: { blob, fileName: outName },
  }));
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'tool_process_complete', {
      tool_slug: slug,
      duration_ms: Math.round(performance.now() - t0),
      input_kb: Math.round(state.file.size / 1024),
      output_kb: Math.round(blob.size / 1024),
      preset_used: presetKey,
      kept_original: keptOriginal,
    });
  }
}

async function onFile(file) {
  resetResult();
  state.frames = [];
  state.file = null;
  $('#gc-actions').hidden = true;
  $('#gc-before-size').textContent = '—';
  $('#gc-preview-before').hidden = true;
  $('#gc-preview-before').removeAttribute('src');
  $('#gc-meta').textContent = '';
  $('#gc-filename').textContent = '';
  if (!file || (file.type !== 'image/gif' && !/\.gif$/i.test(file.name))) {
    setStatus(local('Please choose a GIF file.', '请选择 GIF 文件。'), true);
    return;
  }
  state.file = file;
  $('#gc-before-size').textContent = fmtBytes(file.size);
  $('#gc-filename').textContent = file.name;
  setStatus(local('Reading GIF…', '正在读取 GIF…'));
  const actions = $('#gc-actions');
  try {
    const data = await file.arrayBuffer();
    if (file !== state.file || !actions.isConnected) return;
    const decoded = decodeGif(data);
    const c = document.createElement('canvas');
    c.width = decoded.width; c.height = decoded.height;
    c.getContext('2d').putImageData(decoded.frames[0], 0, 0);
    $('#gc-preview-before').src = c.toDataURL('image/png');
    $('#gc-preview-before').hidden = false;
    const n = decoded.frames.length;
    $('#gc-meta').textContent = `${decoded.width}×${decoded.height} · ${n} ` + local('frames', '帧') + ' · ' + exact(file.size);
    Object.assign(state, decoded);
    setStatus(local('Choose a target and compress.', '选择目标大小后开始压缩。'));
    actions.hidden = false;
    updateLimit();
    if (typeof window.gtag === 'function') {
      const slug = location.pathname.includes('compress-gif-for-discord') ? 'compress-gif-for-discord' : 'gif-compressor';
      window.gtag('event', 'tool_file_loaded', {
        tool_slug: slug,
        source: 'upload',
        file_type: file.type || 'image/gif',
        file_size_kb: Math.round(file.size / 1024),
      });
    }
  } catch (err) {
    if (file !== state.file || !actions.isConnected) return;
    console.error(err);
    setStatus(local('Could not decode this GIF. Try another file.', '无法解码这张 GIF，请换一个文件。'), true);
  }
}

function bind() {
  const drop = $('#gc-drop'), input = $('#gc-file');
  // Two async boots may finish on the same DOM after a rapid tool switch.
  if (drop.dataset.gcBound) return;
  drop.dataset.gcBound = '1';
  $('.gc-wrap').addEventListener('nanoimage:gif-dispose', () => {
    if (state.resultUrl) URL.revokeObjectURL(state.resultUrl);
    state.resultUrl = null;
    state.file = null;
    state.frames = [];
    state.delays = [];
  }, { once: true });
  drop.addEventListener('click', () => input.click());
  drop.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); }
  });
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('drag'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('drag'));
  drop.addEventListener('drop', (e) => {
    e.preventDefault(); drop.classList.remove('drag');
    const f = e.dataTransfer.files?.[0]; if (f) onFile(f);
  });
  input.addEventListener('change', () => {
    const f = input.files?.[0];
    input.value = '';
    if (f) onFile(f);
  });
  const changed = () => {
    resetResult();
    const valid = updateLimit();
    setStatus(valid ? local('Settings changed. Compress again.', '设置已更改，请重新压缩。') : '');
  };
  for (const id of ['#gc-scale', '#gc-custom-kb']) $(id).addEventListener('input', changed);
  for (const id of ['#gc-colors', '#gc-frame-skip']) $(id).addEventListener('change', changed);
  $('#gc-preset').addEventListener('change', () => {
    const val = $('#gc-preset').value;
    changed();
    if (typeof window.gtag === 'function') {
      const slug = location.pathname.includes('compress-gif-for-discord') ? 'compress-gif-for-discord' : 'gif-compressor';
      window.gtag('event', 'tool_preset_click', { tool_slug: slug, preset_name: val });
    }
  });
  $('#gc-download').addEventListener('click', () => {
    if (typeof window.gtag === 'function') {
      const slug = location.pathname.includes('compress-gif-for-discord') ? 'compress-gif-for-discord' : 'gif-compressor';
      window.gtag('event', 'tool_download', { tool_slug: slug, output_format: 'gif', is_batch: false });
    }
  });
  $('#gc-compress').addEventListener('click', () => {
    try {
      compressToTarget();
    } catch (err) {
      console.error(err);
      resetResult();
      setStatus(local('Compression failed. Try a smaller GIF.', '压缩失败，请换一张较小的 GIF。'), true);
    }
  });
}

if (typeof document !== 'undefined' && $('#gc-drop')) bind();
