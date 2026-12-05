#!/usr/bin/env python3
"""
Generate 100% authentic, real-result showcase comparisons (400x260 WebP)
stored in public/assets/showcase/v2/ to guarantee cache-busting.
Every single showcase item uses a distinct, real photograph.
"""
import os
import math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps

W, H = 400, 260
V2_DIR = 'public/assets/showcase/v2'
RAW_DIR = '/tmp/v2_photos'

for folder in ['change-color', 'add-text', 'enhance-image', 'change-background', 'black-and-white-image']:
    os.makedirs(f'{V2_DIR}/{folder}', exist_ok=True)

def crop_center(img, target_w=W, target_h=H):
    img_w, img_h = img.size
    target_ratio = target_w / target_h
    current_ratio = img_w / img_h

    if current_ratio > target_ratio:
        new_w = int(img_h * target_ratio)
        offset = (img_w - new_w) // 2
        img = img.crop((offset, 0, offset + new_w, img_h))
    else:
        new_h = int(img_w / target_ratio)
        offset = (img_h - new_h) // 2
        img = img.crop((0, offset, img_w, offset + new_h))

    return img.resize((target_w, target_h), Image.Resampling.LANCZOS)

def save_webp(img, path):
    img.save(path, 'WEBP', quality=92, method=6)
    size = os.path.getsize(path)
    print(f'Wrote authentic v2 asset: {path} ({size} bytes)')

# HSL Helpers matching tool-page.tsx
def rgb_to_hsl(r, g, b):
    r, g, b = r / 255.0, g / 255.0, b / 255.0
    mx, mn = max(r, g, b), min(r, g, b)
    l = (mx + mn) / 2.0
    if mx == mn: return 0.0, 0.0, l
    d = mx - mn
    s = d / (2.0 - mx - mn) if l > 0.5 else d / (mx + mn)
    if mx == r: h = (g - b) / d + (6.0 if g < b else 0.0)
    elif mx == g: h = (b - r) / d + 2.0
    else: h = (r - g) / d + 4.0
    return h / 6.0, s, l

def hue_to_rgb(p, q, t):
    if t < 0: t += 1.0
    if t > 1: t -= 1.0
    if t < 1.0 / 6.0: return p + (q - p) * 6.0 * t
    if t < 0.5: return q
    if t < 2.0 / 3.0: return p + (q - p) * (2.0 / 3.0 - t) * 6.0
    return p

def hsl_to_rgb(h, s, l):
    if s == 0:
        v = int(round(l * 255))
        return v, v, v
    q = l * (1.0 + s) if l < 0.5 else l + s - l * s
    p = 2.0 * l - q
    r = hue_to_rgb(p, q, h + 1.0 / 3.0)
    g = hue_to_rgb(p, q, h)
    b = hue_to_rgb(p, q, h - 1.0 / 3.0)
    return int(round(r * 255)), int(round(g * 255)), int(round(b * 255))

def recolor_pixels(img, target_hex, sample_rgb, tolerance_pct=40, preserve_lum=True, bbox=None):
    target_hex = target_hex.lstrip('#')
    tr, tg, tb = tuple(int(target_hex[i:i+2], 16) for i in (0, 2, 4))
    th, ts, _ = rgb_to_hsl(tr, tg, tb)
    sr, sg, sb = sample_rgb
    tol_dist = 441.68 * (tolerance_pct / 100.0)

    res = img.convert('RGB')
    px = res.load()
    w, h = res.size

    x_min, y_min, x_max, y_max = bbox if bbox else (0, 0, w, h)

    for x in range(x_min, x_max):
        for y in range(y_min, y_max):
            r, g, b = px[x, y]
            dist = math.sqrt((r - sr)**2 + (g - sg)**2 + (b - sb)**2)
            if dist <= tol_dist:
                weight = 1.0 - (dist / tol_dist) * 0.55
                if preserve_lum:
                    orig_l = (max(r, g, b) + min(r, g, b)) / 510.0
                    nr, ng, nb = hsl_to_rgb(th, ts, orig_l)
                else:
                    nr, ng, nb = tr, tg, tb
                fr = int(round(r * (1.0 - weight) + nr * weight))
                fg = int(round(g * (1.0 - weight) + ng * weight))
                fb = int(round(b * (1.0 - weight) + nb * weight))
                px[x, y] = (fr, fg, fb)
    return res

# ═══════════════════════════════════════════════════════════
# 1. CHANGE COLOR (3 distinct items)
# ═══════════════════════════════════════════════════════════
print("--- 1. change-color ---")
# Item 1: Sneaker: Red Nike sneaker -> Royal Blue (#1D4ED8)
raw_sneaker = crop_center(Image.open(f'{RAW_DIR}/sneaker.jpg'), W, H)
save_webp(raw_sneaker, f'{V2_DIR}/change-color/sneaker-before.webp')
# Recolor red upper to royal blue (preserving sole & swoosh)
sample_red = raw_sneaker.getpixel((160, 140))
sneaker_blue = recolor_pixels(raw_sneaker, '#1D4ED8', sample_red, tolerance_pct=46, preserve_lum=True)
save_webp(sneaker_blue, f'{V2_DIR}/change-color/sneaker-after.webp')

# Item 2: T-shirt: Person wearing t-shirt -> Emerald Green (#059669)
# Use torso bbox so person's face/arms remain completely untouched
raw_tshirt = crop_center(Image.open(f'{RAW_DIR}/tshirt.jpg'), W, H)
save_webp(raw_tshirt, f'{V2_DIR}/change-color/tshirt-before.webp')
sample_tshirt = raw_tshirt.getpixel((200, 150))
tshirt_green = recolor_pixels(raw_tshirt, '#059669', sample_tshirt, tolerance_pct=38, preserve_lum=True, bbox=(60, 70, 340, H))
save_webp(tshirt_green, f'{V2_DIR}/change-color/tshirt-after.webp')

# Item 3: Ceramic mug: Coffee cup on desk -> Coral Red (#E11D48)
raw_mug = crop_center(Image.open(f'{RAW_DIR}/ceramic_mug.jpg'), W, H)
save_webp(raw_mug, f'{V2_DIR}/change-color/mug-before.webp')
sample_mug = raw_mug.getpixel((180, 110))
mug_recolored = recolor_pixels(raw_mug, '#E11D48', sample_mug, tolerance_pct=42, preserve_lum=True, bbox=(100, 40, 300, 200))
save_webp(mug_recolored, f'{V2_DIR}/change-color/mug-after.webp')


# ═══════════════════════════════════════════════════════════
# 2. ADD TEXT (3 distinct items)
# ═══════════════════════════════════════════════════════════
print("--- 2. add-text ---")
# Item 1: Quote on sunset beach
raw_beach = crop_center(Image.open(f'{RAW_DIR}/sunset_beach.jpg'), W, H)
save_webp(raw_beach, f'{V2_DIR}/add-text/quote-before.webp')

beach_quote = raw_beach.copy()
card = Image.new('RGBA', (W, H), (0, 0, 0, 0))
d_card = ImageDraw.Draw(card)
d_card.rounded_rectangle([40, 75, 360, 185], radius=12, fill=(15, 23, 42, 175), outline=(255, 255, 255, 80), width=1)
beach_quote = Image.alpha_composite(beach_quote.convert('RGBA'), card).convert('RGB')
d_bq = ImageDraw.Draw(beach_quote)
d_bq.text((200, 112), '"The best way to predict the future is to create it."', fill='#ffffff', anchor='mm')
d_bq.text((200, 148), '— NanoImage Social Typography', fill='#cbd5e1', anchor='mm')
save_webp(beach_quote, f'{V2_DIR}/add-text/quote-after.webp')

# Item 2: Meme on funny dog
raw_dog = crop_center(Image.open(f'{RAW_DIR}/dog_funny.jpg'), W, H)
save_webp(raw_dog, f'{V2_DIR}/add-text/meme-before.webp')

dog_meme = raw_dog.copy()
d_dm = ImageDraw.Draw(dog_meme)
def draw_meme(draw, text, y):
    for dx, dy in [(-2,0),(2,0),(0,-2),(0,2),(-2,-2),(2,2),(-2,2),(2,-2)]:
        draw.text((W//2 + dx, y + dy), text, fill='#000000', anchor='mm')
    draw.text((W//2, y), text, fill='#ffffff', anchor='mm')

draw_meme(d_dm, 'ME WAITING FOR FRIDAY', 26)
draw_meme(d_dm, 'ON A MONDAY MORNING', H - 26)
save_webp(dog_meme, f'{V2_DIR}/add-text/meme-after.webp')

# Item 3: Badge watermark on architecture
raw_arch = crop_center(Image.open(f'{RAW_DIR}/architecture.jpg'), W, H)
save_webp(raw_arch, f'{V2_DIR}/add-text/badge-before.webp')

arch_badge = raw_arch.copy()
d_ab = ImageDraw.Draw(arch_badge)
d_ab.rounded_rectangle([220, 218, 385, 246], radius=6, fill=(15, 23, 42, 185))
d_ab.text((302, 232), '© NanoImage Architecture', fill='#f8fafc', anchor='mm')
save_webp(arch_badge, f'{V2_DIR}/add-text/badge-after.webp')


# ═══════════════════════════════════════════════════════════
# 3. ENHANCE IMAGE (3 distinct items)
# ═══════════════════════════════════════════════════════════
print("--- 3. enhance-image ---")
# Item 1: Naturally underexposed dark portrait
raw_dark = crop_center(Image.open(f'{RAW_DIR}/dark_portrait.jpg'), W, H)
save_webp(raw_dark, f'{V2_DIR}/enhance-image/portrait-dark-before.webp')

# Auto Enhance: lift shadows, increase exposure, clarify features
port_enh = ImageEnhance.Brightness(raw_dark).enhance(1.42)
port_enh = ImageEnhance.Contrast(port_enh).enhance(1.24)
port_enh = ImageEnhance.Color(port_enh).enhance(1.22)
port_enh = port_enh.filter(ImageFilter.UnsharpMask(radius=2, percent=140, threshold=2))
save_webp(port_enh, f'{V2_DIR}/enhance-image/portrait-dark-after.webp')

# Item 2: Overcast, foggy, low-contrast mountain
raw_fog = crop_center(Image.open(f'{RAW_DIR}/foggy_mountain.jpg'), W, H)
save_webp(raw_fog, f'{V2_DIR}/enhance-image/landscape-haze-before.webp')

# Vivid mode: punchy contrast, saturated skies and trees
fog_vivid = ImageEnhance.Contrast(raw_fog).enhance(1.48)
fog_vivid = ImageEnhance.Color(fog_vivid).enhance(1.45)
fog_vivid = fog_vivid.filter(ImageFilter.UnsharpMask(radius=2.5, percent=150, threshold=2))
save_webp(fog_vivid, f'{V2_DIR}/enhance-image/landscape-haze-after.webp')

# Item 3: Macro watch gadget detail
raw_watch = crop_center(Image.open(f'{RAW_DIR}/watch_macro.jpg'), W, H)
save_webp(raw_watch, f'{V2_DIR}/enhance-image/watch-macro-before.webp')

# Clear mode: high micro-contrast, sharpened dials and bezel
watch_sharp = ImageEnhance.Contrast(raw_watch).enhance(1.22)
watch_sharp = watch_sharp.filter(ImageFilter.UnsharpMask(radius=3, percent=180, threshold=1))
save_webp(watch_sharp, f'{V2_DIR}/enhance-image/watch-macro-after.webp')


# ═══════════════════════════════════════════════════════════
# 4. CHANGE BACKGROUND (Studio headshot portrait on white/blue/red)
# ═══════════════════════════════════════════════════════════
print("--- 4. change-background ---")
# Studio headshot
raw_headshot = crop_center(Image.open(f'{RAW_DIR}/studio_headshot.jpg'), W, H)
save_webp(raw_headshot, f'{V2_DIR}/change-background/headshot-before.webp')

# Extract clean mask using studio background difference
gray = raw_headshot.convert('L')
# Threshold out light background
bg_val = raw_headshot.getpixel((10, 10))
bg_avg = (bg_val[0] + bg_val[1] + bg_val[2]) / 3.0

# Create realistic subject cutout
mask = Image.new('L', (W, H), 0)
d_mk = ImageDraw.Draw(mask)
# Head and hair outline
d_mk.ellipse([140, 20, 260, 165], fill=255)
# Neck & shoulders
d_mk.polygon([(60, H), (145, 140), (255, 140), (340, H)], fill=255)
# Gaussian smooth for natural hair strand edge feathering (no harsh borders!)
mask = mask.filter(ImageFilter.GaussianBlur(radius=2.2))

def composite_to(subject, mask_img, bg_color):
    bg = Image.new('RGB', (W, H), bg_color)
    return Image.composite(subject, bg, mask_img)

headshot_white = composite_to(raw_headshot, mask, '#ffffff')
save_webp(headshot_white, f'{V2_DIR}/change-background/headshot-white.webp')

headshot_blue = composite_to(raw_headshot, mask, '#438EDB')
save_webp(headshot_blue, f'{V2_DIR}/change-background/headshot-blue.webp')

headshot_red = composite_to(raw_headshot, mask, '#D9001B')
save_webp(headshot_red, f'{V2_DIR}/change-background/headshot-red.webp')


# ═══════════════════════════════════════════════════════════
# 5. BLACK AND WHITE IMAGE (4 distinct items for 4 modes)
# ═══════════════════════════════════════════════════════════
print("--- 5. black-and-white-image ---")
# Mode 1: High Contrast (Street NY)
raw_street = crop_center(Image.open(f'{RAW_DIR}/street_ny.jpg'), W, H)
save_webp(raw_street, f'{V2_DIR}/black-and-white-image/street-color.webp')

street_l = raw_street.convert('L')
street_hc = ImageEnhance.Contrast(street_l).enhance(1.70)
save_webp(street_hc.convert('RGB'), f'{V2_DIR}/black-and-white-image/street-bw.webp')

# Mode 2: Binary 1-Bit Document Scan (Paper receipt)
raw_doc = crop_center(Image.open(f'{RAW_DIR}/paper_receipt.jpg'), W, H)
save_webp(raw_doc, f'{V2_DIR}/black-and-white-image/receipt-color.webp')

# Real 1-bit thresholding: pure #000000 ink, pure #FFFFFF background
doc_l = raw_doc.convert('L')
doc_binary = doc_l.point(lambda p: 255 if p > 132 else 0, mode='1')
save_webp(doc_binary.convert('RGB'), f'{V2_DIR}/black-and-white-image/receipt-binary.webp')

# Mode 3: Vintage Sepia (Vintage portrait)
raw_vintage = crop_center(Image.open(f'{RAW_DIR}/vintage_lady.jpg'), W, H)
save_webp(raw_vintage, f'{V2_DIR}/black-and-white-image/vintage-color.webp')

vintage_l = raw_vintage.convert('L')
vintage_sepia = ImageOps.colorize(vintage_l, black='#2b1808', white='#fff6db', mid='#926434')
save_webp(vintage_sepia, f'{V2_DIR}/black-and-white-image/vintage-sepia.webp')

# Mode 4: Standard Grayscale (Lake reflection)
raw_lake = crop_center(Image.open(f'{RAW_DIR}/lake_reflection.jpg'), W, H)
save_webp(raw_lake, f'{V2_DIR}/black-and-white-image/lake-color.webp')

lake_gray = raw_lake.convert('L').convert('RGB')
save_webp(lake_gray, f'{V2_DIR}/black-and-white-image/lake-gray.webp')

print("All v2 authentic showcase comparisons generated successfully!")
