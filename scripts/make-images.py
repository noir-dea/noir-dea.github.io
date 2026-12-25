"""Make light copies of the site's big images (run after adding images, then commit the output).

public/_t/...  thumbnails, 720 px wide (quality 78), for grids and cards: sharp on retina in a 3-column grid, ~25% lighter than 800 px
public/_d/...  display copies, 1600 px wide, for post pages (the original still opens on click)
src/content/images.json  which images have which copies
"""
import json, os
from PIL import Image

ROOTS = ["gallery", "blog", "about"]
THUMB_W, DISP_W = 720, 1600
JPEG = {"t": dict(quality=78, progressive=True, optimize=True, subsampling=2), "d": dict(quality=82, progressive=True)}
out = {}
for root in ROOTS:
    for dirpath, _, files in os.walk(os.path.join("public", root)):
        for f in sorted(files):
            if not f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
                continue
            src = os.path.join(dirpath, f)
            rel = os.path.relpath(src, "public").replace(os.sep, "/")
            im = Image.open(src)
            has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
            size = os.path.getsize(src)
            entry = {"w": im.width, "h": im.height}
            for key, width, folder in (("t", THUMB_W, "_t"), ("d", DISP_W, "_d")):
                if im.width <= width * 1.15 and size < (250_000 if key == "t" else 600_000):
                    continue  # already light enough
                base, ext = os.path.splitext(rel)
                ext = ".png" if has_alpha else ".jpg"
                dst_rel = f"{folder}/{base}{ext}"
                dst = os.path.join("public", dst_rel)
                if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
                    os.makedirs(os.path.dirname(dst), exist_ok=True)
                    w = min(width, im.width)
                    h = round(im.height * w / im.width)
                    r = im.convert("RGBA" if has_alpha else "RGB").resize((w, h), Image.LANCZOS)
                    r.save(dst, **({} if has_alpha else JPEG[key]))
                entry[key] = dst_rel
            out[rel] = entry
with open("src/content/images.json", "w") as fh:
    json.dump(out, fh, separators=(",", ":"), sort_keys=True)
print(len(out), "images,", sum("t" in e for e in out.values()), "thumbs,", sum("d" in e for e in out.values()), "display copies")
