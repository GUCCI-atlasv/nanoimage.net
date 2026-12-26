/**
 * Copy for the "static" tools synced from production (2026-10):
 *   gif-compressor, png-to-webp, jpg-to-webp, jpg-to-bmp
 *
 * Only English and Simplified Chinese are authored (matches production). Every
 * other locale falls back to the English copy.
 *
 * Rich-text mini markup used in strings (see rich-text.tsx):
 *   **bold**   `code`   [label](/tool-path)   — paths are locale-prefixed at render
 *   time, except /blog/* (blog posts are English-only).
 *
 * FAQ strings are also consumed (as plain text) by src/i18n/{en,zh-CN}.ts so the
 * FAQPage JSON-LD stays identical to the visible H2 blocks.
 */

export type StaticToolSlug =
  | 'gif-compressor'
  | 'compress-gif-for-discord'
  | 'png-to-webp'
  | 'jpg-to-webp'
  | 'jpg-to-bmp'

export const STATIC_TOOL_SLUGS: ReadonlySet<string> = new Set<StaticToolSlug>([
  'gif-compressor',
  'compress-gif-for-discord',
  'png-to-webp',
  'jpg-to-webp',
  'jpg-to-bmp',
])

export function isStaticToolSlug(slug: string): slug is StaticToolSlug {
  return STATIC_TOOL_SLUGS.has(slug)
}

export type StaticToolFaq = { q: string; a: string }

export type StaticToolCopy = {
  h1: string
  intro: string
  badges: [string, string, string, string]
  faqs: StaticToolFaq[]
  relatedTitle: string
  related: { path: string; label: string }[]
  guide?: { lead: string; path: string; label: string }
}

export type StaticCopyLang = 'en' | 'zh' | 'hi' | 'id'

const BADGES_EN: StaticToolCopy['badges'] = ['100% free', 'No signup', 'No upload', 'Local in browser']
const BADGES_ZH: StaticToolCopy['badges'] = ['免费', '无需注册', '不上传', '浏览器本地']
const BADGES_HI: StaticToolCopy['badges'] = ['100% मुफ़्त', 'बिना साइन-अप', 'कोई अपलोड नहीं', 'ब्राउज़र में स्थानीय']
const BADGES_ID: StaticToolCopy['badges'] = ['100% gratis', 'Tanpa daftar', 'Tanpa unggah', 'Lokal di browser']

export const STATIC_TOOL_COPY: Record<StaticCopyLang, Record<StaticToolSlug, StaticToolCopy>> = {
  en: {
    'gif-compressor': {
      h1: 'GIF Compressor — Compress GIF to 10MB Locally, No Upload',
      intro:
        'A **GIF compressor** reduces animated GIF file size so the clip still plays but fits platform limits. NanoImage compresses GIFs **locally in your browser**—adjust quality, dimensions, frame skip, and color palette, or use presets like Discord / 10MB / 5MB / 512KB. **Nothing is uploaded**; free, no account. Need to *create* a GIF from images instead? Use our separate [GIF Maker](/gif-maker).',
      badges: BADGES_EN,
      faqs: [
        {
          q: 'How do I compress a GIF without uploading it?',
          a: 'Drop your GIF into the tool above. Processing stays in your browser—nothing is sent to a server. You can verify in DevTools that requests do not upload the file.',
        },
        {
          q: 'How do I compress a GIF to 10MB (or Discord / 5MB / 512KB)?',
          a: 'Choose 10 MB for a general target or use the Discord 20 MB, Nitro Basic 50 MB or smaller 8 MB preset. Check the final size against the upload limit. If the GIF is still too large, reduce its dimensions or color count.',
        },
        {
          q: 'GIF compressor vs GIF maker — what’s the difference?',
          a: 'GIF Maker turns still images into a new animated GIF. GIF Compressor takes an existing GIF and shrinks it. They are separate tools—use [GIF Maker](/gif-maker) to create, then come back here to optimize.',
        },
        {
          q: 'What settings shrink a GIF the most (quality, frames, palette, size)?',
          a: 'Biggest wins usually come from: reducing canvas scale, skipping frames, and lowering the color palette (64 or 32). Preview before/after size in the panel.',
        },
        {
          q: 'Is a local GIF compressor safer than FreeConvert / Ezgif / iLoveIMG?',
          a: 'Upload-based tools send your file to a remote server. NanoImage emphasizes local processing and one-click size walls (Discord / KB / MB presets), so private clips never leave your device.',
        },
      ],
      relatedTitle: 'Related tools',
      related: [
        { path: '/compress-gif-for-discord', label: 'Compress GIF for Discord' },
        { path: '/gif-maker', label: 'GIF Maker' },
        { path: '/blur-image', label: 'Blur Image' },
        { path: '/change-color', label: 'Change Color' },
      ],
      guide: {
        lead: 'Related guide:',
        path: '/blog/compress-gif-for-discord-under-8mb',
        label: 'How to compress a GIF for Discord, including an 8 MB target',
      },
    },
    'compress-gif-for-discord': {
      h1: 'Compress GIF for Discord',
      intro:
        'Shrink your GIF **in your browser** without uploading it to NanoImage. Start with **20 MB** for a free Discord account or choose **50 MB** for Nitro Basic. For a smaller file, choose **8 MB**. Check the limit shown in Discord before posting. Starting with a video? Use [Video to GIF](/video-to-gif) first.',
      badges: BADGES_EN,
      faqs: [
        {
          q: 'How large can a GIF be on Discord without Nitro?',
          a: 'Discord lists **20 MB** for free chat attachments and **50 MB** for Nitro Basic. Discord tests different limits, so use the one shown in your app. Emoji and stickers have separate limits.',
        },
        {
          q: 'Can I compress a 30 MB GIF to under 8 MB?',
          a: 'Choose the **8 MB** preset. Try Scale at 70–85% and Colors at 128 or 64. Check the motion and text in the preview. A busy or long clip may need a shorter cut.',
        },
        {
          q: 'Can I shrink an animated Discord PFP, banner, or 256KB emoji here?',
          a: 'Choose **256 KB** for a server emoji. For an avatar or banner, check its upload dialog, then pick a target that fits. To make a square avatar, crop the source frames before creating the animation.',
        },
        {
          q: 'Does NanoImage upload my private gaming clips or memes to a server?',
          a: 'Never. Decoding (`omggif`) and re-encoding happen strictly inside your browser tab. Your clips stay private on your PC or phone.',
        },
        {
          q: 'Why is my compressed GIF still slightly above target on huge 4K clips?',
          a: 'Long recordings with lots of motion take more space. Try a smaller scale or fewer colors. If that is still too large, try Frame Skip 2 and check the animation before downloading.',
        },
      ],
      relatedTitle: 'Related Discord & GIF tools',
      related: [
        { path: '/gif-compressor', label: 'All-Size GIF Compressor' },
        { path: '/video-to-gif', label: 'Video to GIF' },
        { path: '/gif-maker', label: 'GIF Maker' },
        { path: '/crop-image', label: 'Crop Discord Avatar' },
      ],
      guide: {
        lead: 'Step-by-step tutorial:',
        path: '/blog/compress-gif-for-discord-under-8mb',
        label: 'How to compress a GIF for Discord, including an 8 MB target',
      },
    },
    'png-to-webp': {
      h1: 'PNG to WebP Converter — Free & Local',
      intro:
        '**PNG to WebP** shrinks transparent or photographic PNGs into smaller WebP files for the web. NanoImage converts PNG→WebP **locally in your browser**—batch, quality slider, download as files or ZIP. **Nothing uploads.** Need JPG too? Use [JPG to WebP](/jpg-to-webp) or the all-format [Convert to WebP](/convert-to-webp) hub.',
      badges: BADGES_EN,
      faqs: [
        {
          q: 'How do I convert PNG to WebP without uploading?',
          a: 'Choose PNG files in the tool above. Conversion runs with the Canvas API in your browser—nothing is uploaded to a server. You can confirm in DevTools → Network that the image bytes stay on-device.',
        },
        {
          q: 'Does PNG to WebP keep transparency?',
          a: 'Yes. WebP supports alpha. Transparent PNGs keep their transparency when encoded to WebP in a modern browser. Always preview if you need pixel-perfect edges on UI assets.',
        },
        {
          q: 'PNG to WebP vs JPG to WebP — which should I use?',
          a: 'Use [PNG to WebP](/png-to-webp) for graphics with transparency or flat UI art. Use [JPG to WebP](/jpg-to-webp) for photos. Mixed formats? Use the [Convert to WebP](/convert-to-webp) hub.',
        },
        {
          q: 'How do I batch convert multiple PNGs to WebP?',
          a: 'Add up to 20 PNGs, set the quality slider (often 80–90% for photos, higher for sharp UI), then convert. Download each WebP or grab a ZIP of the batch.',
        },
        {
          q: 'Is a local PNG to WebP converter safer than CloudConvert / online upload tools?',
          a: 'Upload converters send your files to a remote server. NanoImage processes PNG→WebP locally, strips metadata via canvas redraw, and never requires an account—better for private screenshots and product assets.',
        },
      ],
      relatedTitle: 'Related tools',
      related: [
        { path: '/convert-to-webp', label: 'Convert to WebP' },
        { path: '/jpg-to-webp', label: 'JPG to WebP' },
        { path: '/remove-exif', label: 'Remove EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG to BMP' },
      ],
    },
    'jpg-to-webp': {
      h1: 'JPG to WebP Converter — Free & Local',
      intro:
        '**JPG to WebP** (JPEG→WebP) cuts photo file size while keeping visual quality for sites and apps. NanoImage runs the conversion **on-device**—batch JPGs, set quality, download WebP or ZIP. **No upload.** For PNG with transparency use [PNG to WebP](/png-to-webp); for mixed formats use [Convert to WebP](/convert-to-webp).',
      badges: BADGES_EN,
      faqs: [
        {
          q: 'How do I convert JPG to WebP online without uploading?',
          a: 'Drop JPG or JPEG files into the tool. Encoding happens in your browser with Canvas—no server upload. Check Network in DevTools if you want to verify.',
        },
        {
          q: 'Will JPG to WebP reduce quality too much?',
          a: 'Not if you pick a sensible quality (often 80–90%). WebP usually beats JPEG size at similar visual quality. Preview the result before shipping to production.',
        },
        {
          q: 'JPG vs JPEG to WebP — is there a difference?',
          a: 'No meaningful difference. JPG and JPEG are the same format. This page accepts both; `/jpeg-to-webp` redirects here.',
        },
        {
          q: 'How do I convert many JPEGs to WebP at once?',
          a: 'Add up to 20 JPEGs, set quality, convert, then download individually or as a ZIP.',
        },
        {
          q: 'JPG to WebP vs PNG to WebP — when to pick which?',
          a: 'Photos → [JPG to WebP](/jpg-to-webp). Transparency / UI PNGs → [PNG to WebP](/png-to-webp). Both → [Convert to WebP](/convert-to-webp) hub.',
        },
      ],
      relatedTitle: 'Related tools',
      related: [
        { path: '/convert-to-webp', label: 'Convert to WebP' },
        { path: '/png-to-webp', label: 'PNG to WebP' },
        { path: '/remove-exif', label: 'Remove EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG to BMP' },
      ],
    },
    'jpg-to-bmp': {
      h1: 'JPG to BMP Converter — Free & Local',
      intro:
        '**JPG to BMP** (JPEG→BMP) creates an uncompressed Windows Bitmap from your photo — useful for legacy apps, print workflows, and tools that still expect BMP. NanoImage runs the conversion **on-device**: drop JPG/JPEG, convert, download BMP or ZIP. **No upload.** Need smaller web files instead? Try [JPG to WebP](/jpg-to-webp) or [Convert to WebP](/convert-to-webp).',
      badges: BADGES_EN,
      faqs: [
        {
          q: 'How do I convert JPG to BMP online without uploading?',
          a: 'Drop JPG or JPEG files into the tool. Encoding happens in your browser with Canvas plus a local BMP encoder—no server upload. Check Network in DevTools if you want to verify.',
        },
        {
          q: 'Is my JPG private when converting to BMP?',
          a: 'Yes. Files stay on your device. NanoImage does not upload them for this tool—conversion is 100% local in the browser.',
        },
        {
          q: 'JPG vs JPEG to BMP — is there a difference?',
          a: 'No meaningful difference. JPG and JPEG are the same format. This page accepts both (and JFIF); `/jpeg-to-bmp` redirects here.',
        },
        {
          q: 'Will BMP files be larger than my JPG?',
          a: 'Usually yes. BMP here is uncompressed 24-bit, so size grows versus compressed JPEG. That is honest for BMP—not a bug. Use [JPG to WebP](/jpg-to-webp) or [Compress Image](/compress-image) when you need smaller files.',
        },
        {
          q: 'JPG to BMP vs PNG — when should I use which?',
          a: 'Choose BMP when a legacy Windows app, driver, or workflow specifically needs `.bmp`. Prefer PNG when you need lossless compression and broad modern support, or WebP for web delivery. This page only converts JPG/JPEG → BMP (not BMP→JPG, TIFF, or PDF).',
        },
      ],
      relatedTitle: 'Related tools',
      related: [
        { path: '/jpg-to-webp', label: 'JPG to WebP' },
        { path: '/convert-to-webp', label: 'Convert to WebP' },
        { path: '/convert-image', label: 'Convert Image' },
        { path: '/remove-exif', label: 'Remove EXIF' },
      ],
    },
  },

  zh: {
    'gif-compressor': {
      h1: 'GIF 压缩到 10MB — 本地缩小动图，无需上传',
      intro:
        '**GIF 压缩**用于在保持动画可播放的前提下缩小文件，以便通过 Discord 等平台限制。NanoImage 在浏览器本地压缩 GIF：可调质量、尺寸、抽帧与色板，或使用 Discord / 10MB / 5MB / 512KB 等预设。**文件不上传**；免费无账号。若要从多张图片**制作** GIF，请用独立工具 [GIF 制作](/gif-maker)。',
      badges: BADGES_ZH,
      faqs: [
        {
          q: '如何在不上传的情况下压缩 GIF？',
          a: '将 GIF 拖入上方工具即可。处理全程在浏览器本地完成，不会上传到服务器。可在开发者工具中确认没有文件上传请求。',
        },
        {
          q: '如何把 GIF 压缩到 10MB（或 Discord / 5MB / 512KB）？',
          a: '通用压缩可选择 10 MB。发送 Discord 聊天附件时，可以按客户端显示的上限选择 20 MB 或 50 MB，也可以选用较小的 8 MB 档。压缩后检查文件大小，仍超限时可降低缩放比例或颜色数。',
        },
        {
          q: 'GIF 压缩和 GIF 制作有什么区别？',
          a: 'GIF 制作是把多张图片合成动图；GIF 压缩是把已有动图变小。两者是独立工具——先用 [GIF 制作](/gif-maker) 生成，再到这里优化体积。',
        },
        {
          q: '哪些设置最能缩小 GIF（质量、帧数、色板、尺寸）？',
          a: '通常最有效的是：缩小画布比例、抽帧、降低色板（64 或 32）。压缩前后可在面板对比体积。',
        },
        {
          q: '本地 GIF 压缩比上传型网站更安全吗？',
          a: '上传型网站会把文件发到服务器。NanoImage 强调本地处理与一键目标体积（Discord / KB / MB），私密素材不会离开你的设备。',
        },
      ],
      relatedTitle: '相关工具',
      related: [
        { path: '/gif-maker', label: 'GIF 制作' },
        { path: '/blur-image', label: '模糊图片' },
        { path: '/change-color', label: '更换颜色' },
      ],
    },
    'png-to-webp': {
      h1: 'PNG 转 WebP — 本地免费转换',
      intro:
        '**PNG 转 WebP** 把 PNG 压成更小的 WebP 以便网页加载。NanoImage 在浏览器本地完成转换：可批量、调质量、打包下载。**文件不上传**。JPG 请用 [JPG 转 WebP](/jpg-to-webp)；多格式入口见 [转换为 WebP](/convert-to-webp)。',
      badges: BADGES_ZH,
      faqs: [
        {
          q: '如何在不上传的情况下把 PNG 转成 WebP？',
          a: '在上方工具中选择 PNG。转换在浏览器内用 Canvas 完成，不会上传到服务器。可在开发者工具的网络面板自行确认。',
        },
        {
          q: 'PNG 转 WebP 会保留透明通道吗？',
          a: '会。WebP 支持透明通道；带透明的 PNG 在现代浏览器中转为 WebP 时通常保留透明。重要 UI 素材建议转换后预览边缘。',
        },
        {
          q: 'PNG 转 WebP 和 JPG 转 WebP 怎么选？',
          a: '需要透明或平面 UI 图用 [PNG 转 WebP](/png-to-webp)；照片用 [JPG 转 WebP](/jpg-to-webp)；多格式用 [转换为 WebP](/convert-to-webp)。',
        },
        {
          q: '如何批量把多张 PNG 转成 WebP？',
          a: '一次最多添加 20 张 PNG，调节质量后转换，可逐个下载或打包 ZIP。',
        },
        {
          q: '本地转换比上传到 CloudConvert 一类网站更安全吗？',
          a: '上传类工具会把文件发到远程服务器。NanoImage 本地转换，并通过 canvas 重绘去掉 EXIF 等元数据，更适合私密截图与产品素材。',
        },
      ],
      relatedTitle: '相关工具',
      related: [
        { path: '/convert-to-webp', label: '转换为 WebP' },
        { path: '/jpg-to-webp', label: 'JPG 转 WebP' },
        { path: '/remove-exif', label: '移除 EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG 转 BMP' },
      ],
    },
    'jpg-to-webp': {
      h1: 'JPG 转 WebP — 本地免费转换',
      intro:
        '**JPG 转 WebP**（JPEG→WebP）在保持观感的同时缩小照片体积。NanoImage 在设备本地完成转换：可批量、调质量、下载 WebP 或 ZIP。**不上传**。带透明的 PNG 请用 [PNG 转 WebP](/png-to-webp)；多格式见 [转换为 WebP](/convert-to-webp)。',
      badges: BADGES_ZH,
      faqs: [
        {
          q: '如何不上传就把 JPG 转成 WebP？',
          a: '把 JPG/JPEG 拖进上方工具即可。编码在浏览器本地完成，无需上传。',
        },
        {
          q: '转 WebP 后画质会差很多吗？',
          a: '在合理质量（常见 80–90%）下，WebP 通常能在相近观感下比 JPEG 更小。上线前建议预览。',
        },
        {
          q: 'JPG 和 JPEG 转 WebP 有区别吗？',
          a: '没有实质区别。JPG 与 JPEG 是同一格式；本页两者都支持，`/zh/jpeg-to-webp` 会跳转到这里。',
        },
        {
          q: '如何批量转换？',
          a: '一次最多 20 张，调质量后转换，可单独下载或打包 ZIP。',
        },
        {
          q: '什么时候该用 PNG 转 WebP？',
          a: '需要透明通道或平面 UI 时用 [PNG 转 WebP](/png-to-webp)；照片优先本页。',
        },
      ],
      relatedTitle: '相关工具',
      related: [
        { path: '/convert-to-webp', label: '转换为 WebP' },
        { path: '/png-to-webp', label: 'PNG 转 WebP' },
        { path: '/remove-exif', label: '移除 EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG 转 BMP' },
      ],
    },
    'jpg-to-bmp': {
      h1: 'JPG 转 BMP — 本地免费转换',
      intro:
        '**JPG 转 BMP**（JPEG→BMP）把照片转为未压缩的 Windows 位图，适合仍要求 BMP 的旧软件、驱动或流程。NanoImage 在设备本地完成：拖入 JPG/JPEG，转换后下载 BMP 或 ZIP。**不上传**。若需要更小的网页文件，请用 [JPG 转 WebP](/jpg-to-webp) 或 [转换为 WebP](/convert-to-webp)。',
      badges: BADGES_ZH,
      faqs: [
        {
          q: '如何不上传就把 JPG 转成 BMP？',
          a: '把 JPG/JPEG 拖进上方工具即可。编码在浏览器本地完成（Canvas + 本地 BMP 编码器），无需上传。',
        },
        {
          q: '转换时我的 JPG 会不会被上传？',
          a: '不会。文件留在你的设备上。本工具在浏览器本地转换，不上传到服务器。',
        },
        {
          q: 'JPG 和 JPEG 转 BMP 有区别吗？',
          a: '没有实质区别。JPG 与 JPEG 是同一格式；本页两者都支持（含 JFIF），`/zh/jpeg-to-bmp` 会跳转到这里。',
        },
        {
          q: 'BMP 会比原来的 JPG 更大吗？',
          a: '通常会。本工具输出未压缩 24 位 BMP，体积往往大于 JPEG——这是 BMP 格式本身的特点。若要缩小体积，请用 [JPG 转 WebP](/jpg-to-webp) 或 [压缩图片](/compress-image)。',
        },
        {
          q: '什么时候该用 BMP 而不是 PNG？',
          a: '当旧版 Windows 软件、驱动或工作流明确要求 `.bmp` 时用 BMP。需要无损压缩与更广兼容时优先 PNG；网页交付优先 WebP。本页仅做 JPG/JPEG → BMP（不含 BMP→JPG、TIFF 或 PDF）。',
        },
      ],
      relatedTitle: '相关工具',
      related: [
        { path: '/jpg-to-webp', label: 'JPG 转 WebP' },
        { path: '/convert-to-webp', label: '转换为 WebP' },
        { path: '/convert-image', label: '格式转换' },
        { path: '/remove-exif', label: '移除 EXIF' },
      ],
    },
    'compress-gif-for-discord': {
      h1: '压缩 Discord GIF 动图',
      intro:
        '在浏览器里直接压缩 GIF，无需上传到服务器。Discord 免费账号默认使用 **20 MB** 档，Nitro Basic 可选 **50 MB** 档。想让文件更小，可以选 **8 MB**。发送前请核对 Discord 实际显示的限额。录屏可先用 [视频转 GIF](/video-to-gif) 转换。',
      badges: BADGES_ZH,
      faqs: [
        {
          q: '没有开通 Nitro，Discord 聊天可以发送多大的 GIF？',
          a: 'Discord 公布的聊天附件上限为免费账号 **20 MB**、Nitro Basic **50 MB**。部分账号可能参与不同额度的测试，请以客户端显示的上限为准。服务器表情和贴纸有各自的大小限制。',
        },
        {
          q: '如何把 30 MB 的游戏录屏 GIF 压到 8 MB 以内？',
          a: '选择 **8 MB** 档，先将缩放比例调至 70%–85%，再把颜色数调为 128 或 64。预览时检查动作和小字是否清楚。如果仍超限，可尝试抽帧或缩短原片。',
        },
        {
          q: '可以压缩 Discord 动态头像或 256KB 服务器表情吗？',
          a: '可以。服务器表情可选 **256 KB** 档。动态头像请以头像上传界面的提示为准。制作方形动图时，建议先用 [裁剪图片](/crop-image) 处理原始静态帧，再合成 GIF。',
        },
        {
          q: '压缩私密录屏或表情包会上传云端吗？',
          a: 'GIF 解码和重新编码都在浏览器中完成，文件无需上传到 NanoImage。',
        },
      ],
      relatedTitle: '相关动图与裁剪工具',
      related: [
        { path: '/gif-compressor', label: '通用 GIF 压缩器' },
        { path: '/video-to-gif', label: '视频转 GIF' },
        { path: '/gif-maker', label: '多图合成 GIF' },
        { path: '/crop-image', label: '裁剪正方形头像' },
      ],
      guide: {
        lead: '深度教程：',
        path: '/blog/compress-gif-for-discord-under-8mb',
        label: '如何压缩 Discord GIF，并按需控制在 8 MB 以内（英文）',
      },
    },
  },

  hi: {
    'gif-compressor': {
      h1: 'GIF कंप्रेसर — ब्राउज़र में GIF को 10MB से कम करें, बिना अपलोड',
      intro:
        '**GIF कंप्रेसर** एनिमेटेड GIF फ़ाइल का आकार घटाता है ताकि क्लिप प्लेटफ़ॉर्म सीमाओं में फिट हो सके। NanoImage सीधे **आपके ब्राउज़र में स्थानीय रूप से** GIF कंप्रेस करता है—क्वालिटी, आकार, फ़्रेम स्किप और रंग पैलेट बदलें या Discord / 10MB / 5MB / 512KB प्रीसेट चुनें। **कुछ भी अपलोड नहीं होता**; मुफ़्त, बिना खाते के। तस्वीरों से नया GIF *बनाना* है? हमारे अलग [GIF मेकर](/gif-maker) का उपयोग करें।',
      badges: BADGES_HI,
      faqs: [
        {
          q: 'बिना अपलोड किए GIF को कंप्रेस कैसे करें?',
          a: 'ऊपर दिए टूल में अपना GIF डालें। सारी प्रोसेसिंग आपके ब्राउज़र में होती है—सर्वर पर कुछ नहीं भेजा जाता। आप DevTools में इसकी पुष्टि कर सकते हैं।',
        },
        {
          q: 'GIF को 10MB (या Discord / 5MB / 512KB) तक कैसे कंप्रेस करें?',
          a: 'सामान्य उपयोग के लिए 10 MB चुनें। Discord के लिए 20 MB, Nitro Basic के लिए 50 MB या छोटी फ़ाइल के लिए 8 MB चुन सकते हैं। आउटपुट का आकार जाँचें और ज़रूरत हो तो स्केल या रंग घटाएँ।',
        },
        {
          q: 'GIF कंप्रेसर और GIF मेकर में क्या अंतर है?',
          a: 'GIF मेकर स्थिर तस्वीरों से नया एनिमेटेड GIF बनाता है। GIF कंप्रेसर मौजूदा GIF का फ़ाइल आकार घटाता है। पहले [GIF मेकर](/gif-maker) से बनाएं, फिर यहाँ आकार छोटा करें।',
        },
        {
          q: 'कौन-सी सेटिंग्स GIF का आकार सबसे ज़्यादा कम करती हैं?',
          a: 'कैनवास स्केल घटाना, फ़्रेम स्किप करना और कलर पैलेट (64 या 32) कम करना सबसे ज़्यादा असरदार है। पहले और बाद का आकार तुरंत देखें।',
        },
        {
          q: 'क्या स्थानीय GIF कंप्रेसर अपलोड करने वाली साइटों से ज़्यादा सुरक्षित है?',
          a: 'अपलोड-आधारित टूल आपकी फ़ाइल रिमोट सर्वर पर भेजते हैं। NanoImage पूरी तरह ब्राउज़र में काम करता है, इसलिए निजी क्लिप आपके डिवाइस से बाहर नहीं जातीं।',
        },
      ],
      relatedTitle: 'संबंधित टूल',
      related: [
        { path: '/compress-gif-for-discord', label: 'Discord के लिए GIF कंप्रेस' },
        { path: '/gif-maker', label: 'GIF मेकर' },
        { path: '/blur-image', label: 'इमेज ब्लर करें' },
        { path: '/change-color', label: 'रंग बदलें' },
      ],
    },
    'compress-gif-for-discord': {
      h1: 'Discord के लिए GIF कंप्रेस करें',
      intro:
        'GIF को अपने ब्राउज़र में बिना अपलोड किए छोटा करें। मुफ़्त Discord खाते के लिए **20 MB** डिफ़ॉल्ट है। Nitro Basic के लिए **50 MB** और छोटी फ़ाइल के लिए **8 MB** चुनें। भेजने से पहले ऐप में दिख रही सीमा जाँचें। वीडियो के लिए पहले [वीडियो से GIF](/video-to-gif) इस्तेमाल करें।',
      badges: BADGES_HI,
      faqs: [
        {
          q: 'बिना Nitro के Discord चैट में कितने बड़े GIF भेज सकते हैं?',
          a: 'Discord चैट में मुफ़्त खाते के लिए **20 MB** और Nitro Basic के लिए **50 MB** की सीमा बताता है। परीक्षण के दौरान सीमा अलग हो सकती है। अपने ऐप में दिखाई गई सीमा देखें।',
        },
        {
          q: '30 MB के GIF को 8 MB से कम कैसे करें?',
          a: '**8 MB** चुनें। पहले Scale को 70–85% और Colors को 128 या 64 पर सेट करें। प्रीव्यू देखें। ज़रूरत हो तो क्लिप छोटी करें।',
        },
        {
          q: 'क्या मैं यहाँ 256KB Discord इमोजी या एनिमेटेड अवतार बना सकता हूँ?',
          a: 'सर्वर इमोजी के लिए **256 KB** चुनें। अवतार या बैनर के लिए अपलोड करते समय दिखाई गई सीमा जाँचें। वर्गाकार GIF बनाने से पहले मूल तस्वीरें क्रॉप करें।',
        },
        {
          q: 'क्या NanoImage मेरी निजी गेमिंग क्लिप सर्वर पर अपलोड करता है?',
          a: 'कभी नहीं। डिकोडिंग और री-एन्कोडिंग पूरी तरह आपके ब्राउज़र टैब के अंदर होती है।',
        },
      ],
      relatedTitle: 'संबंधित Discord और GIF टूल',
      related: [
        { path: '/gif-compressor', label: 'सामान्य GIF कंप्रेसर' },
        { path: '/video-to-gif', label: 'वीडियो से GIF' },
        { path: '/gif-maker', label: 'GIF मेकर' },
        { path: '/crop-image', label: 'Discord अवतार क्रॉप करें' },
      ],
    },
    'png-to-webp': {
      h1: 'PNG से WebP कन्वर्टर — मुफ़्त और स्थानीय',
      intro:
        '**PNG से WebP** पारदर्शी या फ़ोटो PNG को वेब के लिए छोटे WebP फ़ाइलों में बदलता है। NanoImage **आपके ब्राउज़र में स्थानीय रूप से** PNG→WebP कन्वर्ट करता है—बैच, क्वालिटी स्लाइडर, सिंगल फ़ाइल या ZIP डाउनलोड। **कोई अपलोड नहीं।** JPG के लिए [JPG से WebP](/jpg-to-webp) या सभी फ़ॉर्मेट के लिए [WebP में बदलें](/convert-to-webp) देखें।',
      badges: BADGES_HI,
      faqs: [
        {
          q: 'बिना अपलोड किए PNG को WebP में कैसे बदलें?',
          a: 'ऊपर दिए टूल में PNG फ़ाइलें चुनें। रूपांतरण ब्राउज़र के Canvas API से होता है—सर्वर पर कुछ भी अपलोड नहीं होता।',
        },
        {
          q: 'क्या PNG से WebP में पारदर्शिता (transparency) बनी रहती है?',
          a: 'हाँ। WebP अल्फा पारदर्शिता सपोर्ट करता है, इसलिए पारदर्शी PNG फ़ाइलें WebP में भी पारदर्शी रहती हैं।',
        },
        {
          q: 'PNG से WebP बनाम JPG से WebP — किसे चुनें?',
          a: 'पारदर्शी ग्राफ़िक्स या UI आइकन के लिए [PNG से WebP](/png-to-webp) और फ़ोटो के लिए [JPG से WebP](/jpg-to-webp) इस्तेमाल करें।',
        },
        {
          q: 'कई PNG को एक साथ WebP में कैसे बदलें?',
          a: 'एक साथ 20 PNG तक जोड़ें, क्वालिटी चुनें और कन्वर्ट करें। अलग-अलग फ़ाइलें या एक साथ ZIP डाउनलोड करें।',
        },
        {
          q: 'क्या स्थानीय PNG से WebP कन्वर्टर सुरक्षित है?',
          a: 'हाँ, यह पूरी तरह डिवाइस पर चलता है और कैनवास री-ड्रॉ के ज़रिए EXIF मेटाडेटा भी हटा देता है—बिना खाता बनाए।',
        },
      ],
      relatedTitle: 'संबंधित टूल',
      related: [
        { path: '/convert-to-webp', label: 'WebP में बदलें' },
        { path: '/jpg-to-webp', label: 'JPG से WebP' },
        { path: '/remove-exif', label: 'EXIF हटाएं' },
        { path: '/jpg-to-bmp', label: 'JPG से BMP' },
      ],
    },
    'jpg-to-webp': {
      h1: 'JPG से WebP कन्वर्टर — मुफ़्त और स्थानीय',
      intro:
        '**JPG से WebP** (JPEG→WebP) वेबसाइट और ऐप के लिए विज़ुअल क्वालिटी बनाए रखते हुए फ़ोटो का आकार घटाता है। NanoImage **डिवाइस पर ही** कन्वर्ज़न करता है—बैच JPG, क्वालिटी नियंत्रण, WebP या ZIP डाउनलोड। **कोई अपलोड नहीं।** पारदर्शी PNG के लिए [PNG से WebP](/png-to-webp) इस्तेमाल करें।',
      badges: BADGES_HI,
      faqs: [
        {
          q: 'बिना अपलोड किए JPG को WebP में कैसे बदलें?',
          a: 'टूल में JPG या JPEG फ़ाइलें डालें। एन्कोडिंग आपके ब्राउज़र में Canvas से होती है—बिना सर्वर अपलोड के।',
        },
        {
          q: 'क्या JPG से WebP करने पर क्वालिटी ज़्यादा कम होगी?',
          a: '80–90% जैसी उचित क्वालिटी पर WebP लगभग समान क्वालिटी में JPEG से काफी छोटा आकार देता है।',
        },
        {
          q: 'JPG और JPEG से WebP में कोई अंतर है?',
          a: 'नहीं, दोनों एक ही फ़ॉर्मेट हैं। यह पेज दोनों स्वीकार करता है।',
        },
        {
          q: 'एक साथ कई JPEG को WebP में कैसे बदलें?',
          a: 'अधिकतम 20 JPEG जोड़ें, क्वालिटी सेट करें और अलग-अलग या ZIP के रूप में डाउनलोड करें।',
        },
      ],
      relatedTitle: 'संबंधित टूल',
      related: [
        { path: '/convert-to-webp', label: 'WebP में बदलें' },
        { path: '/png-to-webp', label: 'PNG से WebP' },
        { path: '/remove-exif', label: 'EXIF हटाएं' },
        { path: '/jpg-to-bmp', label: 'JPG से BMP' },
      ],
    },
    'jpg-to-bmp': {
      h1: 'JPG से BMP कन्वर्टर — मुफ़्त और स्थानीय',
      intro:
        '**JPG से BMP** (JPEG→BMP) आपकी फ़ोटो से अनकंप्रेस्ड Windows Bitmap बनाता है—पुराने ऐप, प्रिंट वर्कफ़्लो और उन टूल के लिए उपयोगी जिन्हें BMP चाहिए। NanoImage इसे **डिवाइस पर स्थानीय रूप से** चलाता है: JPG/JPEG डालें, कन्वर्ट करें, BMP या ZIP डाउनलोड करें। **कोई अपलोड नहीं।** छोटी वेब फ़ाइल चाहिए? [JPG से WebP](/jpg-to-webp) आज़माएं।',
      badges: BADGES_HI,
      faqs: [
        {
          q: 'बिना अपलोड किए JPG को BMP में कैसे बदलें?',
          a: 'JPG या JPEG फ़ाइलें डालें। Canvas और स्थानीय BMP एन्कोडर से ब्राउज़र में ही रूपांतरण हो जाता है।',
        },
        {
          q: 'क्या BMP में बदलते समय मेरी JPG निजी रहती है?',
          a: 'हाँ। फ़ाइलें आपके डिवाइस पर ही रहती हैं और कभी सर्वर पर नहीं जातीं।',
        },
        {
          q: 'क्या BMP फ़ाइलें मूल JPG से बड़ी होंगी?',
          a: 'आमतौर पर हाँ। यहाँ आउटपुट अनकंप्रेस्ड 24-बिट BMP है, इसलिए आकार बढ़ता है। छोटे आकार के लिए [JPG से WebP](/jpg-to-webp) या [इमेज कंप्रेस](/compress-image) इस्तेमाल करें।',
        },
        {
          q: 'BMP की जगह PNG कब इस्तेमाल करें?',
          a: 'जब किसी पुराने Windows ऐप को `.bmp` चाहिए तभी BMP चुनें। सामान्य लॉसलेस उपयोग के लिए PNG और वेब के लिए WebP बेहतर हैं।',
        },
      ],
      relatedTitle: 'संबंधित टूल',
      related: [
        { path: '/jpg-to-webp', label: 'JPG से WebP' },
        { path: '/convert-to-webp', label: 'WebP में बदलें' },
        { path: '/convert-image', label: 'इमेज कन्वर्टर' },
        { path: '/remove-exif', label: 'EXIF हटाएं' },
      ],
    },
  },

  id: {
    'gif-compressor': {
      h1: 'Kompresor GIF — Kompres GIF ke 10MB Secara Lokal, Tanpa Unggah',
      intro:
        '**Kompresor GIF** memperkecil ukuran file GIF animasi agar tetap lancar diputar dan lolos batas platform. NanoImage mengompres GIF **secara lokal di browser Anda**—atur kualitas, ukuran, lewati frame, dan palet warna, atau pilih preset seperti Discord / 10MB / 5MB / 512KB. **Tidak ada yang diunggah**; gratis, tanpa akun. Ingin *membuat* GIF baru dari gambar? Gunakan [Pembuat GIF](/gif-maker).',
      badges: BADGES_ID,
      faqs: [
        {
          q: 'Bagaimana cara mengompres GIF tanpa mengunggahnya ke server?',
          a: 'Letakkan GIF Anda di alat di atas. Semua pemrosesan berlangsung di browser Anda—tidak ada yang dikirim ke server. Anda dapat memeriksanya di tab Network DevTools.',
        },
        {
          q: 'Bagaimana cara mengompres GIF hingga di bawah 10MB (atau Discord / 5MB / 512KB)?',
          a: 'Pilih 10 MB untuk penggunaan umum, 20 MB untuk Discord gratis, 50 MB untuk Nitro Basic, atau 8 MB untuk berkas yang lebih kecil. Periksa hasilnya dan kurangi skala atau jumlah warna jika perlu.',
        },
        {
          q: 'Apa bedanya Kompresor GIF dan Pembuat GIF?',
          a: 'Pembuat GIF menggabungkan gambar diam menjadi GIF animasi baru. Kompresor GIF memperkecil file GIF yang sudah ada. Gunakan [Pembuat GIF](/gif-maker) untuk membuat, lalu kompres di sini.',
        },
        {
          q: 'Pengaturan apa yang paling mengecilkan ukuran GIF?',
          a: 'Menurunkan skala kanvas, melewatkan sebagian frame, dan menurunkan palet warna (64 atau 32) memberi penghematan terbesar. Bandingkan ukuran sebelum dan sesudah di panel.',
        },
        {
          q: 'Apakah kompresor GIF lokal lebih aman daripada situs yang meminta unggah?',
          a: 'Alat berbasis unggahan mengirim file Anda ke server jarak jauh. NanoImage memproses secara lokal di perangkat Anda sehingga klip pribadi tetap aman.',
        },
      ],
      relatedTitle: 'Alat terkait',
      related: [
        { path: '/compress-gif-for-discord', label: 'Kompres GIF untuk Discord' },
        { path: '/gif-maker', label: 'Pembuat GIF' },
        { path: '/blur-image', label: 'Buramkan Gambar' },
        { path: '/change-color', label: 'Ubah Warna' },
      ],
    },
    'compress-gif-for-discord': {
      h1: 'Kompres GIF untuk Discord',
      intro:
        'Kompres GIF di browser tanpa mengunggahnya ke server. Target awal untuk akun Discord gratis adalah **20 MB**. Pilih **50 MB** untuk Nitro Basic atau **8 MB** untuk berkas yang lebih kecil. Periksa batas di aplikasi sebelum mengirim. Untuk video, gunakan [Video ke GIF](/video-to-gif) terlebih dahulu.',
      badges: BADGES_ID,
      faqs: [
        {
          q: 'Berapa batas ukuran GIF di obrolan Discord tanpa Nitro?',
          a: 'Discord mencantumkan batas lampiran **20 MB** untuk akun gratis dan **50 MB** untuk Nitro Basic. Batas dapat berubah saat uji coba. Ikuti angka yang ditampilkan di aplikasi Anda.',
        },
        {
          q: 'Bagaimana cara mengecilkan GIF 30 MB menjadi kurang dari 8 MB?',
          a: 'Pilih **8 MB**, atur skala ke 70–85% dan kurangi jumlah warna menjadi 128 atau 64. Periksa pratinjau lalu potong durasi klip jika masih terlalu besar.',
        },
        {
          q: 'Bisakah saya mengecilkan avatar Discord animasi atau emoji 256KB di sini?',
          a: 'Pilih **256 KB** untuk emoji server. Untuk avatar atau banner, periksa batas yang tertera saat mengunggah. Potong gambar sumber menjadi persegi sebelum membuat avatar animasi.',
        },
        {
          q: 'Apakah NanoImage mengunggah klip game atau meme pribadi saya ke server?',
          a: 'Tidak pernah. Dekoding (`omggif`) dan pengkodean ulang berlangsung sepenuhnya di tab browser Anda.',
        },
      ],
      relatedTitle: 'Alat Discord & GIF terkait',
      related: [
        { path: '/gif-compressor', label: 'Kompresor GIF Umum' },
        { path: '/video-to-gif', label: 'Video ke GIF' },
        { path: '/gif-maker', label: 'Pembuat GIF' },
        { path: '/crop-image', label: 'Potong Avatar Discord' },
      ],
    },
    'png-to-webp': {
      h1: 'Konverter PNG ke WebP — Gratis & Lokal',
      intro:
        '**PNG ke WebP** memperkecil file PNG transparan atau foto menjadi file WebP yang lebih ringan untuk web. NanoImage mengonversi PNG→WebP **secara lokal di browser Anda**—batch hingga 20 file, penggeser kualitas, unduh satuan atau ZIP. **Tanpa unggah.** Butuh JPG juga? Gunakan [JPG ke WebP](/jpg-to-webp) atau [Konversi ke WebP](/convert-to-webp).',
      badges: BADGES_ID,
      faqs: [
        {
          q: 'Bagaimana cara mengubah PNG ke WebP tanpa mengunggah file?',
          a: 'Pilih file PNG pada alat di atas. Konversi berjalan menggunakan Canvas API di browser Anda—tidak ada yang diunggah ke server.',
        },
        {
          q: 'Apakah PNG ke WebP mempertahankan latar belakang transparan?',
          a: 'Ya. WebP mendukung saluran alfa, sehingga PNG transparan tetap mempertahankan transparansinya saat dikonversi ke WebP.',
        },
        {
          q: 'PNG ke WebP vs JPG ke WebP — mana yang sebaiknya dipilih?',
          a: 'Gunakan [PNG ke WebP](/png-to-webp) untuk grafis transparan atau UI, dan [JPG ke WebP](/jpg-to-webp) untuk foto.',
        },
        {
          q: 'Bagaimana cara mengonversi banyak PNG ke WebP sekaligus?',
          a: 'Tambahkan hingga 20 file PNG, atur kualitas (80–90% untuk foto), lalu konversi dan unduh satu per satu atau sebagai ZIP.',
        },
        {
          q: 'Apakah konverter lokal lebih aman dibanding alat unggah online?',
          a: 'Alat unggah mengirim file Anda ke server jauh. NanoImage memproses PNG→WebP secara lokal dan menghapus metadata melalui kanvas—tanpa perlu akun.',
        },
      ],
      relatedTitle: 'Alat terkait',
      related: [
        { path: '/convert-to-webp', label: 'Konversi ke WebP' },
        { path: '/jpg-to-webp', label: 'JPG ke WebP' },
        { path: '/remove-exif', label: 'Hapus EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG ke BMP' },
      ],
    },
    'jpg-to-webp': {
      h1: 'Konverter JPG ke WebP — Gratis & Lokal',
      intro:
        '**JPG ke WebP** (JPEG→WebP) memperkecil ukuran foto sambil menjaga kejernihan untuk situs web dan aplikasi. NanoImage menjalankan konversi **di perangkat Anda**—batch JPG, atur kualitas, unduh WebP atau ZIP. **Tanpa unggah.** Untuk PNG transparan gunakan [PNG ke WebP](/png-to-webp).',
      badges: BADGES_ID,
      faqs: [
        {
          q: 'Bagaimana cara mengubah JPG ke WebP tanpa mengunggah ke server?',
          a: 'Letakkan file JPG atau JPEG ke dalam alat. Pengkodean terjadi di browser Anda dengan Canvas—tanpa unggah server.',
        },
        {
          q: 'Apakah JPG ke WebP akan menurunkan kualitas gambar secara drastis?',
          a: 'Tidak pada pengaturan kualitas 80–90%. WebP umumnya menghasilkan ukuran file lebih kecil dari JPEG pada kualitas visual serupa.',
        },
        {
          q: 'Apakah ada perbedaan antara JPG dan JPEG ke WebP?',
          a: 'Tidak ada perbedaan berarti. JPG dan JPEG adalah format yang sama; halaman ini mendukung keduanya.',
        },
        {
          q: 'Bagaimana cara mengonversi banyak file JPEG ke WebP sekaligus?',
          a: 'Tambahkan hingga 20 JPEG, atur kualitas, konversi, lalu unduh satuan atau dalam satu file ZIP.',
        },
      ],
      relatedTitle: 'Alat terkait',
      related: [
        { path: '/convert-to-webp', label: 'Konversi ke WebP' },
        { path: '/png-to-webp', label: 'PNG ke WebP' },
        { path: '/remove-exif', label: 'Hapus EXIF' },
        { path: '/jpg-to-bmp', label: 'JPG ke BMP' },
      ],
    },
    'jpg-to-bmp': {
      h1: 'Konverter JPG ke BMP — Gratis & Lokal',
      intro:
        '**JPG ke BMP** (JPEG→BMP) membuat file Windows Bitmap tanpa kompresi dari foto Anda—berguna untuk aplikasi lawas, alur cetak, dan perangkat lunak yang membutuhkan BMP. NanoImage bekerja **secara lokal di browser**: masukkan JPG/JPEG, konversi, unduh BMP atau ZIP. **Tanpa unggah.** Butuh file web yang lebih kecil? Coba [JPG ke WebP](/jpg-to-webp).',
      badges: BADGES_ID,
      faqs: [
        {
          q: 'Bagaimana cara mengubah JPG ke BMP online tanpa mengunggah?',
          a: 'Masukkan file JPG atau JPEG. Pengkodean berlangsung di browser dengan Canvas dan encoder BMP lokal—tanpa unggah ke server.',
        },
        {
          q: 'Apakah foto JPG saya tetap pribadi saat dikonversi ke BMP?',
          a: 'Ya. File tetap berada di perangkat Anda dan diproses 100% secara lokal di browser.',
        },
        {
          q: 'Apakah file BMP hasilnya lebih besar dari JPG?',
          a: 'Umumnya ya. BMP di sini adalah bitmap 24-bit tanpa kompresi sehingga ukurannya lebih besar dari JPEG. Untuk ukuran kecil, gunakan [JPG ke WebP](/jpg-to-webp) atau [Kompres Gambar](/compress-image).',
        },
        {
          q: 'Kapan sebaiknya memilih BMP dibanding PNG?',
          a: 'Pilih BMP hanya jika aplikasi Windows lawas atau driver secara khusus meminta `.bmp`. Untuk penggunaan modern tanpa kehilangan kualitas, pilih PNG atau WebP.',
        },
      ],
      relatedTitle: 'Alat terkait',
      related: [
        { path: '/jpg-to-webp', label: 'JPG ke WebP' },
        { path: '/convert-to-webp', label: 'Konversi ke WebP' },
        { path: '/convert-image', label: 'Konverter Gambar' },
        { path: '/remove-exif', label: 'Hapus EXIF' },
      ],
    },
  },
}

/** Resolve the copy language for a UI language code. */
export function staticCopyLang(langCode: string): StaticCopyLang {
  if (langCode === 'zh-CN') return 'zh'
  if (langCode === 'hi') return 'hi'
  if (langCode === 'id') return 'id'
  return 'en'
}

/** Strip the rich-text mini markup, leaving plain text (for JSON-LD / i18n FAQ data). */
export function plainRichText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
}

/** Plain-text FAQ items for a language, keyed by slug (consumed by i18n faqs.items). */
export function staticToolFaqItems(lang: StaticCopyLang): Record<string, StaticToolFaq[]> {
  const out: Record<string, StaticToolFaq[]> = {}
  for (const slug of STATIC_TOOL_SLUGS) {
    const copy = STATIC_TOOL_COPY[lang][slug as StaticToolSlug]
    out[slug] = copy.faqs.map((f) => ({ q: plainRichText(f.q), a: plainRichText(f.a) }))
  }
  return out
}
