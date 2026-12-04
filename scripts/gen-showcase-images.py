import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

BASE_DIR = 'public/assets/showcase'
os.makedirs(f'{BASE_DIR}/change-color', exist_ok=True)
os.makedirs(f'{BASE_DIR}/add-text', exist_ok=True)
os.makedirs(f'{BASE_DIR}/enhance-image', exist_ok=True)
os.makedirs(f'{BASE_DIR}/change-background', exist_ok=True)
os.makedirs(f'{BASE_DIR}/black-and-white-image', exist_ok=True)

W, H = 400, 260

def save_webp(img, path):
    img.save(path, 'WEBP', quality=90)
    print(f'Wrote {path} ({os.path.getsize(path)} bytes)')

# ── 1. change-color ──
# Tshirt before (Red with cloth fold gradients) / after (Navy Blue with identical folds)
img_tb = Image.new('RGB', (W, H), '#f1f5f9')
d_tb = ImageDraw.Draw(img_tb)
# Draw T-shirt base red
d_tb.polygon([(120, 50), (160, 30), (240, 30), (280, 50), (330, 90), (285, 120), (260, 100), (260, 230), (140, 230), (140, 100), (115, 120), (70, 90)], fill='#dc2626')
# Add folds/shadows
for y in range(80, 220, 25):
    d_tb.arc([130, y, 270, y + 30], 10, 170, fill='#991b1b', width=4)
    d_tb.arc([130, y + 5, 270, y + 35], 10, 170, fill='#ef4444', width=2)
save_webp(img_tb, f'{BASE_DIR}/change-color/tshirt-before.webp')

# Tshirt after (Navy blue #1e3a8a with exact same folds)
img_ta = Image.new('RGB', (W, H), '#f1f5f9')
d_ta = ImageDraw.Draw(img_ta)
d_ta.polygon([(120, 50), (160, 30), (240, 30), (280, 50), (330, 90), (285, 120), (260, 100), (260, 230), (140, 230), (140, 100), (115, 120), (70, 90)], fill='#1d4ed8')
for y in range(80, 220, 25):
    d_ta.arc([130, y, 270, y + 30], 10, 170, fill='#1e3a8a', width=4)
    d_ta.arc([130, y + 5, 270, y + 35], 10, 170, fill='#60a5fa', width=2)
save_webp(img_ta, f'{BASE_DIR}/change-color/tshirt-after.webp')

# Logo before (Gold on dark) / after (Cyan on dark)
img_lb = Image.new('RGB', (W, H), '#0f172a')
d_lb = ImageDraw.Draw(img_lb)
d_lb.ellipse([140, 70, 260, 190], fill='#f59e0b', outline='#fbbf24', width=3)
d_lb.polygon([(200, 90), (230, 160), (170, 160)], fill='#0f172a')
save_webp(img_lb, f'{BASE_DIR}/change-color/logo-before.webp')

img_la = Image.new('RGB', (W, H), '#0f172a')
d_la = ImageDraw.Draw(img_la)
d_la.ellipse([140, 70, 260, 190], fill='#06b6d4', outline='#38bdf8', width=3)
d_la.polygon([(200, 90), (230, 160), (170, 160)], fill='#0f172a')
save_webp(img_la, f'{BASE_DIR}/change-color/logo-after.webp')

# Product before (Teal background) / after (Clean Gray background)
img_pb = Image.new('RGB', (W, H), '#0d9488')
d_pb = ImageDraw.Draw(img_pb)
d_pb.rounded_rectangle([130, 60, 270, 200], radius=15, fill='#ffffff')
d_pb.ellipse([160, 90, 240, 170], fill='#f1f5f9', outline='#cbd5e1', width=2)
save_webp(img_pb, f'{BASE_DIR}/change-color/product-before.webp')

img_pa = Image.new('RGB', (W, H), '#e2e8f0')
d_pa = ImageDraw.Draw(img_pa)
d_pa.rounded_rectangle([130, 60, 270, 200], radius=15, fill='#ffffff')
d_pa.ellipse([160, 90, 240, 170], fill='#f1f5f9', outline='#cbd5e1', width=2)
save_webp(img_pa, f'{BASE_DIR}/change-color/product-after.webp')


# ── 2. add-text ──
# Sunset photo before
img_qb = Image.new('RGB', (W, H), '#f97316')
d_qb = ImageDraw.Draw(img_qb)
for i in range(H):
    r = int(249 - (i / H) * 120)
    g = int(115 + (i / H) * 20)
    b = int(22 + (i / H) * 140)
    d_qb.line([(0, i), (W, i)], fill=(r, g, b))
d_qb.ellipse([150, 80, 250, 180], fill='#fef08a')
d_qb.polygon([(0, 180), (W, 180), (W, H), (0, H)], fill='#1e293b')
save_webp(img_qb, f'{BASE_DIR}/add-text/quote-before.webp')

# Sunset with quote overlay
img_qa = img_qb.copy()
d_qa = ImageDraw.Draw(img_qa)
d_qa.rounded_rectangle([40, 90, 360, 170], radius=10, fill=(0, 0, 0, 140))
d_qa.text((200, 115), '"The best way to predict the future is to create it."', fill='#ffffff', anchor='mm')
d_qa.text((200, 145), '— NanoImage Social Quote', fill='#fde047', anchor='mm')
save_webp(img_qa, f'{BASE_DIR}/add-text/quote-after.webp')

# Meme before
img_mb = Image.new('RGB', (W, H), '#3b82f6')
d_mb = ImageDraw.Draw(img_mb)
d_mb.ellipse([130, 60, 270, 200], fill='#fed7aa')
d_mb.ellipse([165, 100, 185, 120], fill='#0f172a')
d_mb.ellipse([215, 100, 235, 120], fill='#0f172a')
d_mb.arc([170, 130, 230, 170], 10, 170, fill='#0f172a', width=4)
save_webp(img_mb, f'{BASE_DIR}/add-text/meme-before.webp')

# Meme with bold top/bottom
img_ma = img_mb.copy()
d_ma = ImageDraw.Draw(img_ma)
d_ma.rectangle([0, 0, W, 40], fill=(0, 0, 0, 160))
d_ma.text((200, 20), 'TOP TEXT (CLICK TO EDIT)', fill='#ffffff', anchor='mm')
d_ma.rectangle([0, H - 40, W, H], fill=(0, 0, 0, 160))
d_ma.text((200, H - 20), 'BOTTOM TEXT (MEME STYLE)', fill='#ffffff', anchor='mm')
save_webp(img_ma, f'{BASE_DIR}/add-text/meme-after.webp')

# Badge before & after
img_bb = Image.new('RGB', (W, H), '#047857')
d_bb = ImageDraw.Draw(img_bb)
d_bb.polygon([(0, 120), (180, 40), (280, 140), (W, 60), (W, H), (0, H)], fill='#065f46')
save_webp(img_bb, f'{BASE_DIR}/add-text/badge-before.webp')

img_ba = img_bb.copy()
d_ba = ImageDraw.Draw(img_ba)
d_ba.rounded_rectangle([250, 215, 385, 245], radius=6, fill=(0, 0, 0, 160))
d_ba.text((317, 230), '© NanoImage Original', fill='#ffffff', anchor='mm')
save_webp(img_ba, f'{BASE_DIR}/add-text/badge-after.webp')


# ── 3. enhance-image ──
# Backlit before (Dim, dark face)
img_eb = Image.new('RGB', (W, H), '#475569')
d_eb = ImageDraw.Draw(img_eb)
d_eb.ellipse([140, 50, 260, 170], fill='#78716c')
d_eb.polygon([(80, 260), (200, 150), (320, 260)], fill='#292524')
save_webp(img_eb, f'{BASE_DIR}/enhance-image/backlit-before.webp')

# Backlit after (Bright, clear contrast)
img_ea = Image.new('RGB', (W, H), '#94a3b8')
d_ea = ImageDraw.Draw(img_ea)
d_ea.ellipse([140, 50, 260, 170], fill='#fed7aa')
d_ea.polygon([(80, 260), (200, 150), (320, 260)], fill='#4338ca')
save_webp(img_ea, f'{BASE_DIR}/enhance-image/backlit-after.webp')

# Hazy hills before / after
img_hb = Image.new('RGB', (W, H), '#94a3b8')
d_hb = ImageDraw.Draw(img_hb)
d_hb.polygon([(0, 160), (120, 90), (220, 150), (320, 110), (W, 160), (W, H), (0, H)], fill='#64748b')
save_webp(img_hb, f'{BASE_DIR}/enhance-image/hazy-before.webp')

img_ha = Image.new('RGB', (W, H), '#38bdf8')
d_ha = ImageDraw.Draw(img_ha)
d_ha.polygon([(0, 160), (120, 90), (220, 150), (320, 110), (W, 160), (W, H), (0, H)], fill='#059669')
save_webp(img_ha, f'{BASE_DIR}/enhance-image/hazy-after.webp')

# Product sharp before / after
img_sb = Image.new('RGB', (W, H), '#f1f5f9')
d_sb = ImageDraw.Draw(img_sb)
d_sb.rounded_rectangle([120, 40, 280, 220], radius=15, fill='#94a3b8')
save_webp(img_sb, f'{BASE_DIR}/enhance-image/product-before.webp')

img_sa = Image.new('RGB', (W, H), '#f1f5f9')
d_sa = ImageDraw.Draw(img_sa)
d_sa.rounded_rectangle([120, 40, 280, 220], radius=15, fill='#334155', outline='#0f172a', width=3)
d_sa.text((200, 130), 'HIGH SHARPNESS', fill='#38bdf8', anchor='mm')
save_webp(img_sa, f'{BASE_DIR}/enhance-image/product-after.webp')


# ── 4. change-background ──
# Portrait before (noisy background)
img_cb = Image.new('RGB', (W, H), '#64748b')
d_cb = ImageDraw.Draw(img_cb)
d_cb.ellipse([140, 50, 260, 170], fill='#fed7aa')
d_cb.polygon([(90, 260), (200, 150), (310, 260)], fill='#1e293b')
save_webp(img_cb, f'{BASE_DIR}/change-background/portrait-before.webp')

# Portrait on white
img_cw = Image.new('RGB', (W, H), '#ffffff')
d_cw = ImageDraw.Draw(img_cw)
d_cw.ellipse([140, 50, 260, 170], fill='#fed7aa')
d_cw.polygon([(90, 260), (200, 150), (310, 260)], fill='#1e293b')
save_webp(img_cw, f'{BASE_DIR}/change-background/portrait-white.webp')

# Portrait on passport blue #438EDB
img_cblue = Image.new('RGB', (W, H), '#438EDB')
d_cblue = ImageDraw.Draw(img_cblue)
d_cblue.ellipse([140, 50, 260, 170], fill='#fed7aa')
d_cblue.polygon([(90, 260), (200, 150), (310, 260)], fill='#1e293b')
save_webp(img_cblue, f'{BASE_DIR}/change-background/portrait-blue.webp')

# Portrait on visa red #D9001B
img_cred = Image.new('RGB', (W, H), '#D9001B')
d_cred = ImageDraw.Draw(img_cred)
d_cred.ellipse([140, 50, 260, 170], fill='#fed7aa')
d_cred.polygon([(90, 260), (200, 150), (310, 260)], fill='#1e293b')
save_webp(img_cred, f'{BASE_DIR}/change-background/portrait-red.webp')


# ── 5. black-and-white-image ──
# Street color / High contrast BW
img_sc = Image.new('RGB', (W, H), '#0284c7')
d_sc = ImageDraw.Draw(img_sc)
d_sc.rectangle([40, 60, 140, 260], fill='#ea580c')
d_sc.rectangle([160, 40, 260, 260], fill='#eab308')
d_sc.rectangle([280, 80, 380, 260], fill='#16a34a')
save_webp(img_sc, f'{BASE_DIR}/black-and-white-image/street-color.webp')

img_sbw = Image.new('RGB', (W, H), '#1e293b')
d_sbw = ImageDraw.Draw(img_sbw)
d_sbw.rectangle([40, 60, 140, 260], fill='#475569')
d_sbw.rectangle([160, 40, 260, 260], fill='#f8fafc')
d_sbw.rectangle([280, 80, 380, 260], fill='#64748b')
save_webp(img_sbw, f'{BASE_DIR}/black-and-white-image/street-bw.webp')

# Document scan before (Yellowish with shadow) / after (1-bit pure black on pure white)
img_db = Image.new('RGB', (W, H), '#fef08a')
d_db = ImageDraw.Draw(img_db)
d_db.polygon([(0, 0), (W, 0), (W, 80), (0, 140)], fill='#facc15')
for y in range(50, 230, 25):
    d_db.line([(50, y), (350, y)], fill='#78716c', width=4)
save_webp(img_db, f'{BASE_DIR}/black-and-white-image/doc-before.webp')

img_da = Image.new('RGB', (W, H), '#ffffff')
d_da = ImageDraw.Draw(img_da)
for y in range(50, 230, 25):
    d_da.line([(50, y), (350, y)], fill='#000000', width=4)
save_webp(img_da, f'{BASE_DIR}/black-and-white-image/doc-binary.webp')

# Vintage before / Sepia after
img_vc = Image.new('RGB', (W, H), '#3b82f6')
d_vc = ImageDraw.Draw(img_vc)
d_vc.ellipse([140, 50, 260, 170], fill='#f43f5e')
save_webp(img_vc, f'{BASE_DIR}/black-and-white-image/vintage-color.webp')

img_va = Image.new('RGB', (W, H), '#78350f')
d_va = ImageDraw.Draw(img_va)
d_va.ellipse([140, 50, 260, 170], fill='#d97706')
save_webp(img_va, f'{BASE_DIR}/black-and-white-image/vintage-sepia.webp')

print("All showcase images generated successfully!")
