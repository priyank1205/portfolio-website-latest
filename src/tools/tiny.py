"""Tiny copies of the product screens, shown blurred until the real one arrives.
Run after adding a screen: python3 src/tools/tiny.py   (needs Pillow). Writes src/tiny.json."""
import base64, io, json, pathlib, re
from PIL import Image
src = pathlib.Path(__file__).resolve().parents[1]
img = src.parent / 'assets/site/img'
have = {p.stem for p in img.glob('*.webp')}
def names(f):
    return [n for n in dict.fromkeys(re.findall(r'[a-z]+(?:-[a-z0-9]+)+', (src / f).read_text())) if n in have]
films = names('js/data.js')
study = [n for n in names('js/study.js') if n not in films]
def tiny(n):
    im = Image.open(img / f'{n}.webp').convert('RGBA')
    phone = im.height > im.width * 1.5
    base = Image.new('RGBA', im.size, '#141416' if phone else '#ffffff')
    base.alpha_composite(im)
    small = base.convert('RGB').resize((12, 26) if phone else (20, max(8, round(20 * im.height / im.width))), Image.LANCZOS)
    out = io.BytesIO(); small.save(out, 'WEBP', quality=34, method=6)
    return base64.b64encode(out.getvalue()).decode()
keep = lambda l: {n: tiny(n) for n in l if not re.match(r'(thumb|fit|app|o)-', n)}
d = {'films': keep(films), 'study': keep(study)}
(src / 'tiny.json').write_text(json.dumps(d, separators=(',', ':')))
for k, v in d.items(): print(k, len(v), 'pictures,', round(len(json.dumps(v)) / 1024, 1), 'KB')
