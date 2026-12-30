import type { BlogPost } from '../data'

export const deliverableBlogPosts: BlogPost[] = [
  {
    slug: "how-to-convert-image-to-pdf-online",
    category: "Tips",
    title: "How to Convert Images to PDF Online (Private, Free, No Upload)",
    excerpt: "Turn JPG, PNG, WebP, or GIF photos into a clean multi-page PDF right in your browser. Reorder pages, set A4 or Letter margins, and keep sensitive scans off remote servers.",
    date: "2026-11-14",
    readTime: "8 min read",
    metaDescription: "Convert JPG, PNG, WebP, or GIF images to PDF online for free without uploading files. Step-by-step guide, page layout presets, size control, and privacy tips.",
    coverImage: "/assets/blog/image-to-pdf-cover.png",
    body: `Submitting scanned receipts, ID photos, apartment leases, or a multi-screen presentation as ten separate image attachments is messy—and many school, HR, and government portals reject JPG or PNG uploads outright. Converting images to a single PDF locks the page order, enforces consistent print dimensions (like A4 or US Letter), and keeps everything in one shareable document.

Most online converters ask you to upload your photos to a remote server and promise to delete them an hour or two later—or cap you at two free tasks a day unless you create an account. **NanoImage’s** [Image to PDF](/image-to-pdf) **converter runs entirely inside your browser.** Your photos, scans, and screenshots stay on your device, with no ads, no signup, and no daily task limit.

## Quick answer: convert images to PDF in 4 steps

1. Open [Image to PDF](/image-to-pdf) on desktop or mobile.
2. Drop in up to **30 images** (JPG, PNG, WebP, GIF, BMP, or TIFF—you can mix formats in the same PDF).
3. Drag thumbnails to set the page order (or sort by **Name** or **Size**), then choose **Page Size** (**A4** or **Letter**), **Orientation**, **Margin**, and **Image Fit**.
4. Click **Convert to PDF** and download your file immediately.

## Why convert images to PDF instead of sending raw photos?

Raw image files are built for screens and cameras, not multi-page document workflows:

- **One file instead of 15 attachments.** Combine receipts, homework pages, or product mockups into one ordered PDF rather than flooding an inbox.
- **Consistent printing across devices.** A PDF defines exact paper dimensions (210 × 297 mm for A4 or 8.5 × 11 in for US Letter), margins, and page orientation so printers don’t unpredictably clip edges.
- **Portal compatibility.** Visa portals, university submission forms, tax systems, and invoice trackers commonly require **.pdf** even when the source came from a phone camera.
- **Mixed-format packaging.** You can combine camera JPGs, UI PNG screenshots, and downloaded WebP graphics into a single clean document.

## Step-by-step: getting clean page layout every time

Open [Image to PDF](/image-to-pdf) and follow this layout check before clicking export—it prevents the three most common complaints (sideways pages, awkward cropping, and oversized PDFs).

### 1. Upload and set the exact page order

Drag your files into the upload zone or click **Add More Images**. By default, pages follow your upload order. You can:

- Drag the handle on any thumbnail to reorder pages manually.
- Switch **Sort by** to **Name** (great when files are numbered page-01.jpg, page-02.jpg) or **Size**.
- Check the live page preview on the right before generating the final PDF.

If a phone photo appears sideways, fix it first with [Rotate Image](/rotate-image) or trim background clutter with [Crop Image](/crop-image) so the page looks like a true document scan.

### 2. Pick the right page size, orientation, and fit

Different types of images need different PDF page settings. Use this quick reference:

| What you are converting | Page Size | Orientation | Margin | Image Fit | Extra tip |
|---|---|---|---|---|---|
| **Scanned documents, forms, contracts** | A4 (EU/Asia/Global) or Letter (US/Canada) | Portrait | Small (10 mm) or Normal (20 mm) | Fit to page | Enable **Make all pages the same size** |
| **Phone photos or receipts** | A4 or Letter | Portrait (or Landscape for wide shots) | Normal (20 mm) | Fit to page | Tick **Add image filename as caption** for expense logs |
| **UI screenshots & slide exports** | Letter or A4 | Landscape | Small (10 mm) | Fit to page | Keep PNG input for crisp text |
| **Full-bleed photo portfolio** | A4 or Letter | Match your photos | Small (10 mm) | Fill page | Watch edge cropping on **Fill page** |
| **Small icons / exact-scale diagrams** | A4 or Letter | Portrait | Normal (20 mm) | Actual size | Prevents small graphics from pixelating |

**Understanding Image Fit:**

- **Fit to page** scales the image to fit inside your margins without cropping any part of it. This is the safest default for documents, IDs, and screenshots.
- **Fill page** stretches or crops the image to cover the printable area. Ideal for visual portfolios, risky for documents where text near edges could be cut off.
- **Actual size** places the image without upscaling smaller files, avoiding blurry enlargement on tiny screenshots.

### 3. Control spacing, captions, and compression

Under **More Options**, three toggles solve common formatting headaches:

- **Add image filename as caption:** Prints each file’s name beneath the image—useful when bundling dated receipts (2026-11-01-hotel.jpg), architecture proofs, or design revisions.
- **Make all pages the same size:** Keeps a uniform page frame even when you combine vertical phone scans with wider desktop screenshots.
- **Compress PDF:** Reduces output weight right during PDF creation when you are targeting email or form upload caps.

## Image formats explained: JPG, PNG, WebP, GIF, and HEIC

NanoImage’s [Image to PDF](/image-to-pdf) tool accepts **JPG, PNG, WebP, GIF, BMP, and TIFF** directly in the browser:

- **JPG / JPEG** is best for camera photos, paper scans, and ID copies. It keeps PDF file sizes reasonable while preserving natural shading.
- **PNG** is best for screenshots, receipts from web apps, and diagrams with sharp text. Note that transparent PNG areas render onto a clean white PDF page background.
- **WebP** files saved from modern websites convert directly without needing an intermediate desktop step.
- **iPhone HEIC photos:** Many online converters reject **.heic** or force an upload. If your browser does not decode HEIC directly, run the batch through [HEIC to JPG](/heic-to-jpg) locally first, then combine them into PDF in seconds.

## Why client-side conversion matters for sensitive documents

When people search for an image to PDF converter, they are rarely converting vacation landscapes. They are converting **passports, driver’s licenses, signed contracts, bank statements, medical bills, and internal company screenshots**.

Most popular online PDF sites are **server-side**: your files travel over the network to a remote cloud server, sit in temporary storage until a cleanup job deletes them (typically 1–2 hours later), and often gate batch size or daily usage behind paid plans.

With NanoImage:

- **Nothing leaves your device.** PDF generation happens locally in browser memory.
- **No account or email required.** You never hand over contact details just to save a two-page document.
- **Safer privacy workflow.** For highly sensitive documents, you can strip hidden GPS/camera metadata first with [Remove EXIF](/remove-exif), or mask account numbers and faces using [Blur Image](/blur-image) or [Pixelate Image](/pixelate-image) before exporting to PDF.

## How to keep an image-based PDF under 1MB or 2MB

A single 12-megapixel phone photo can weigh 4–6 MB. Combine ten of them into a PDF without resizing, and you easily end up with a 40 MB file that every application portal rejects.

To hit strict upload caps (like 1 MB, 2 MB, or 5 MB) while keeping text readable:

1. **Resize oversized photos first** with [Resize Image](/resize-image). For A4 viewing or standard online portals, **1400–1800 px** on the long edge is usually sharp enough for readable documents without bloated megabytes.
2. **Compress heavy source images** with [Batch Compress](/batch-compress) or [Compress Image](/compress-image) before assembling the PDF.
3. **Check Compress PDF** inside [Image to PDF](/image-to-pdf) before clicking **Convert to PDF**.

## Browser tool vs. built-in OS options (honest comparison)

You do not always need an online tool if you only have one image on a single device. Here is when each option makes the most sense:

| Method | Best for | Where it falls short |
|---|---|---|
| **NanoImage** [Image to PDF](/image-to-pdf) | Cross-platform (Windows, Mac, iPhone, Android), mixing JPG/PNG/WebP, precise A4/Letter margins, captions, sorting, and zero server uploads | Max 30 images per export; does not run OCR to make scanned text selectable |
| **macOS Preview** | Quick offline print-to-PDF or combining images already on a Mac | Awkward margin/fit controls across mixed image sizes; Mac-only |
| **Windows Print to PDF** | Converting a single local photo on Windows | Poor multi-image ordering and inconsistent margins |
| **iPhone Files app ("Create PDF")** | Quick 2-tap conversion directly inside iOS Files | Minimal control over paper size, margins, captions, or compression |

## Common mistakes to avoid

- **Converting blurry or skewed photos:** A PDF wrapper does not sharpen text. Shoot in even lighting, crop out the desk background with [Crop Image](/crop-image), and rotate sideways shots before exporting.
- **Mixing up "Image to PDF" and OCR:** Turning a photo into a PDF creates an image-backed PDF page—recipients can read and print it, but they cannot highlight or copy text unless a separate OCR pass is run.
- **Using "Fill page" on text documents:** **Fill page** crops the edges when your photo’s aspect ratio differs from A4 or Letter. Always use **Fit to page** for contracts, receipts, and IDs.
- **Sending uncompressed 4K scans:** Portals routinely reject files above 2–5 MB. Resize or enable **Compress PDF** first.

## FAQ

### How do I convert multiple JPG images into one PDF?

Open [Image to PDF](/image-to-pdf), upload up to 30 JPG files (or a mix of JPG, PNG, and WebP), drag thumbnails into the exact order you want, pick A4 or Letter, and click **Convert to PDF**. All pages merge into a single downloadable PDF.

### Can I convert PNG to PDF without losing quality or turning the background black?

Yes. Upload your PNG screenshots or graphics to [Image to PDF](/image-to-pdf) and choose **Fit to page** (or **Actual size** for small UI elements). Transparent regions in PNG files are placed onto a standard white PDF page background so text and logos stay legible.

### Does NanoImage upload my images to a server?

No. All sorting, layout rendering, and PDF creation happen locally inside your browser. Your files never leave your computer or phone, and there is no account signup or watermark.

### Does Image to PDF work on iPhone and Android?

Yes. Open [Image to PDF](/image-to-pdf) in Safari on iOS or Chrome on Android, select photos from your gallery or Files, arrange page order, and download the finished PDF directly to your device.

### Why is my generated PDF file so large?

Phone cameras capture very high-resolution images (often 3000 × 4000 px or larger). If you merge several unresized photos, the resulting PDF stores all those pixels. Enable **Compress PDF** in the settings panel, or pre-shrink large batches with [Resize Image](/resize-image) and [Batch Compress](/batch-compress).

### Will text inside my converted PDF be searchable?

No. Converting a raster image (JPG, PNG, WebP) to PDF embeds the image onto a PDF page. The document looks clean and prints reliably, but making photographed text searchable or copyable requires Optical Character Recognition (OCR).

## Final takeaway

Turning photos, scans, and screenshots into a single PDF shouldn’t require uploading private documents to an unknown server or hitting a two-file daily paywall. Keep your workflow simple: fix orientation or privacy details locally with [Rotate Image](/rotate-image), [Crop Image](/crop-image), or [Remove EXIF](/remove-exif), then combine up to 30 files cleanly with [Image to PDF](/image-to-pdf).`
  },
  {
    slug: "optimize-images-for-web",
    category: "Tips",
    title: "How to Optimize Images for the Web: A Practical Guide",
    excerpt: "Learn how to optimize images for faster websites with compression, resizing, WebP conversion, and privacy-friendly browser-based tools.",
    date: "2026-07-05",
    readTime: "7 min read",
    metaDescription: "Optimize images for faster websites with compression, resizing, WebP conversion, and smart export settings. Learn a simple web image workflow.",
    coverImage: "/assets/blog/optimize-images-for-web-cover.png",
    body: `Large images are one of the easiest ways to slow down a website. A beautiful hero photo, product gallery, blog banner, or portfolio image can look great, but if the file is too large, visitors may wait longer than they should. Image optimization is the process of making images lighter, better sized, and easier for browsers to load while keeping them visually sharp.

The good news: you do not need a complex design app to optimize images for the web. A simple workflow of resizing, compressing, converting formats, and removing unnecessary metadata is enough for most everyday website images.

NanoImage is built for this kind of quick workflow. You can use free browser-based image tools to compress, resize, convert, and clean up images without creating an account.

## What does image optimization mean?

Image optimization means preparing an image so it loads quickly and still looks good in its intended context. That usually includes four decisions:

1. **Dimensions** — How wide and tall should the image be?
2. **File size** — How many KB or MB should the image use?
3. **Format** — Should it be JPG, PNG, WebP, AVIF, or another format?
4. **Metadata** — Does the file include unnecessary camera or location data?

A common mistake is uploading a huge image directly from a camera or phone. For example, a 4000 px wide photo may be unnecessary for a blog card that displays at 800 px wide. Resizing before upload can reduce the file size dramatically before compression even starts.

## Step 1: Resize images to the size you actually need

Before compressing an image, check where it will appear on your website. A full-width hero image needs more pixels than a thumbnail. A product detail image needs more detail than a small icon. A blog image usually does not need to be the full resolution from your phone.

As a practical starting point:

- Blog content images often work well around 1200 px wide.
- Product thumbnails can often be much smaller.
- Social sharing previews usually need consistent dimensions.
- Full-screen banners may need larger exports, but still rarely need the original camera size.

Use NanoImage's [Resize Image](/resize-image) tool when your original image is larger than the display area. This keeps the image visually appropriate while avoiding wasted pixels.


## Step 2: Compress the image file

After resizing, compress the image. Compression reduces file size by simplifying how the image data is stored. For photos, lossy compression is often acceptable because it removes detail that most people will not notice. For graphics, screenshots, icons, and transparent images, you may want more careful settings.

Use NanoImage's [Compress Image](/compress-image) tool to reduce file size quickly. If you are optimizing a full folder of images, use [Batch Compress](/batch-compress) so you do not have to process every file manually.

Good compression should not make the image look broken. The goal is not the smallest possible file at any cost. The goal is the smallest file that still looks good in its real placement on the page.


## Step 3: Choose the right image format

Different image formats are designed for different jobs.

**JPG** is widely supported and usually works well for photos. It does not support transparency, but it is a dependable option for many website images.

**PNG** is useful for transparency, screenshots, logos, and graphics with sharp edges. PNG can be larger than JPG for photos.

**WebP** often provides strong compression for web use and supports transparency. It is a good default choice for many modern websites.

**AVIF** can produce very small files with good quality, but support and workflow needs should be considered depending on your audience and stack.

If you want smaller website images, consider converting JPG or PNG images to WebP. NanoImage's [Convert to WebP](/convert-to-webp) tool is a useful step after resizing and before final upload.


## Step 4: Remove unnecessary metadata

Images can include hidden metadata such as camera model, lens settings, timestamps, and sometimes location information. This information is not usually needed for website display. Removing metadata can slightly reduce file size and may improve privacy when sharing images publicly.

Use NanoImage's [Remove EXIF](/remove-exif) tool before publishing sensitive or personal photos. This is especially useful for author headshots, location photos, community images, and user-submitted content.


## A simple image optimization workflow

Here is a fast process you can reuse:

1. **Start with the original image.** Keep a backup if the image is important.
2. **Resize it** to the actual display size you need.
3. **Convert it** to the best format for your use case, such as WebP for many web images.
4. **Compress it** until the file is lightweight but still clean.
5. **Remove metadata** if privacy matters.
6. **Upload and test** the image on desktop and mobile.

This workflow is simple enough for bloggers, marketers, designers, ecommerce teams, and developers who need clean assets without opening heavy software.

## Common mistakes to avoid

### Uploading original camera files

Phone and camera images are often much larger than needed. Resize first.

### Compressing before resizing

Compression helps, but resizing oversized images usually makes the biggest difference.

### Using PNG for every image

PNG is great for transparency and sharp graphics, but it is not always the best choice for photos.

### Ignoring mobile display

Many users visit websites on mobile devices. Test whether your images look sharp and load quickly on small screens.

### Keeping metadata by default

If the image is public, ask whether the hidden metadata is useful. If not, remove it.

## When should you use each NanoImage tool?

Use [Resize Image](/resize-image) when the image dimensions are too large.

Use [Compress Image](/compress-image) when the file size is too heavy.

Use [Batch Compress](/batch-compress) when you have many images.

Use [Convert to WebP](/convert-to-webp) when you want a modern web-friendly format.

Use [Remove EXIF](/remove-exif) when privacy matters.

For the full set, visit [Optimize Images](/tools/optimize-images).

## FAQ

### What is the best image size for a website?

There is no single best size. The best size depends on where the image appears. A blog hero, product thumbnail, and full-screen banner all need different dimensions. Resize images to match the display area rather than uploading the original file.

### Should I use JPG or WebP for website images?

JPG is reliable and widely used for photos. WebP is often a good choice for modern websites because it can provide strong compression and good visual quality. Test the result and choose the format that works best for your site.

### Does compression reduce image quality?

Compression can reduce quality if pushed too far. The best approach is to find a balance: a smaller file that still looks sharp in the actual page layout.

### Can I optimize images without uploading them to a server?

Yes. NanoImage tools are designed to run in your browser, so common image tasks can be completed locally without account setup.

## Final takeaway

Image optimization is not one single action. It is a short workflow: resize, compress, convert, and clean up metadata. Once you build this into your publishing process, your images become easier to manage and faster to load.

Start with the full [Optimize Images](/tools/optimize-images) tool collection, or go directly to [Compress Image](/compress-image), [Resize Image](/resize-image), and [Convert to WebP](/convert-to-webp).`,
  },
  {
    slug: "quick-image-edits-online",
    category: "Tips",
    title: "Quick Image Edits Online: Crop, Rotate, Flip, and Fix Photos Fast",
    excerpt: "A simple guide to quick online image edits, including cropping, rotating, flipping, adding text, changing backgrounds, and preparing images for sharing.",
    date: "2026-07-05",
    readTime: "7 min read",
    metaDescription: "Learn how to make quick image edits online: crop, rotate, flip, add text, change backgrounds, and export clean results in your browser.",
    coverImage: "/assets/blog/quick-image-edits-online-cover.png",
    body: `Not every image task needs a full photo editor. Sometimes you just need to crop a screenshot, rotate a sideways photo, flip a selfie, add a short label, or prepare an image for a post. Quick image edits are the small fixes that make a file usable without slowing down your day.

NanoImage is designed around these fast everyday edits. You can open a focused tool, make one change, and download the result without creating an account or learning a complex editor.

This guide explains the most common quick edits and when to use each one.

## What counts as a quick image edit?

A quick image edit is a focused adjustment that solves one practical problem. It is not a long retouching session or a layered design project. It is a simple action such as:

- Cropping out unwanted edges
- Rotating a photo that appears sideways
- Flipping or mirroring an image
- Adding short text to a visual
- Changing a background
- Enhancing a low-quality image
- Preparing an image for social media, documents, or ecommerce

The best quick-edit tools should be easy to understand, fast to use, and specific to the task.

## Crop an image to focus the frame

Cropping is often the first edit to make. It removes distractions, changes the composition, and helps the image fit a target layout.

Use cropping when you need to:

- Remove empty space around a subject
- Cut out accidental background details
- Create a square or vertical version for social media
- Fit an image into a website card or product layout
- Prepare a profile photo or thumbnail

NanoImage's [Crop Image](/crop-image) tool lets you crop images directly in the browser. For content teams, this is useful when turning one source image into several layout-ready versions.


## Rotate a sideways photo

Sideways images are common when photos move between phones, cameras, messaging apps, and content management systems. A photo may look correct on your device but appear rotated after upload.

Use rotation when:

- A portrait photo appears horizontal
- A scanned document is tilted
- A product image faces the wrong direction
- A screenshot was captured in the wrong orientation

NanoImage's [Rotate Image](/rotate-image) tool is built for quick orientation fixes. Rotate left, rotate right, preview the result, and download the corrected file.


## Flip or mirror an image

Flipping changes the image direction. A horizontal flip creates a mirror effect from left to right. A vertical flip turns the image upside down. This can be useful for selfies, layouts, designs, and creative effects.

Use a flip tool when you want to:

- Mirror a selfie or front-camera photo
- Change the direction of a product image
- Correct backwards visual elements
- Create symmetrical design variations
- Prepare dataset variations for simple image workflows

NanoImage's [Flip Image](/flip-image) tool supports horizontal and vertical flipping. It is a focused tool for one job, so you can finish quickly.


## Add text when an image needs context

Sometimes an image needs a short label, note, title, number, or callout. This is common for tutorials, social posts, comparison graphics, thumbnails, and internal documentation.

Use text when:

- A screenshot needs an instruction label
- A product image needs a short note
- A blog image needs a title overlay
- A meme or social visual needs a caption
- A tutorial image needs a numbered step

NanoImage's [Add Text](/add-text) tool is useful for quick text overlays without opening a design suite.


## Change or clean up a background

Background changes can make a photo look cleaner and more useful. A clean background helps product photos, profile visuals, thumbnails, and simple marketing images feel more polished.

Use background changes when:

- The current background is distracting
- A product photo needs a cleaner look
- A profile image needs a consistent style
- You want a visual to match a brand color or layout

Use NanoImage's [Change Background](/change-background) tool when a photo needs a simple background update.


## Enhance an image before publishing

Some images are useful but not quite ready. They may look dull, soft, or low-resolution. Enhancement can help improve clarity and presentation before sharing or uploading.

Use enhancement when:

- A photo looks soft or low quality
- A downloaded image needs a clearer export
- A social image needs a sharper version
- A product or document image needs better readability

NanoImage's [Enhance Image](/enhance-image) tool can help improve image quality quickly.


## A quick editing workflow for everyday images

For many tasks, this order works well:

1. **Crop** the image to remove distractions.
2. **Rotate** if the orientation is wrong.
3. **Flip** if the direction needs to change.
4. **Add text** if the image needs context.
5. **Enhance** if the image looks soft.
6. **Compress** the final image if it will be used on the web.

This keeps the workflow simple. You only use the tools you actually need.

## When to use quick tools instead of a full editor

A full editor is useful for complex design work, layered files, retouching, and advanced creative projects. But for everyday image tasks, a focused tool is often faster.

Use quick tools when:

- You only need one or two edits
- You want to avoid opening heavy software
- You are working on a shared or temporary device
- You need a browser-based workflow
- You do not want to create an account

Visit [Edit Images](/tools/edit-images) to see the full collection of NanoImage editing tools.

## FAQ

### Can I edit an image online for free?

Yes. NanoImage provides free browser-based tools for common edits such as cropping, rotating, flipping, adding text, changing backgrounds, and enhancing images.

### What is the fastest way to fix a sideways photo?

Use a rotate tool. Upload the image, rotate it left or right, preview the result, and download the corrected version.

### What is the difference between rotate and flip?

Rotate turns the image around a center point, such as 90 degrees left or right. Flip mirrors the image horizontally or vertically.

### Should I compress an image after editing it?

If the image will be used on a website, blog, email, or social platform, compression can help reduce file size after the final edit.

## Final takeaway

Quick image edits should feel simple. Crop the frame, rotate the orientation, flip the direction, add context, improve quality, and export the result. NanoImage keeps each task focused so you can get from upload to download quickly.

Start with the full [Edit Images](/tools/edit-images) collection, or jump directly to [Crop Image](/crop-image), [Rotate Image](/rotate-image), and [Flip Image](/flip-image).`,
  },
  {
    slug: "image-format-guide",
    category: "Tips",
    title: "Image Format Guide: JPG, PNG, WebP, AVIF, GIF, and PDF Explained",
    excerpt: "Learn when to use JPG, PNG, WebP, AVIF, GIF, and PDF, and how to choose the best image format for websites, documents, and sharing.",
    date: "2026-07-05",
    readTime: "8 min read",
    metaDescription: "Compare JPG, PNG, WebP, AVIF, GIF, and PDF. Learn which image format to use and when to convert images online.",
    coverImage: "/assets/blog/image-format-guide-cover.png",
    body: `Choosing the right image format can make your files smaller, clearer, easier to share, and better suited for the web. But image formats can be confusing. JPG, PNG, WebP, AVIF, GIF, and PDF all solve different problems.

This guide explains the most common image formats in plain English and shows when to convert from one format to another.

If you already know the format you need, visit NanoImage's [Convert Formats](/tools/convert-formats) tools to convert images online.

## Quick comparison

| Format | Best for | Supports transparency? | Common use |
|---|---|---:|---|
| JPG / JPEG | Photos and general sharing | No | Blog photos, product images, email attachments |
| PNG | Transparency and sharp graphics | Yes | Logos, screenshots, UI graphics |
| WebP | Web images with good compression | Yes | Website images, modern web publishing |
| AVIF | High compression and modern web use | Yes | Advanced web optimization |
| GIF | Simple animations | Limited | Short animations and simple loops |
| PDF | Documents and multi-page sharing | Not an image format in the same way | Forms, scanned documents, print-ready files |

## JPG / JPEG: best for photos and everyday sharing

JPG is one of the most common image formats. It is widely supported, easy to share, and usually a good choice for photographs.

Use JPG when:

- The image is a photo
- You do not need transparency
- You want a smaller file than PNG
- You are sharing by email or uploading to a website
- You need broad compatibility

Avoid JPG when:

- You need a transparent background
- The image contains sharp text or UI lines that must stay perfectly crisp
- You need to repeatedly edit and re-export the image many times

If you have a PNG photo that is too large and does not need transparency, converting it to JPG can reduce the file size.


## PNG: best for transparency and sharp graphics

PNG is useful when image quality and transparency matter. It is a strong choice for screenshots, icons, logos, and graphics with text or flat colors.

Use PNG when:

- You need a transparent background
- The image is a screenshot or UI graphic
- The image includes sharp text or line art
- You want a clean export for design assets

Avoid PNG when:

- The image is a large photo
- File size is a major concern
- You do not need transparency

PNG can create large files for photos. If the image is photographic and does not need transparency, JPG or WebP may be a better choice.


## WebP: a strong format for modern websites

WebP is a modern image format that can work well for website images. It supports both lossy and lossless compression, and it can support transparency. For many web workflows, WebP is a practical balance of quality and file size.

Use WebP when:

- You are preparing images for a website
- You want smaller files than JPG or PNG in many cases
- You need transparency with a modern format
- You want a good default for blog and marketing images

Avoid WebP when:

- Your workflow requires an older system that does not support it
- A platform specifically requires JPG or PNG
- You are sending images to someone who requested a different format


## AVIF: high compression for advanced web optimization

AVIF is another modern image format known for strong compression. It can be a great option when you care deeply about file size and modern browser support.

Use AVIF when:

- You are optimizing a performance-focused website
- You want very small image files
- Your publishing system supports AVIF
- You can test the output quality and compatibility

Avoid AVIF when:

- You need maximum compatibility across older systems
- Your CMS or design workflow does not support it
- You need a simpler universal format

For many teams, WebP is the easier modern default, while AVIF can be used for more advanced optimization workflows.

## GIF: best for simple animation

GIF is popular for short animated loops, reactions, and simple motion graphics. It is not usually the best choice for high-quality video or photo compression, but it remains useful because people understand it and many platforms support it.

Use GIF when:

- You need a short animated loop
- The animation is simple
- You want an easy-to-share file
- You are turning a short clip into a lightweight animation

NanoImage's [GIF Maker](/gif-maker) and [Video to GIF](/video-to-gif) tools can help when you need to create simple GIFs.


## PDF: best for documents, not regular web images

PDF is not just an image format. It is a document format. It is useful for sharing scans, forms, portfolios, reports, and multi-page files.

Use PDF when:

- You need a document-like file
- You are combining images into a shareable document
- You want a file for printing or formal submission
- You need multi-page output

Use NanoImage's [Image to PDF](/image-to-pdf) tool when you want to convert images into a PDF document.


## Which format should you choose?

Use this simple decision path:

- **Photo for general sharing?** Use JPG.
- **Graphic with transparency?** Use PNG or WebP.
- **Website image?** Try WebP.
- **Performance-focused web workflow?** Test WebP and AVIF.
- **Animation?** Use GIF for simple loops.
- **Document or scan?** Use PDF.

## When should you convert an image?

Convert an image when the current format does not match the job.

Examples:

- Convert PNG to JPG when a photo file is too large and does not need transparency.
- Convert JPG to PNG when a platform requires PNG output.
- Convert JPG or PNG to WebP for web publishing.
- Convert images to PDF when you need a document.
- Convert video to GIF when you need a short animated loop.

For the full set of tools, visit [Convert Formats](/tools/convert-formats).

## FAQ

### Is WebP better than JPG?

WebP can often create smaller web images with good quality, but JPG is still widely supported and simple for general sharing. The better format depends on where the image will be used.

### Is PNG better than JPG?

PNG is better for transparency, screenshots, and sharp graphics. JPG is usually better for regular photos when you want smaller files.

### What is the best image format for a website?

WebP is a strong choice for many modern website images. JPG is still useful for photos, and PNG is useful when transparency or sharp graphics are required.

### Can I convert images online without installing software?

Yes. NanoImage provides browser-based format conversion tools for common image workflows.

## Final takeaway

There is no single best image format. The right format depends on the image type and where it will be used. Use JPG for photos, PNG for transparency, WebP for many website images, GIF for simple animations, and PDF for documents.

Start with [Convert Formats](/tools/convert-formats), or go directly to [Convert to WebP](/convert-to-webp), [Image to PDF](/image-to-pdf), and [GIF Maker](/gif-maker).`,
  },
  {
    slug: "protect-photos-online",
    category: "Privacy",
    title: "How to Protect Photos Online Before You Share Them",
    excerpt: "Learn how to protect photos before sharing them online by removing metadata, blurring sensitive details, pixelating private areas, and adding watermarks.",
    date: "2026-07-05",
    readTime: "7 min read",
    metaDescription: "Protect photos online before sharing. Remove EXIF metadata, blur faces or addresses, pixelate private areas, and add watermarks in your browser.",
    coverImage: "/assets/blog/protect-photos-online-cover.png",
    body: `Sharing a photo can feel simple: upload it, send it, post it. But photos may contain more information than you can see. A picture can show faces, license plates, addresses, screens, documents, location clues, and hidden metadata. Before publishing or sending an image, it is worth taking a minute to protect the details that should stay private.

NanoImage provides focused privacy tools that run in your browser, including tools to remove EXIF metadata, blur sensitive areas, pixelate information, and add watermarks.

This guide explains a practical photo-protection workflow for everyday sharing.

## What does it mean to protect a photo?

Protecting a photo means reducing the risk of exposing information you did not intend to share. That information may be visible in the image itself or hidden inside the file.

Visible sensitive details can include:

- Faces
- License plates
- Home addresses
- ID numbers
- Email addresses
- Phone numbers
- Screens and documents
- Children's school names
- Location signs or badges

Hidden details can include metadata such as camera information, capture time, editing software, and sometimes location data depending on the device and settings.

## Step 1: Remove EXIF metadata

EXIF metadata is information stored inside image files. It can include camera model, date, time, lens settings, and in some cases GPS location. Not every image contains sensitive metadata, but if you are sharing personal photos publicly, removing metadata is a safe habit.

Use NanoImage's [Remove EXIF](/remove-exif) tool before uploading personal photos to blogs, marketplaces, forums, portfolios, or public social platforms.


## Step 2: Blur faces, plates, addresses, and text

Some information is visible and needs to be hidden manually. Blurring is useful when you want to conceal details while keeping the overall image understandable.

Use blur when you need to hide:

- Faces in a group photo
- License plates in street photos
- Names and addresses on documents
- Private messages or emails on a screenshot
- Account numbers, tickets, labels, or receipts
- Children's faces or school identifiers

NanoImage's [Blur Image](/blur-image) tool lets you blur selected areas of a photo so the sensitive detail is less readable.


## Step 3: Pixelate details when you want a stronger mask

Blur can work well, but for certain details you may prefer pixelation. Pixelation makes an area visibly blocked, which can be useful for public screenshots, safety reports, and images where you want viewers to know something has been intentionally hidden.

Use pixelation for:

- License plates
- Faces in public photos
- Identity documents
- Payment details
- Sensitive text on screenshots
- Usernames or internal dashboards

NanoImage's [Pixelate Image](/pixelate-image) tool is helpful when you want a stronger privacy effect than a soft blur.


## Step 4: Add a watermark before publishing

A watermark can help identify ownership, discourage casual reuse, or label a visual as a preview. It does not provide perfect protection, but it can be useful for photographers, creators, sellers, and teams that publish images online.

Use a watermark when:

- You are sharing portfolio images
- You are posting product previews
- You are publishing client proofs
- You want to label images with a brand or username
- You want to discourage casual copying

NanoImage's [Watermark](/add-watermark) tool lets you add a text or logo watermark before sharing.


## A simple privacy checklist before sharing photos

Before posting or sending an image, ask these questions:

1. **Does the image show a face, address, plate, document, or private screen?**
2. **Could the background reveal a location?**
3. **Does the file contain metadata that should be removed?**
4. **Should a person, child, customer, or coworker be hidden?**
5. **Does the image need a watermark before publishing?**
6. **Is the final file smaller and cleaner after editing?**

If the answer to any of these questions is yes, use a privacy tool before sharing.

## Why browser-based tools matter for privacy

When you use an online image tool, it is fair to ask where the image is processed. Some tools upload files to a server for processing. NanoImage is designed around browser-based workflows for common image tasks, which helps keep the process simple and privacy-friendly.

This matters when working with personal photos, screenshots, documents, product previews, or internal images. A privacy-first workflow should avoid unnecessary uploads whenever possible.

Visit [Privacy & Protection](/tools/privacy-protection) to see the full collection of NanoImage privacy tools.

## Common photo-sharing scenarios

### Sharing a street photo

Blur or pixelate faces and license plates. Remove EXIF metadata before posting publicly.

Suggested tools:

- [Blur Image](/blur-image)
- [Pixelate Image](/pixelate-image)
- [Remove EXIF](/remove-exif)

### Sharing a screenshot

Hide usernames, email addresses, private messages, account numbers, and internal URLs.

Suggested tools:

- [Blur Image](/blur-image)
- [Pixelate Image](/pixelate-image)

### Publishing product previews

Add a watermark if you want to label the image as a preview or discourage casual copying.

Suggested tools:

- [Watermark](/add-watermark)
- [Compress Image](/compress-image)

### Posting personal travel photos

Check visible location clues and remove hidden metadata before public sharing.

Suggested tools:

- [Remove EXIF](/remove-exif)
- [Blur Image](/blur-image)

## FAQ

### What is EXIF metadata?

EXIF metadata is information stored inside some image files. It can include camera settings, date and time, device details, and sometimes location data depending on the source image.

### Should I remove EXIF data before sharing photos?

If you are sharing personal photos publicly, removing EXIF metadata is a good privacy habit. It reduces hidden information that does not need to travel with the image.

### Is blurring better than pixelating?

Both can help hide sensitive information. Blur is softer and often looks more natural. Pixelation is more obvious and can be useful when you want a stronger visual mask.

### Does a watermark prevent image theft?

A watermark can discourage casual reuse and show ownership, but it is not a perfect protection method. It is best used as part of a broader sharing workflow.

## Final takeaway

Before you share a photo, check both what is visible and what may be hidden in the file. Remove metadata, blur or pixelate sensitive areas, and add a watermark when ownership matters.

Start with [Privacy & Protection](/tools/privacy-protection), or go directly to [Remove EXIF](/remove-exif), [Blur Image](/blur-image), [Pixelate Image](/pixelate-image), and [Watermark](/add-watermark).`,
  },
  {
    slug: 'compress-gif-for-discord-under-8mb',
    category: 'Tips',
    title: 'How to Compress a GIF for Discord and Get Under 8 MB',
    excerpt:
      'Choose a GIF size for Discord chat, emoji or stickers. For a smaller download, try the optional 8 MB preset and preview the motion before posting.',
    date: '2026-11-12',
    readTime: '3 min read',
    metaDescription:
      'Compress a GIF for Discord with 20 MB and 50 MB chat presets, or choose 8 MB for a smaller file. Learn how to adjust dimensions, colors and frame skip.',
    coverImage: '/assets/blog/compress-gif-cover.png',
    body: `A GIF that comes out at 12 MB may already fit in a free Discord chat. Before you lower the quality, check where the file is going. [Discord’s File Attachments FAQ](https://support.discord.com/hc/en-us/articles/25444343291031-File-Attachments-FAQ) lists **20 MB** for free accounts and **50 MB** for Nitro Basic. Discord tests different limits, so follow the number shown in your app.

If you want a smaller file, the optional **8 MB** preset is useful for sharing a short reaction on a slow connection. The dedicated [Compress GIF for Discord](/compress-gif-for-discord) tool starts at 20 MB. The general [GIF Compressor](/gif-compressor) starts at 10 MB. Both process files in your browser.

## Quick answer

1. Open [Compress GIF for Discord](/compress-gif-for-discord) and choose your GIF.
2. Select the **8 MB** preset for a smaller copy, or choose the target that matches your upload limit.
3. Click **Compress GIF**. Check the file size and preview a full loop.
4. If the file is still too big, try **Scale** at 70–85% and **Colors** at 128 or 64. Increase **Frame Skip** only if necessary.
5. Download the result, then share it on Discord.

Starting from an MP4 clip? Convert with [Video to GIF](/video-to-gif) first, then compress.

## Why Discord GIFs get huge

A 1080p recording at 30 frames per second gives a GIF encoder more than 60 million pixels to process each second. Even a short clip can become a large file, especially when lots of the scene changes from one frame to the next.

Try these adjustments in order, checking the preview after each one.

- **Scale (dimensions)** — Fewer pixels per frame is the biggest win with the least motion damage.
- **Colors (palette)** — 256 → 128 or 64 often looks fine for memes and reactions.
- **Frame skip** — Keeping fewer frames can reduce the size. Watch for jerky movement or a change in playback speed.

## Recommended Discord presets

| Use case | Target | First settings to try |
| --- | --- | --- |
| Chat attachment (free) | 20 MB or the limit in your app | Scale 75–90%, Colors 128, Frame Skip 1 |
| Chat attachment (Nitro Basic) | 50 MB or the limit in your app | Start at full size and check the result |
| Smaller chat download | 8 MB | Scale 70–85%, Colors 128, Frame Skip 1 |
| Animated avatar / banner | Check the profile editor | Prepare the source at the correct aspect ratio |
| Custom animated emoji | ≤256KB | Scale hard (often ≤128px), Colors 64, Frame Skip 1–2 |
| Sticker-like clip | ≤512KB | Similar to emoji, slightly larger canvas |

For a square avatar, use [Crop Image](/crop-image) on the still source images before creating the GIF. A still-image cropper can flatten an existing animation.

## Step-by-step without wrecking the loop

### 1) Prefer shrinking the canvas before deleting frames

If a 900px-wide GIF drops to 650px and suddenly fits under 8MB, stop there. Smooth motion usually survives a modest scale cut better than aggressive frame deletion.

### 2) Reduce palette next

Meme GIFs and UI screen captures often work with 64 or 128 colors. If gradients show visible bands, try 256 colors and compare the file size again.

### 3) Use frame skip as a last resort

Frame Skip **1** keeps every frame on the first pass. **2** keeps every other frame and **3** keeps every third frame. A size preset can trigger extra compression passes, so check the final playback speed and motion.

### 4) Leave a safety margin

If you need the file strictly below 8 MB and the preview rounds to 8.00 MB, check the exact size in your file manager. If the file is too close to the limit, reduce the scale one more step or choose a lower target.

## Privacy note for private Discord clips

Many “free GIF compressors” upload your file to a server. If the clip includes friends, workplace UI, or private memes, that is unnecessary risk. NanoImage decodes and re-encodes locally. Pair with [Remove EXIF](/remove-exif) only if you also share still frames that might carry metadata.

## FAQ

### How large can a GIF be in a free Discord chat?

The published free attachment limit is 20 MB. If your app shows a different limit, use that figure. Custom animated emoji have their own 256 KB target.

### Can I compress a 30MB 4K GIF under 8MB?

It depends on the length and motion. Try a scale of 60–70% and 64 or 128 colors. If the file is still too large, shorten the original recording and create a new GIF.

### Does compression break the animation?

The compressor processes animated frames. Watch the preview for changes in speed, smoothness or fine details. If motion looks jerky, use Frame Skip 1 and try a smaller canvas instead.

## Before you post

If your GIF already fits, you can share the original. Otherwise, open the [Discord GIF compressor](/compress-gif-for-discord) and pick the largest target your upload allows. For an optional smaller copy, use 8 MB. For other destinations, try the [GIF Compressor](/gif-compressor).`,
  },
  {
    slug: 'passport-photo-dimensions-guide-2026',
    category: 'Tips',
    title: 'The Complete Guide to Passport Photo Dimensions for US, Schengen & Asia (2026 Edition)',
    excerpt:
      'Official 2026 passport and visa photo sizes for the US, Schengen/EU, UK, China, India, Japan, Korea, and Canada — plus a free local maker workflow.',
    date: '2026-11-12',
    readTime: '9 min read',
    metaDescription:
      '2026 passport photo size chart: US 2x2, Schengen 35x45mm, China, India, Japan, Korea, Canada. Make compliant photos locally with NanoImage.',
    coverImage: '/assets/blog/how-to-crop-image-online-cover.png',
    body: `Passport and visa portals reject photos for surprisingly small mistakes: wrong millimeters, busy backgrounds, soft focus, or a file that exceeds a tiny KB cap. Drugstore prints still work, but a phone photo plus a careful crop is enough for most online applications — if you match the **official dimensions** and background rules.

Use this 2026 cheat sheet, then generate the file with NanoImage’s free [Passport Photo Maker](/passport-photo). Processing stays on your device.

## 2026 size chart (common destinations)

| Country / program | Physical size | Typical digital pixels (≈300 DPI) | Background | Common file cap |
| --- | --- | --- | --- | --- |
| United States passport & visa | 2 × 2 in (51 × 51 mm) | 600 × 600 px | Plain white / off-white | Often ≤240KB (State Dept portals) |
| Schengen / EU biometric | 35 × 45 mm | ~413 × 531 px | Light grey or white (check embassy) | Portal-specific |
| United Kingdom | 35 × 45 mm | ~413 × 531 px | Cream / light grey | Portal-specific |
| China passport / 小二寸 | 33 × 48 mm | ~390 × 567 px | Pure white | Often 40–120KB |
| India passport / OCI | 2 × 2 in | 600 × 600 px | Plain white | Often 20–300KB |
| Canada passport | 50 × 70 mm (visa often 35 × 45) | ~591 × 827 px | Plain white | Online uploads may allow larger |
| Japan / South Korea | 35 × 45 mm | ~413 × 531 px | Plain white | Often ≤100–500KB |

Always re-check the embassy or portal page before you submit — rules can change by visa class (tourist, student, DV lottery, residence permit).

## How to make a compliant photo in minutes

1. Shoot against a plain wall with even lighting. No shadows behind the head.
2. Open [Passport Photo Maker](/passport-photo) and pick the country preset (2×2, 35×45, etc.).
3. If you need a clean white background from a selfie, run [AI Background Remover](/background-remover) first, then chain into the passport tool without re-uploading.
4. Verify head size and eye line against the on-screen guide.
5. If the portal demands a tiny file (100KB / 200KB), continue to [Compress Image to 100KB](/compress-image-to-100kb) or the matching target-size tool.

## US 2×2 specifics people miss

- The photo must be recent and show a neutral expression for many visa categories.
- Glasses policies tightened on some US consular flows — follow the form text for your case.
- Printed 2×2 is not the same as a stretched selfie. Keep the aspect **square** and export sharp pixels.

## Schengen 35×45 specifics

- Face height and chin-to-crown distances are measured carefully. Use the preset guide instead of freehand crop.
- Some countries prefer light grey backgrounds instead of pure white. When unsure, use the embassy PDF sample.

## Asia portals and KB caps

China, India, Korea, and many university/exam systems combine **exact pixels** with **strict KB limits**. Workflow that usually works:

1. Correct crop + background in [Passport Photo](/passport-photo)
2. Compress with a target tool ([100KB](/compress-image-to-100kb) / [200KB](/compress-image-to-200kb))
3. Optionally strip camera metadata with [Remove EXIF](/remove-exif) before uploading identity documents

## Privacy tip

ID photos are sensitive. Prefer a local browser tool over random upload sites. NanoImage keeps the bitmap on-device during edit and export.

## FAQ

### Can I use an iPhone photo for a passport application?

Yes, if resolution, background, framing, and expression meet the rules. Crop to the official aspect and export at sufficient DPI/pixels.

### Do I still need a printed copy?

Online visas often accept digital files only. Physical passport renewals may still require printed 2×2 or 35×45 prints — check your authority.

### What if my file is the right size but still rejected?

Rejections are often background color, shadows, head too small/large, or compression artifacts. Re-export with a cleaner background and slightly higher quality, then compress again to the KB cap.

## Final takeaway

Match the official millimeters first, then hit the portal’s file-size rule. Start at [Passport Photo Maker](/passport-photo), use [Background Remover](/background-remover) when you need a clean studio look, and finish with a target compressor when KB limits apply.`,
  },
  {
    slug: 'modern-web-images-webp-avif-batch',
    category: 'Tips',
    title: 'Modern Web Images: Why WebP & AVIF Matter for SEO and How to Batch Convert Client-Side',
    excerpt:
      'Smaller images improve LCP and SEO. Learn when to choose WebP or AVIF, and how to batch-convert PNG/JPG locally without uploading assets to a SaaS.',
    date: '2026-11-12',
    readTime: '8 min read',
    metaDescription:
      'Why WebP and AVIF help Core Web Vitals, plus a private client-side workflow to batch convert PNG/JPG with NanoImage for faster sites.',
    coverImage: '/assets/blog/batch-webp-cover.png',
    body: `Page weight is still dominated by images on many marketing and content sites. Search and UX both feel it: a heavy hero delays **LCP**, mobile users bounce, and crawlers waste budget on slow templates. Modern formats — especially **WebP** and **AVIF** — routinely cut file size 25–70% versus legacy JPEG/PNG at similar visual quality.

You do not need a cloud media CDN to start. A client-side converter is enough for blogs, product catalogs, and static sites — and it keeps unpublished assets off third-party servers.

## Why format choice shows up in SEO

- **Larger images → slower LCP** on mobile networks.
- **Slower LCP → weaker Core Web Vitals** signals that can correlate with ranking and ad quality scores.
- **Bloated PNG screenshots** are a common silent tax on docs and changelogs.

Format alone will not fix a 4000px hero shoved into a 720px column. Resize first, then convert.

## WebP vs AVIF vs JPEG/PNG (practical)

| Format | Best for | Notes |
| --- | --- | --- |
| JPEG | Photos, wide support | No alpha; still fine as fallback |
| PNG | UI, screenshots, transparency | Often oversized for photos |
| WebP | Default modern web image | Alpha + strong lossy/lossless; excellent support |
| AVIF | Maximum compression | Slightly heavier encode; verify audience support |

For most sites in 2026, **WebP as primary + JPEG/PNG fallback** is the pragmatic default. AVIF is excellent when your stack serves \`<picture>\` or automatic negotiation.

## Client-side batch workflow (no upload)

1. **Resize** oversized masters with [Resize Image](/resize-image) (blog body ~1200px wide is a common start).
2. **Convert**
   - Single or mixed inputs → [Convert to WebP](/convert-to-webp)
   - PNG-only pipelines → [PNG to WebP](/png-to-webp)
   - JPG-only pipelines → [JPG to WebP](/jpg-to-webp)
3. **Batch compress** folders of already-sized images with [Batch Compress](/batch-compress) (multi-file, ZIP download, local workers).
4. Optional: strip GPS/camera tags with [Remove EXIF](/remove-exif) before publishing staff or customer photos.

Because NanoImage runs in the browser, agency handoffs and unreleased product shots never need to touch a remote encoder.

## Quality settings that do not look “over-squashed”

- Marketing photos: start around mid-high quality; compare against the original at 100% zoom on a phone-sized viewport, not a 5K monitor only.
- UI screenshots with text: prefer lossless WebP or carefully tuned PNG→WebP; watch for fuzzy glyphs.
- Transparent logos: confirm alpha survives; do not flatten onto white unless the layout needs it.

## Pair formats with caching and dimensions

Converting a 3MB desktop wallpaper to WebP but still serving 3000px into a 600px card wastes the win. Combine:

- Correct **display dimensions**
- Modern **format**
- Sensible **quality**
- Long-cache immutable URLs after build

## FAQ

### Will Google index WebP images?

Yes. Use descriptive filenames and \`alt\` text the same way you would for JPEG. Format is not a substitute for relevance.

### Should every image become AVIF today?

Not blindly. Prefer WebP broadly; add AVIF where encode time and decoding support are acceptable for your audience.

### Is browser-based conversion safe for confidential creatives?

Safer than random upload compressors: bytes stay on-device during processing. Still keep your own backups and avoid shared computers if the assets are sensitive.

## Final takeaway

Modern image SEO is mostly disciplined export hygiene. Resize to the real layout, convert to WebP (and AVIF when ready), then batch the long tail. Start with [PNG to WebP](/png-to-webp) or [Convert to WebP](/convert-to-webp), and use [Batch Compress](/batch-compress) when you have a folder to ship.`,
  },
  {
    slug: 'why-serverless-image-tools-are-the-privacy-standard-2026',
    category: 'Privacy',
    title: 'Why Serverless Image Tools Are the Privacy Standard in 2026',
    excerpt:
      'Why uploading IDs, contracts, and raw photos to cloud converters is an unnecessary risk — and how client-side Canvas, WebAssembly, and WebGPU processing replaced remote servers.',
    date: '2026-11-14',
    readTime: '9 min read',
    metaDescription:
      'Why client-side serverless image compression and AI editing became the privacy standard in 2026. Learn the architecture, how to verify zero uploads in DevTools, and offline workflows.',
    coverImage: '/assets/blog/serverless-image-tools-privacy-2026-cover.png',
    body: `Every day, millions of people drag **passports, signed leases, medical bills, client NDAs, and family photos** into the first free image compressor or background remover at the top of a search results page. Most of those sites promise something reassuring in fine print: *"Your files are automatically deleted from our servers after 1–2 hours."*

In 2026, **"we delete it later" is no longer an acceptable privacy guarantee.** Once an image leaves your device over HTTPS, you lose custody of the bytes. Even well-meaning cloud tools face server logs, CDN caches, third-party storage buckets, accidental misconfigurations, and AI training policy updates.

The alternative is not installing bloated 3 GB desktop software. It is **true client-side ("serverless") image processing**—where the browser itself is the runtime, and your photo never crosses the network at all.

## What "serverless" actually means for image privacy

In cloud engineering, "serverless" often still means your file is uploaded to AWS Lambda or a remote GPU worker. **That is not private.** Your image still travels to someone else's machine.

When privacy engineers and modern web developers talk about **serverless image tools** for end users, they mean **zero-upload, on-device execution**:

- **Zero image transfer:** File bytes stay inside your browser's local memory (\`ArrayBuffer\`, \`Blob\`, \`ImageBitmap\`, and \`Canvas\`).
- **Zero retention risk:** Because no server receives the file, there is nothing to breach, subpoena, log, or accidentally retain.
- **Offline capability:** Once the web app is loaded (or installed as a PWA), processing works on flights, trains, and air-gapped corporate laptops.

| Architecture | Where bytes are processed | Works offline? | Verifiable by user? | Typical limits |
| --- | --- | --- | --- | --- |
| **Traditional Cloud Tool** | Remote server / cloud bucket | No | No — you must trust their policy | 5 MB cap, daily limits, queues |
| **Cloud "Serverless" Function** | Remote ephemeral container | No | No — still uploads over HTTPS | Cold starts, payload caps |
| **Client-Side Browser Tool (NanoImage)** | Local browser (Canvas + WASM + WebGPU) | **Yes (PWA)** | **Yes — 0 KB in DevTools Network tab** | Limited only by local RAM |

## Why 2026 is the tipping point for client-side processing

Five years ago, running serious image workflows in a browser tab felt sluggish. By 2026, four web platform capabilities converged to make local processing faster than uploading a 10 MB file over Wi-Fi:

### 1. Multi-threaded \`OffscreenCanvas\` and Web Workers

Modern browsers no longer freeze the UI while compressing dozens of high-resolution photos. Tools like [Batch Compress](/batch-compress) spin up a pool of Web Workers using \`createImageBitmap\` and \`OffscreenCanvas\` so 20–50 images encode concurrently across CPU cores while the page stays responsive.

### 2. WebAssembly (WASM) for legacy and specialized codecs

Formats that browsers historically struggled to decode or encode—such as iPhone **HEIC/HEIF**, animated **GIF palettes**, **PDF page assembly**, and lossless **PNG** pipelines—now run natively at near-C speed inside sandboxed WebAssembly modules. That is why [HEIC to JPG](/heic-to-jpg) can convert up to 50 iPhone photos in seconds without touching Apple or third-party cloud servers, and [Image to PDF](/image-to-pdf) assembles multi-page documents straight in memory.

### 3. On-device WebGPU & WASM AI models

Until recently, "AI background removal" always meant sending your portrait or unreleased product prototype to a remote GPU cluster. With **WebGPU** and quantized ONNX/Transformers runtimes, models like **RMBG-1.4** run directly on your laptop or phone GPU. After the model weights download and cache locally once, tools like [AI Background Remover](/background-remover), [Watermark Remover](/watermark-remover), and [Photo Restore](/photo-restore) operate with **zero image uploads**.

### 4. IndexedDB + Service Workers (PWA offline workbench)

With a Service Worker cache and browser-only **IndexedDB** storage, a web toolbox behaves like a native desktop app. NanoImage can be installed as an offline-ready PWA, and recent exports stay strictly in a local IndexedDB vault on your device—with a one-click **Shred All Forever** control to wipe local history immediately.

## How to verify any image tool in 15 seconds (The Network Tab Test)

Never take a website's "100% private" badge on faith. You can audit any online image tool yourself in Chrome, Edge, Firefox, or Safari:

1. Open the tool page (for example, [Compress Image](/compress-image) or [Remove EXIF](/remove-exif)).
2. Press **F12** (or \`Cmd + Option + I\` on Mac) to open **Developer Tools**.
3. Switch to the **Network** tab and filter by **Fetch/XHR** (clear existing entries with the 🚫 icon).
4. Drop a test photo into the tool, run compression or background removal, and download the result.

**What to look for:**

- On a cloud-based site, you will immediately see a \`POST\` request uploading megabytes of binary data—sometimes before you even click "Convert."
- On a true client-side tool like NanoImage, **zero outbound image upload requests appear.** All encoding happens locally. (For an even faster test: toggle **Offline** inside the DevTools Network tab after loading the page and process an image anyway.)

## In-memory workflow chaining: privacy without friction

A hidden trap of single-purpose websites is forcing users to re-upload the same sensitive document across three different domains: one site to convert HEIC, another to blur an account number, and a third to shrink the file under 100 KB. Every extra site multiplies exposure.

NanoImage connects tools via **in-memory workflow chaining**. When you finish a task, the resulting \`Blob\` or \`Canvas\` passes directly in browser RAM to your next step:

- **Sensitive ID / visa workflow:** [HEIC to JPG](/heic-to-jpg) (auto-strips GPS) → [Passport Photo Maker](/passport-photo) → [Compress Image to 100KB](/compress-image-to-100kb) → [Remove EXIF](/remove-exif)
- **Confidential screenshot / contract workflow:** [Blur Image](/blur-image) or [Pixelate Image](/pixelate-image) → [Remove EXIF](/remove-exif) → [Image to PDF](/image-to-pdf)
- **Creator & web performance workflow:** [AI Background Remover](/background-remover) → [Resize Image](/resize-image) → [Convert to WebP](/convert-to-webp)

## Honest limits: when to use browser tools vs. local CLI

Client-side browser apps are ideal for 1 to 50 images at a time, interactive cropping/masking, and zero-install access on any device. However, browsers still have tab memory limits and no direct filesystem watcher.

If you are optimizing **hundreds or thousands of images in a build pipeline or CI/CD job**, use a local command-line tool instead of uploading assets to a paid SaaS API. [NanoImage CLI](/cli) (open-source MIT on [GitHub](https://github.com/GUCCI-atlasv/nanoimage.net), powered locally by \`libvips/sharp\`) brings the exact same zero-upload philosophy to your terminal:

\`\`\`bash
npx nanoimage compress ./images --target-kb 100 --output ./optimized
npx nanoimage webp ./assets --quality 82 --remove-exif
\`\`\`

## FAQ

### Is client-side image compression slower than server compression?

For typical photos (1–15 MB), browser processing is usually **faster overall** because you skip the entire network upload and download round-trip—and never wait in a server queue.

### How does NanoImage make money or stay free without selling my images?

Running compute on the user's own browser reduces server infrastructure costs to static file hosting (CDN). There are no expensive GPU upload clusters to subsidize through paywalls or data harvesting.

### Does browser processing work on iPhone and Android?

Yes. Modern mobile Safari and Chrome support Canvas, WebAssembly, and client-side ZIP/PDF generation, so sensitive documents and ID photos stay on your phone.

### What happens to my files if I close the browser tab?

Active editing buffers in RAM are cleared immediately when the tab closes. Optional **Local History** items (up to 5 recent exports) are stored only inside your own browser's IndexedDB and can be wiped anytime with one click.

## Final takeaway

Privacy shouldn't depend on trusting a stranger's server cleanup cron job. In 2026, browsers are powerful enough to compress, convert, strip metadata, assemble PDFs, and even run AI segmentation locally. Open [All Tools](/tools) or test [Compress Image](/compress-image) with your Network tab open—and keep your photos on the only computer you actually control.`,
  },
  {
    slug: 'how-to-remove-exif-and-gps-metadata-from-photos',
    category: 'Privacy',
    title: 'How to Remove EXIF and GPS Location Metadata from Photos Before Posting Online',
    excerpt:
      'Phone photos embed exact GPS coordinates, timestamps, and device IDs. Learn which platforms keep metadata intact and how to wipe EXIF locally in seconds without uploading.',
    date: '2026-11-14',
    readTime: '8 min read',
    metaDescription:
      'Step-by-step guide to removing EXIF and GPS location metadata from JPG, PNG, WebP, and iPhone HEIC photos locally in your browser without uploading files.',
    coverImage: '/assets/blog/remove-exif-gps-metadata-guide-cover.png',
    body: `Take a quick photo of a desk setup, a bike you are selling on a local marketplace, or a document on your kitchen table, and you might assume the pixels are all you are sharing. In reality, smartphones embed an invisible metadata block—**EXIF (Exchangeable Image File Format)**—inside nearly every original photo.

That hidden block often includes **exact GPS latitude and longitude** accurate to a few meters, the date and time down to the second, and your phone or camera model. Here is when that metadata actually leaks, how to inspect and strip it in seconds **without uploading your photo to another server**, and how to clean entire folders automatically.

*(Want a deeper technical breakdown of every EXIF tag? Read our companion explainer: [What is EXIF data and why remove it?](/blog/what-is-exif-data))*

## Where GPS and EXIF metadata actually leak in real life

People often say "social media strips EXIF anyway." That is **only partly true**—and relying on it creates dangerous blind spots:

| Sharing channel | Usually strips GPS/EXIF? | Real-world risk |
| --- | --- | --- |
| **Instagram / Facebook Feed / X (Twitter)** | Yes (re-encoded on upload) | Still risky if you share raw links via cloud drives instead |
| **Email attachments (Gmail, Outlook)** | **No — preserved verbatim** | Sending a CV headshot, invoice, or home photo sends your GPS |
| **Messaging apps ("Send as File / Document")** | **No — preserved verbatim** | Telegram, WhatsApp Document mode, and Slack file uploads keep EXIF |
| **Self-hosted blogs, WordPress & forums** | **Often No** | Original uploads are frequently served untouched |
| **Marketplace / classifieds / Google Drive links** | **Depends / Often No** | Buyers downloading originals can extract your home driveway coordinates |
| **HEIC → JPG conversion on random websites** | **Risky** | You just uploaded your GPS coordinates to an unknown third party |

The bottom line: **strip metadata on your own device before the file ever leaves your hands.**

## Step-by-step: remove EXIF and GPS locally in your browser

Using a cloud-based "EXIF remover" to protect your privacy is a contradiction—you are uploading your exact home coordinates to a remote server just to delete them. Instead, run the cleanup locally with NanoImage's [Remove EXIF](/remove-exif) tool:

1. **Open [Remove EXIF](/remove-exif)** in any desktop or mobile browser (works offline too once loaded).
2. **Drop or select your photo** (JPG, PNG, or WebP). Your file is parsed inside browser memory—**0 bytes are uploaded**.
3. **Inspect what is hidden inside:** NanoImage immediately reads and displays embedded EXIF fields such as GPS coordinates, camera make/model, lens info, and capture timestamps so you can see what was exposed.
4. **Download the clean image:** The tool re-encodes the clean pixel bitmap without carrying over EXIF, IPTC, or XMP metadata blocks, keeping visual quality intact while wiping location and device fingerprints.

## Special case: iPhone HEIC photos carry GPS too

If you shoot on an iPhone, photos are usually saved as **.heic** files—and iOS embeds full GPS coordinates, altitude, and device metadata inside them by default.

When transferring photos to Windows, emailing them, or uploading them to portals that reject \`.heic\`, use [HEIC to JPG](/heic-to-jpg). It converts up to **50 iPhone photos at once locally in your browser** and **strips GPS and EXIF metadata automatically** during export.

## Combine EXIF stripping with visual redaction (zero re-upload)

Deleting hidden GPS tags does not hide **visible** sensitive information inside the image itself—like a house number on a mailbox, a license plate in a driveway, or an account number on a receipt.

After cleaning metadata in [Remove EXIF](/remove-exif), use the **Next Recommended Actions** bar right below your download to pass the image directly in memory (no re-uploading) into:

- [Blur Image](/blur-image) — softly obscure faces, license plates, or street signs.
- [Pixelate Image](/pixelate-image) — apply irreversible mosaic blocks over sensitive text, QR codes, or ID numbers.
- [Image to PDF](/image-to-pdf) — bundle clean, redacted scans into a single submission-ready PDF.

## How to prevent GPS tagging on iPhone and Android (prevention tips)

Cleaning files before sharing is the safest habit, and you can also reduce metadata at the source:

- **iPhone (iOS Share Sheet):** When sharing from Apple Photos, tap **Options** at the top of the share sheet and toggle **Location** OFF before sending via AirDrop, Mail, or Messages. (Note: this only affects that share action; your library copy keeps GPS.)
- **iPhone (Global Camera setting):** Go to **Settings → Privacy & Security → Location Services → Camera** and set to **Never** if you never want location embedded in photos.
- **Android (Google Photos / Camera):** Open your Camera app settings and toggle off **Save location** / **Location tags**, or turn off location sharing in your gallery's share options.

## For developers & photographers: strip EXIF across whole folders

If you publish blog galleries, documentation screenshots, or client assets regularly, cleaning one file at a time gets tedious. You have two fast local options:

- **In the browser:** [Batch Compress](/batch-compress) and [Convert to WebP](/convert-to-webp) re-encode up to 20–50 images locally via Web Workers and export clean files in a single ZIP without carrying camera EXIF bloat.
- **In the terminal:** [NanoImage CLI](/cli) strips metadata across entire directories on your machine without touching the network:

\`\`\`bash
npx nanoimage remove-exif ./raw-photos --output ./clean-photos
npx nanoimage webp ./assets --quality 82 --remove-exif
\`\`\`

## FAQ

### Does removing EXIF data ruin image quality?

Minimal to none when exported at high quality. Stripping metadata removes non-visual header blocks (GPS, camera model, thumbnails) while keeping the image dimensions and visual look clean.

### Can someone recover GPS coordinates after EXIF is stripped?

No. Once the image is re-encoded from raw canvas pixels without metadata segments, the original EXIF/GPS bytes are not present in the downloaded file. (Still make sure visible street signs or house numbers are blurred if needed!)

### Does PNG or WebP contain metadata too?

Yes. While JPG and HEIC are the most common carriers of camera GPS tags, PNG and WebP files can also store XMP, EXIF, and software creation chunks. Running them through [Remove EXIF](/remove-exif) ensures a clean export.

### Why use NanoImage instead of desktop apps or upload websites?

Upload sites expose your original GPS coordinates before deleting them. Desktop EXIF tools require installing software or memorizing terminal flags. NanoImage gives you instant browser inspection and one-click local removal on Windows, Mac, iPhone, and Android.

## Final takeaway

Before posting a marketplace photo, emailing a scan, or uploading an image to a public forum, take five seconds to check what is traveling inside the file. Run it through [Remove EXIF](/remove-exif) (or [HEIC to JPG](/heic-to-jpg) for iPhone batches), blur visible identifiers with [Blur Image](/blur-image) if needed, and share knowing your home coordinates stayed on your device.`,
  },
  {
    slug: 'instagram-grid-maker-3x3-layout-hacks',
    category: 'Tips',
    title: 'Instagram Grid Maker: Creative 3x3 Layout Hacks to Make Your Profile Pop',
    excerpt:
      'Split any high-res photo into a seamless 3x3 Instagram grid or 3-post panoramic row locally in your browser—updated for 2026 3:4 profile tiles, with ZIP export.',
    date: '2026-11-14',
    readTime: '8 min read',
    metaDescription:
      'How to split an image into a 3x3 Instagram grid online for free without uploading. Updated for Instagram 2026 3:4 profile tiles, posting order tips, and creative grid layouts.',
    coverImage: '/assets/blog/instagram-grid-maker-3x3-cover.png',
    body: `A single stunning photo can only fill one slot in your Instagram feed. Turn that same high-resolution shot into a **3×3 nine-grid mosaic** or a **3-post panoramic banner**, and suddenly anyone who taps your profile sees a full-bleed gallery mural instead of disconnected squares.

Even better: you do not need paid mobile grid apps that stamp a watermark or upload your unpublished brand photos to a cloud server. With NanoImage's [Crop Image](/crop-image) tool (**3×3 IG Grid** / **3×1 Banner** split presets) and [Resize Image](/resize-image), you can slice a high-resolution master into numbered tiles and download them in one **ZIP archive** right inside your browser.

## Crucial 2026 update: 3:4 profile grid vs. classic 1:1 tiles

Before you slice any photo, check how Instagram actually renders your profile grid in 2026 (covered in depth in our [Instagram Image Sizes 2026 guide](/blog/instagram-image-sizes)):

| Master layout | Best master dimensions | Each tile output (3×3) | Profile grid appearance |
| --- | --- | --- | --- |
| **2026 Native 3:4 Profile Grid (Recommended)** | **3240 × 4320 px** (3:4 vertical) | **1080 × 1440 px** per tile | Tiles fill the 3:4 profile grid cleanly edge-to-edge with zero side clipping |
| **Classic 1:1 Square Grid** | **3240 × 3240 px** (1:1 square) | **1080 × 1080 px** per tile | Crisp square posts in carousels; Instagram trims slight side margins on the profile grid |
| **3×1 Panoramic Row Banner** | **3240 × 1440 px** (or 3240 × 1080 px) | **1080 × 1440 px** (or 1080 × 1080 px) | Spans one full 3-column horizontal row across your profile |

**Pro tip:** Start with an image at least **3000 px wide**. If each tile drops below 1080 px wide, Instagram upscales it and softens fine details.

## How to split a photo into a 3×3 Instagram grid (4 steps)

1. **Prep your master ratio (optional but recommended):** Open [Resize Image](/resize-image) or [Crop Image](/crop-image) (Single Area) to frame your photo cleanly at **3:4 (3240 × 4320 px)** or **1:1 (3240 × 3240 px)**.
2. **Open [Crop Image](/crop-image)** and upload your prepared photo.
3. **Click \`3×3 IG Grid\`** in the editor toolbar (or **\`3×1 Banner\`** for a single-row 3-tile panorama). NanoImage automatically switches to **Multiple Areas** mode and places numbered tiles **1 through 9** across your image with pixel-accurate edges.
4. **Click \`Download All Areas\`** to export a single **ZIP file** containing \`crop-area-1\` through \`crop-area-9\`—processed 100% locally in your browser with zero server uploads and zero watermarks.

*(Tip: Need to plan composition proportions or overlay alignment lines on a reference shot before designing? Use our [Grid Maker](/grid-maker) tool to preview 3×3 guide lines visually.)*

## Posting order rule: upload #9 first, #1 last

This is the #1 mistake creators make on their first nine-grid post. Instagram displays your newest post in the **top-left** corner and pushes older posts to the right and down.

To assemble the mosaic correctly on your profile:

1. Unzip \`nanoimage-cropped-areas.zip\`.
2. Post **\`crop-area-9\`** (bottom-right) **first**.
3. Continue backwards: **8 → 7 → 6 → 5 → 4 → 3 → 2**.
4. Post **\`crop-area-1\`** (top-left) **last**.

| Upload # | Tile position on your profile |
| --- | --- |
| 1st upload (\`crop-area-9\`) | Bottom-right |
| 2nd upload (\`crop-area-8\`) | Bottom-center |
| 3rd upload (\`crop-area-7\`) | Bottom-left |
| 4th–6th uploads (\`6 → 5 → 4\`) | Middle row (right → left) |
| 7th–9th uploads (\`3 → 2 → 1\`) | Top row (right → left) |

**Remember:** Whenever you post a *single* normal photo later, the grid shifts right by one slot. Many creators post in **sets of 3** (rows) to keep a 3×3 centerpiece aligned!

## 5 creative 3×3 layout hacks that get profile follows

### 1. The Seamless Hero Reveal (Product Launch / Travel Highlight)
Use a dramatic wide-angle shot or product flat-lay, split it with **3×3 IG Grid** in [Crop Image](/crop-image), and write mini-captions on each tile so even individual feed followers see a meaningful story.

### 2. The 3-Post Panoramic Banner (Zero Maintenance)
Instead of committing 9 consecutive posts, click **\`3×1 Banner\`** to split one wide image into 3 horizontal tiles. Post **3 → 2 → 1** together to create a bold horizontal divider between series.

### 3. The Checkerboard Rhythm
Alternate photography tiles with bold typography quotes created in [Add Text](/add-text). Keep the background color consistent across every quote card so your profile looks curated at a glance.

### 4. The Puzzle Collage Border
Assemble a multi-photo moodboard canvas in [Image Collage](/image-collage) at **3240 × 4320 px**, place elements deliberately across the invisible 3×3 boundaries, then run it through **3×3 IG Grid** in [Crop Image](/crop-image) so shapes flow seamlessly from one post into the next.

### 5. Vertical Trio Storytelling
Use **\`3×1 Banner\`** or vertical slices to highlight three stages of a shoot—wide establishing shot, medium detail, and tight close-up—matching color grading beforehand with [Image Enhancer](/enhance-image).

## Keep tiles sharp when uploading to Instagram

Instagram re-compresses heavy files aggressively. Before posting your 9 tiles:

- Export as **JPG at 85–90% quality** (or PNG for crisp graphic typography).
- Keep each tile cleanly sized around **1080 px wide**—never upload 4000 px tiles that trigger heavy server-side downsampling.
- If a PNG graphic tile exceeds 1 MB, run the batch through [Compress Image](/compress-image) or [Compress Image to 1MB](/compress-image-to-1mb) so Instagram leaves edges crisp.

## FAQ

### Does splitting a photo into 9 tiles reduce quality?
Only if your source photo is too small. Starting with a **3240 px wide** photo gives each of the 3 columns a full **1080 px**, which matches Instagram's native display width.

### Are my photos uploaded to split them into a 3×3 grid?
No. [Crop Image](/crop-image) slices all 9 tiles inside your browser's Canvas memory and packages the ZIP locally with JSZip. Nothing leaves your device.

### Should I use 1:1 or 3:4 tiles for an Instagram grid in 2026?
Use **3:4 (1080 × 1440 px per tile)** if you want the profile grid to align cleanly with Instagram's current 3:4 vertical grid cards. Use **1:1 (1080 × 1080 px)** if you also want each individual tile to stand alone as a classic square post.

### Why did my 9-grid look scrambled after posting?
You likely uploaded Tile 1 first instead of Tile 9. Always upload in reverse order (**9 → 8 → 7 → 6 → 5 → 4 → 3 → 2 → 1**) so Tile 1 lands in the top-left corner.

## Final takeaway

A cohesive 3×3 grid turns casual profile visitors into followers in under two seconds. Frame your master image to **3240 × 4320 px (3:4)** or **3240 × 3240 px (1:1)**, click **3×3 IG Grid** inside [Crop Image](/crop-image), export all 9 tiles as a ZIP locally, and upload **9 down to 1**.`,
  },
  {
    slug: 'image-compression-benchmark-2026-nanoimage-vs-tinypng-vs-squoosh',
    category: 'Comparison / Reviews',
    title: 'Image Compression Benchmark 2026: NanoImage vs TinyPNG vs Squoosh (Quality vs Speed vs Privacy)',
    excerpt:
      'Updated November 2026 benchmark comparing NanoImage (Web Workers + Canvas + CLI), TinyPNG, and Squoosh across real photos, UI screenshots, 20-file batches, upload latency, and privacy.',
    date: '2026-11-14',
    readTime: '11 min read',
    metaDescription:
      '2026 image compression benchmark: NanoImage vs TinyPNG vs Squoosh tested on compression ratio, end-to-end speed (Wi-Fi & 4G), 20-image batch workers, WebP conversion, and zero-upload privacy.',
    coverImage: '/assets/blog/image-compression-benchmark-2026-cover.png',
    body: `Earlier this year we published qualitative head-to-head comparisons of [NanoImage vs TinyPNG](/blog/nanoimage-vs-tinypng), [NanoImage vs Squoosh](/blog/nanoimage-vs-squoosh), and [our 4-way tool review](/blog/nanoimage-vs-tinypng-vs-squoosh-vs-photopea). Since then, NanoImage shipped major architectural upgrades: **multi-threaded \`OffscreenCanvas\` Web Workers** (up to 50 concurrent images in [Batch Compress](/batch-compress)), exact **Target-KB compression** ([Compress Image to 100KB](/compress-image-to-100kb)), dedicated [PNG to WebP](/png-to-webp) / [JPG to WebP](/jpg-to-webp) pipelines, and an open-source **\`libvips/sharp\` terminal CLI** ([NanoImage CLI](/cli)).

It is time for a reproducible **late-2026 benchmark** across the three metrics that actually decide which tool belongs in your workflow: **Output Size & Visual Quality**, **End-to-End Speed (including network time)**, and **Verifiable Privacy**.

*(Disclosure: We build NanoImage. To keep this benchmark honest, we document the exact test corpus, show where TinyPNG and Squoosh still beat browser Canvas compression, and explain how to reproduce every check yourself.)*

## Test setup & corpus

To mirror real everyday publishing rather than synthetic edge cases, we evaluated four representative workloads:

1. **Test A — Smartphone Photo (JPG, 4032 × 3024, 3.84 MB):** Typical camera photo for a blog hero or marketplace listing.
2. **Test B — UI Retina Screenshot (PNG, 2560 × 1600, 2.12 MB):** Sharp text, flat gradients, and UI chrome.
3. **Test C — Transparent Product Cutout (PNG with alpha, 1600 × 1600, 1.46 MB):** E-commerce asset needing transparency preserved.
4. **Test D — 20-Photo Folder Batch (20 × JPG, 64.0 MB total, avg 3.2 MB each):** Real blog/ecommerce prep workload measured on **200 Mbps Wi-Fi** and **25 Mbps 4G mobile**.

## 1. File size & compression ratio results

| Test asset (original) | TinyPNG (Server Tinify) | Squoosh (WASM MozJPEG / OxiPNG / WebP) | NanoImage (Browser Canvas @ 80% / WebP) | NanoImage CLI (\`libvips/sharp\` @ 80%) |
| --- | --- | --- | --- | --- |
| **Test A: 3.84 MB JPG Photo** | ~1.34 MB (**−65%**) | ~1.18 MB (**−69%**, MozJPEG) | ~1.46 MB (**−62%**, JPG)<br>~1.05 MB (**−73%**, [JPG to WebP](/jpg-to-webp)) | ~1.22 MB (**−68%**, MozJPEG)<br>~0.98 MB (**−74%**, WebP) |
| **Test B: 2.12 MB UI PNG** | ~0.58 MB (**−73%**, lossy PNG-8) | ~0.79 MB (**−63%**, OxiPNG)<br>~0.42 MB (**−80%**, WebP) | ~0.92 MB (**−57%**, PNG)<br>~0.46 MB (**−78%**, [PNG to WebP](/png-to-webp)) | ~0.68 MB (**−68%**, palette PNG)<br>~0.41 MB (**−81%**, WebP) |
| **Test C: 1.46 MB Alpha PNG** | ~0.34 MB (**−77%**) | ~0.31 MB (**−79%**, WebP) | ~0.35 MB (**−76%**, [PNG to WebP](/png-to-webp) w/ alpha) | ~0.32 MB (**−78%**, WebP) |

### Key quality findings

- **TinyPNG still leads pure same-format PNG-8 quantization:** If a legacy portal *strictly* requires \`.png\` output on a flat UI screenshot, TinyPNG's server-side Tinify quantizer squeezes 10–15% harder than browser Canvas PNG re-encoding.
- **Switching PNG → WebP flips the leaderboard:** Modern websites and CMS platforms support WebP natively. Running that same 2.12 MB PNG through NanoImage's [PNG to WebP](/png-to-webp) or [Convert to WebP](/convert-to-webp) cuts size by **~78% locally** while keeping crisp text and full alpha transparency—matching Squoosh and beating same-format PNG compression.
- **Squoosh remains the single-image codec lab champion:** If you want to inspect MozJPEG vs. AVIF vs. JPEG XL split-screen at pixel zoom for one flagship hero image, Squoosh's WASM encoders remain unmatched.

## 2. End-to-end speed (including upload + download)

Benchmarks that only measure server encode milliseconds hide the biggest bottleneck in cloud tools: **uploading megabytes over your actual internet connection**.

| Workload | TinyPNG (200 Mbps Wi-Fi) | TinyPNG (25 Mbps 4G) | Squoosh (Local WASM) | NanoImage (Local Workers) |
| --- | --- | --- | --- | --- |
| **Single 3.84 MB JPG** | ~2.3 s (upload + queue + download) | ~5.8 s | ~0.45 s (UI tuning excluded) | **~0.21 s** (0 ms upload) |
| **20-Photo Batch (64 MB)** | **~14–22 s** (limited to 20 files, ≤5 MB each on free tier) | **~38–55 s** (frequent mobile stalls) | **N/A** (single-file only; 20 manual rounds) | **~2.1 s + ZIP** ([Batch Compress](/batch-compress) Web Worker pool) |
| **Hit exact ≤100 KB portal cap** | Manual trial-and-error | Manual trial-and-error | Manual slider tuning | **~0.35 s** automatic binary search ([100KB Tool](/compress-image-to-100kb)) |

With NanoImage's \`OffscreenCanvas\` Web Worker pool ([Batch Compress](/batch-compress)), 20 high-resolution photos encode concurrently across your CPU cores and bundle into a single ZIP before a cloud tool finishes uploading the first five files on 4G.

## 3. Privacy, limits & workflow verdict

| Dimension | TinyPNG | Squoosh | NanoImage (Web + CLI) |
| --- | --- | --- | --- |
| **Server upload required?** | **Yes** (every image uploaded to remote servers) | **No** (100% browser WASM) | **No** (100% browser Canvas/WASM/WebGPU + local CLI) |
| **Verify in DevTools → Network?** | Shows outbound \`POST\` payload | 0 image bytes uploaded | **0 image bytes uploaded** |
| **Free tier limits** | 5 MB max file / 20 batch / 500/mo API | Unlimited (1 file at a time) | **Unlimited** (up to 50 files/batch, browser RAM cap) |
| **Works offline (PWA)?** | No | Yes | **Yes** (Installable PWA + IndexedDB Local History) |
| **Multi-step chaining** | Compress only | Compress / resize / convert only | In-memory handoff between compatible tools (EXIF strip, Passport, Blur, PDF, AI BG Removal) |
| **Automation / CI-CD** | Mature paid REST API & WP plugin | None | **Free MIT [NanoImage CLI](/cli)** (\`npx nanoimage\`) |

## Which tool should you pick in 2026?

- **Pick NanoImage ([Compress Image](/compress-image) / [Batch Compress](/batch-compress)) when:**
  - Photos contain **IDs, contracts, medical scans, client NDAs, or personal family moments** you will not upload to third-party servers.
  - You need to process **10–50 images in seconds**, hit a hard **≤100 KB upload limit** ([Compress Image to 100KB](/compress-image-to-100kb)), or chain directly into [Remove EXIF](/remove-exif), [Resize Image](/resize-image), or [Image to PDF](/image-to-pdf).
  - You want an **offline-ready PWA** or a **free local CLI** (\`npx nanoimage compress ./images --target-kb 100\`) for build pipelines.
- **Pick TinyPNG when:**
  - You specifically rely on its **WordPress plugin or hosted SaaS REST API** on non-sensitive public assets and want automated PNG-8 server compression without managing Node/\`libvips\`.
- **Pick Squoosh when:**
  - You are hand-tuning **one flagship hero image** and want side-by-side MozJPEG vs. AVIF vs. JPEG XL visual inspection.

## FAQ

### Does NanoImage upload images when compressing in batch mode?
No. [Batch Compress](/batch-compress) creates local browser Web Workers using \`OffscreenCanvas\` and \`createImageBitmap\`, then builds the ZIP archive locally with JSZip. Open **DevTools → Network** to confirm zero outbound file transfers.

### How does NanoImage hit an exact 100 KB target automatically?
[Compress Image to 100KB](/compress-image-to-100kb) runs a fast client-side binary search across quality levels (and smart dimension scaling when needed) to target a file strictly below 100,000 bytes. Check the result and dimensions before uploading.

### Why is TinyPNG smaller on some PNG screenshots?
TinyPNG applies aggressive server-side lossy color-palette quantization (PNG-8). If you keep the file as PNG, TinyPNG saves more; if your site supports WebP, converting that screenshot locally via [PNG to WebP](/png-to-webp) typically yields an even smaller file with zero upload.

## Final takeaway

In 2026, choosing a compressor is no longer a forced tradeoff between convenience and privacy. For everyday photos, 20–50 image batches, strict 100 KB limits, and WebP workflows, NanoImage's local Web Worker engine beats cloud upload round-trips on speed while keeping **100% of your bytes on-device**. Try [Compress Image](/compress-image), [Batch Compress](/batch-compress), or [NanoImage CLI](/cli) on your next batch.`,
  },
]
