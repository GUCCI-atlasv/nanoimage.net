import type { MarketGuides } from './types'

export const en = {
  'black-and-white-image': {
    title: 'Convert Images to Black and White or Grayscale',
    h1: 'Black and White Image Converter',
    description: 'Turn a photo into grayscale or clean up a scan with a black and white threshold. Sample ink and paper, check fine print and save a PNG in your browser.',
    heading: 'Keep the cents legible on a faded receipt',
    scenario: 'A thermal receipt can look crisp until the decimal point in $12.50 disappears. Use the weakest mark you need to keep and the darkest patch of blank paper to set a starting threshold.',
    steps: [
      'Choose Binary. Tap a faint part of a digit, then tap blank paper near a fold where the paper looks darker.',
      'Suppose the ink reads 132 and the paper reads 184. Values below the threshold turn black, so 133 through 184 separate those two samples. Try 158 first.',
      'Check the subtotal, tax and total. Raise the threshold if the decimal point fades. Lower it if the fold turns into a dark stripe.',
    ],
    check: 'Open the PNG at full size and read each amount against the original. If a fold still obscures the price, try grayscale or photograph the receipt flat in even light.',
    faq: {
      q: 'Can I use the same threshold for a whole expense report?',
      a: 'Check each receipt separately. A pale gray on one receipt may be the ink, while the same shade on another may be a shadow. Sample again when the paper or lighting changes.',
    },
  },
  'change-background': {
    title: 'Change Photo Background Color or Add an Image',
    h1: 'Change a Photo Background',
    description: 'Switch to a white, transparent or custom photo background. Inspect cutout edges on light and dark colors before saving your product photo or portrait as a PNG.',
    heading: 'Put a white ceramic mug on a white shop background',
    scenario: 'A white mug can lose its rim against white, and a small patch of the kitchen wall can stay inside the handle. A temporary dark backdrop makes both problems easy to see.',
    steps: [
      'Choose the photo and let the cutout finish. Switch the background to black and inspect the lip, base and opening inside the handle.',
      'If the tolerance control appears, try 7% as a starting point. Lower it if the rim disappears. Click inside the handle to select a trapped patch of wall.',
      'Switch to white (#FFFFFF). Compare the silhouette with the original, then save a PNG. For a second version that can sit on any page color, choose Transparent before saving.',
    ],
    check: 'View the white version at storefront thumbnail size. If the rim vanishes at that scale, try a light gray backdrop or retake the photo with stronger side lighting.',
    faq: {
      q: 'Why does a new backdrop look stretched behind my product?',
      a: 'Fill stretches the backdrop to the frame. Use Cover to fill the frame while keeping its proportions, or Contain to keep the whole backdrop visible with space at the edges.',
    },
  },
  'enhance-image': {
    title: 'Photo Enhancer for Brightness, Contrast and Color',
    h1: 'Online Photo Enhancer',
    description: 'Brighten a dark photo, adjust contrast and fine-tune color with a before-and-after view. Compare details in faces and bright areas before you download.',
    heading: 'Brighten a backlit team photo for a school newsletter',
    scenario: 'The faces in the back row are dark, but the white lettering on the jerseys is already bright. Pick one face in shade and one pale number as reference points before adjusting the whole photo.',
    steps: [
      'Look at Auto Enhance first. If the jersey lettering blends into the fabric, choose the None preset and open Adjust.',
      'Start with Brightness at +6 and Contrast at −4. Compare the shaded face with the original. Increase brightness in small steps while watching the pale number.',
      'Check the school colors against the original. If a red jersey looks fluorescent, reduce Saturation slightly and compare again before saving.',
    ],
    check: 'View the download at the width it will appear in the newsletter. You should be able to recognize people in the back row and read the lettering on the front row.',
    faq: {
      q: 'Will making a dark photo brighter fix faces blurred by motion?',
      a: 'Brightness can reveal detail that was hard to see in shade. A doubled outline around the eyes usually comes from movement. Check adjacent shots for a sharper frame before editing.',
    },
  },
  'upscale-image': {
    title: 'Image Upscaler for 2×, 3× and 4× Enlargement',
    h1: 'Image Upscaler',
    description: 'Enlarge a photo or illustration by 2×, 3× or 4×. Compare smooth and sharp resampling, adjust edge detail and check pixel dimensions before printing.',
    heading: 'Size a family photo for a 6 × 4 inch print',
    scenario: 'A 900 × 600 pixel photo has the same shape as a landscape 6 × 4 inch print. If your print shop requests 300 pixels per inch, the target is 1800 × 1200 pixels.',
    steps: [
      'Start with the original photo and select 2×. Check for a width of 1800 and a height of 1200.',
      'Choose Smooth for faces. Zoom in on a hairline and adjust sharpening until you see distinct strands without a bright outline.',
      'Save a copy and check its pixel dimensions. Choose the landscape orientation when ordering the print.',
    ],
    check: 'Inspect an eye and a patch of sky at full size. Grain in the sky is a useful cue to dial back sharpening.',
    faq: {
      q: 'Does a 2× enlargement give me twice as much original detail?',
      a: 'It doubles both dimensions and creates four times as many pixels. The extra pixels are estimated from nearby ones, so a face that was out of focus can still look soft in print.',
    },
  },
  'object-remover': {
    title: 'Remove Unwanted Objects from Photos Online',
    h1: 'Photo Object Remover',
    description: 'Brush over small distractions in a photo and fill them from nearby pixels. Learn to protect straight lines and spot leftover shadows before downloading.',
    heading: 'Remove a stray power cord from a room photo',
    scenario: 'A cord draped across a wall and a baseboard passes through two very different textures. A single wide stroke can pull wall paint into the trim.',
    steps: [
      'Trace the section on the wall with a brush just wider than the cord. Stop where it meets the trim.',
      'Use the eraser to clear any selection that touches the top edge of the baseboard. Run the removal and inspect that edge.',
      'Make a separate, narrow pass on the trim. Include the cord’s shadow where it falls on the same surface.',
    ],
    check: 'Follow the top of the baseboard from left to right. If the line dips or breaks, retry with a narrower selection.',
    faq: {
      q: 'Why did a faint copy of the cord appear next to the repair?',
      a: 'A strip of cord or shadow left along the selection boundary can supply color to the fill. Include that strip in the selection while keeping the nearest clean edge outside it.',
    },
  },
  'change-color': {
    title: 'Change a Color in a Photo or Selected Area',
    h1: 'Image Color Changer',
    description: 'Sample a color from your photo, recolor a connected area or paint a selection. Keep highlights and shading while you compare paint or fabric colors.',
    heading: 'Preview a new front door color without changing the shutters',
    scenario: 'The door and shutters are painted the same shade. A connected selection lets you try a navy door while leaving the shutters alone.',
    steps: [
      'Click a midtone on the door away from its handle, shadows and window glare.',
      'Choose Connected Area, keep Preserve Lighting on and select the new color. Increase tolerance gradually until the recessed panels change.',
      'If the trim changes too, lower tolerance. Use Brush Mode to include isolated panels that the selection missed.',
    ],
    check: 'Compare the door, shutters and brass hardware with the original. The door should still show the shadow under its top rail.',
    faq: {
      q: 'Can I use this preview to order a matching can of paint?',
      a: 'Use it to narrow down a shortlist. Daylight, the original surface and your screen can all shift the apparent color. Try a physical sample on the door before ordering.',
    },
  },
  'grid-maker': {
    title: 'Drawing Grid Maker and Printable Grid Paper',
    h1: 'Grid Maker for Drawing',
    description: 'Add a drawing grid to a reference photo or create blank grid paper. Choose spacing, label cells and print a PDF on Letter, A4 or 8 × 10 inch paper.',
    heading: 'Transfer a pet portrait onto a 12 × 12 inch panel',
    scenario: 'With a square reference photo and a 6 × 6 grid, each cell maps to a 2 inch square on the panel. This gives you a way to check the distance between the eyes before shading.',
    steps: [
      'Choose a square photo and the 6 × 6 preset. Turn on cell labels so each eye has a reference point.',
      'Draw light marks every 2 inches along all four sides of the panel. Join opposite marks with a ruler.',
      'Mark the pupils, nose and tips of the ears in the corresponding cells. Connect those landmarks before adding fur.',
    ],
    check: 'Count the grid lines crossed by the muzzle on the photo and on the panel. A mismatch usually means a landmark slipped into the next cell.',
    faq: {
      q: 'Must the printed reference be the same size as the panel?',
      a: 'A smaller print works. Keep the same number of rows and columns and the same frame shape. A 6 inch square print can guide a 12 inch square drawing.',
    },
  },
  'resize-image': {
    title: 'Resize Images by Pixels or Percentage Online',
    h1: 'Image Resizer',
    description: 'Resize a JPG, PNG or WebP by width, height or percentage. Keep proportions locked, check the resulting dimensions and choose a format for your layout.',
    heading: 'Make a crisp logo for a 300 pixel newsletter column',
    scenario: 'For a logo that displays at 300 pixels wide, a 600 pixel file gives a designer a 2× source. A transparent 1200 × 400 PNG can be reduced in one step.',
    steps: [
      'Open the original PNG and keep the aspect ratio locked.',
      'Enter 600 for the width or choose 50%. The resulting image should be 600 × 200 pixels.',
      'Save as PNG to keep the transparent background. Set the displayed width to 300 pixels in the newsletter editor.',
    ],
    check: 'Send yourself a test email and check the logo on light and dark backgrounds. Look for a white rectangle or letters that appear too narrow.',
    faq: {
      q: 'Why does my logo still look small when the file is 600 pixels wide?',
      a: 'Transparent margins count toward the width. Crop excessive empty space from the original, then resize the trimmed logo to 600 pixels.',
    },
  },
  'add-text': {
    title: 'Add Text to Photos with Outlines and Shadows',
    h1: 'Add Text to an Image',
    description: 'Add a caption, title or date to a photo. Move text boxes, adjust type size and use an outline or shadow to keep words readable on a busy background.',
    heading: 'Design a yard sale flyer that works as a phone thumbnail',
    scenario: 'A photo of a garage full of books and furniture leaves little room for type. Give the event name and opening time different sizes so a neighbor can read them at a glance.',
    steps: [
      'On a 1200 pixel wide photo, place “Yard Sale” over a plain section of wall. Try a bold font at 110 pixels.',
      'Add a second text box with “Saturday · 8 AM” at about 70 pixels. Align its left edge with the title.',
      'Use a dark outline where light letters cross a bright surface. Move the text if the outline starts to fill the gaps in the letters.',
    ],
    check: 'View the saved flyer at about one quarter of its original width. Can you still tell 8 AM from 6 AM?',
    faq: {
      q: 'How do I change the event date after saving the image?',
      a: 'The downloaded picture has the text baked into its pixels. Keep an untouched copy of the photo and edit the text box before closing the current session.',
    },
  },
  'gif-maker': {
    title: 'Make an Animated GIF from Multiple Images',
    h1: 'GIF Maker from Images',
    description: 'Combine images into a GIF, reorder frames and set the timing, canvas and loop. Preview the sequence and download the animation from your browser.',
    heading: 'Show a folding chair opening in a three-second loop',
    scenario: 'A short sequence can show how a hinge moves better than a single product photo. Six evenly spaced views at 0.5 seconds each give you three seconds per cycle.',
    steps: [
      'Take six landscape shots from a fixed position, with the chair moving from folded to open. Keep the feet in frame.',
      'Arrange the images in order, choose a 640 × 480 canvas and select Contain to show the whole chair.',
      'Set the frame duration to 0.5 seconds and choose Forever. Preview at 1×, then create and download the GIF.',
    ],
    check: 'Watch the loop in a browser. The front feet should stay anchored as the chair opens, and no part of the backrest should disappear.',
    faq: {
      q: 'Why do white bars appear on two frames of my GIF?',
      a: 'Contain centers each image on a white canvas. Crop all source images to the same 4∶3 shape as the canvas, or try Cover if trimming the outer edges is acceptable.',
    },
  },
} satisfies MarketGuides
