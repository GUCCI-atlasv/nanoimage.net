// Generates small WebP thumbnails for images that the homepage shows at tiny
// sizes (blog covers at 112x76, tool icons at ~83x83). Full-size originals were
// costing ~700KB on mobile and delaying LCP. Runs automatically before build.
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = new URL('..', import.meta.url).pathname
const pub = path.join(root, 'public')

async function makeThumb(src, dest, width) {
  try {
    const [s, d] = await Promise.all([fs.stat(src), fs.stat(dest).catch(() => null)])
    if (d && d.mtimeMs >= s.mtimeMs) return false
  } catch {
    console.warn(`[gen-thumbs] missing source: ${src}`)
    return false
  }
  await fs.mkdir(path.dirname(dest), { recursive: true })
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(dest)
  return true
}

let count = 0

// Blog covers from both src/data.ts and src/blog-posts/deliverables.ts
const blogSources = await Promise.all([
  fs.readFile(path.join(root, 'src/data.ts'), 'utf8'),
  fs.readFile(path.join(root, 'src/blog-posts/deliverables.ts'), 'utf8').catch(() => ''),
])
const combinedBlogSrc = blogSources.join('\n')
const covers = new Set([...combinedBlogSrc.matchAll(/coverImage:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]))
for (const cover of covers) {
  const dest = path.join(pub, 'thumbs', cover.replace(/\.[a-z]+$/i, '.webp'))
  if (await makeThumb(path.join(pub, cover), dest, 224)) count++
}

// Homepage tool icons: home-icons/foo.png -> home-icons/foo.webp (2x of ~83px)
const iconDir = path.join(pub, 'assets/tools/home-icons')
for (const file of await fs.readdir(iconDir)) {
  if (!file.endsWith('.png')) continue
  if (await makeThumb(path.join(iconDir, file), path.join(iconDir, file.replace(/\.png$/, '.webp')), 176)) count++
}

console.log(`[gen-thumbs] generated ${count} thumbnail(s)`)
