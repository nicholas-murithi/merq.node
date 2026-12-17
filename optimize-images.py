import os, glob
from PIL import Image

SIZES = {
    "logo1": (128, 128, 90),
    "househunt": (700, None, 78),
    "3fters": (1000, None, 78),
    "nick": (800, None, 78),
    "resque": (800, None, 78),
}
UNUSED = {"hero2.jpg", "hero.png", "hero3.png", "background.png", "sham.jpeg", "vic.jpeg"}

for p in glob.glob("images/**/*", recursive=True):
    base = os.path.basename(p)
    if not base.lower().endswith((".png", ".jpg", ".jpeg")) or base in UNUSED:
        continue
    stem = os.path.splitext(base)[0]
    mw, mh, q = SIZES.get(stem, (None, None, 82))
    im = Image.open(p)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGBA")
    w, h = im.size
    s = min((mw or w) / w, (mh or h) / h, 1)
    if s < 1:
        im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    out = os.path.splitext(p)[0] + ".webp"
    im.save(out, "WEBP", quality=q, method=6)
    print(f"{p} -> {out} ({os.path.getsize(out)//1024} KB)")

print("\nSafe to delete (not used by any page):")
for u in sorted(UNUSED):
    if os.path.exists(os.path.join("images", u)):
        print("  images/" + u)
