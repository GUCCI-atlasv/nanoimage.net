'use client'

/**
 * Multi-threaded Web Worker pool using OffscreenCanvas + createImageBitmap
 * for `/batch-compress` (20–50+ high-resolution images without blocking UI).
 * Automatically falls back to main-thread bounded concurrency when OffscreenCanvas
 * or Worker encode is unavailable (e.g., older mobile WebViews or GIF inputs).
 */

export type WorkerCompressOutput = {
  name: string
  blob: Blob
  size: number
  url: string
}

const WORKER_SCRIPT = `
self.onmessage = async (e) => {
  const { id, file, format, quality, outName } = e.data;
  try {
    if (typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined') {
      throw new Error('OffscreenCanvas unsupported');
    }
    const bitmap = await createImageBitmap(file);
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2d context unavailable');
    if (format === 'image/jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, bitmap.width, bitmap.height);
    }
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const blob = await canvas.convertToBlob({
      type: format,
      quality: format === 'image/png' ? undefined : quality,
    });
    self.postMessage({ id, ok: true, blob, outName });
  } catch (err) {
    self.postMessage({ id, ok: false, error: err && err.message ? err.message : 'Worker failed' });
  }
};
`

function extForFormat(format: string): string {
  if (format === 'image/png') return 'png'
  if (format === 'image/webp') return 'webp'
  return 'jpg'
}

function baseName(name: string): string {
  return name.replace(/\.[^/.]+$/, '') || 'nanoimage'
}

export async function runConcurrentBatchCompress(opts: {
  files: File[]
  format: 'image/png' | 'image/jpeg' | 'image/webp'
  quality: number
  fallbackProcess: (file: File) => Promise<WorkerCompressOutput>
  onProgress?: (completed: number, total: number) => void
}): Promise<WorkerCompressOutput[]> {
  const { files, format, quality, fallbackProcess, onProgress } = opts
  const total = files.length
  if (!total) return []

  const canUseWorkers =
    typeof window !== 'undefined' &&
    typeof Worker !== 'undefined' &&
    typeof OffscreenCanvas !== 'undefined'

  const concurrency = Math.min(
    total,
    Math.max(2, Math.min(6, (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 4)),
  )

  const results: WorkerCompressOutput[] = new Array(total)
  let completed = 0
  let cursor = 0

  if (!canUseWorkers) {
    const runners = Array.from({ length: concurrency }, async () => {
      while (cursor < total) {
        const index = cursor++
        results[index] = await fallbackProcess(files[index])
        completed += 1
        onProgress?.(completed, total)
      }
    })
    await Promise.all(runners)
    return results
  }

  const scriptBlob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' })
  const workerUrl = URL.createObjectURL(scriptBlob)
  const workers: Worker[] = []

  try {
    const runWithWorker = async (worker: Worker) => {
      while (cursor < total) {
        const index = cursor++
        const file = files[index]
        const outName = `${baseName(file.name)}-compressed.${extForFormat(format)}`
        try {
          const blob = await new Promise<Blob>((resolve, reject) => {
            const handleMessage = (ev: MessageEvent) => {
              if (ev.data?.id !== index) return
              worker.removeEventListener('message', handleMessage)
              if (ev.data.ok && ev.data.blob) {
                resolve(ev.data.blob as Blob)
              } else {
                reject(new Error(ev.data?.error ?? 'Worker failed'))
              }
            }
            const handleError = (err: ErrorEvent) => {
              worker.removeEventListener('error', handleError)
              reject(new Error(err.message || 'Worker error'))
            }
            worker.addEventListener('message', handleMessage)
            worker.addEventListener('error', handleError, { once: true })
            worker.postMessage({ id: index, file, format, quality, outName })
          })
          // Keep original if PNG/re-encode happened to inflate small pre-optimized file in same format
          const finalBlob = blob.size < file.size || file.type !== format ? blob : file
          results[index] = {
            name: outName,
            blob: finalBlob,
            size: finalBlob.size,
            url: URL.createObjectURL(finalBlob),
          }
        } catch {
          results[index] = await fallbackProcess(file)
        }
        completed += 1
        onProgress?.(completed, total)
      }
    }

    for (let i = 0; i < concurrency; i += 1) {
      workers.push(new Worker(workerUrl))
    }
    await Promise.all(workers.map((w) => runWithWorker(w)))
    return results
  } finally {
    workers.forEach((w) => w.terminate())
    URL.revokeObjectURL(workerUrl)
  }
}
