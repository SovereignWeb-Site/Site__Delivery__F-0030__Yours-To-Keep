#!/usr/bin/env python3
# Make the page's small pictures from files already in this repository: the strip of cover frames (data/strip/,
# from the first frame kept in outputs/vN/frames/, 180x320) and the poster (data/poster.jpg, from the result's
# cover, 540x960). Run from the repository root: python3 tools/thumbs.py   (needs Pillow)
from PIL import Image
import glob, os
os.makedirs('data/strip', exist_ok=True)
for d in glob.glob('outputs/v*/frames'):
    f = sorted(glob.glob(d + '/*.jpg'))[0]; v = d.split('/')[1]
    im = Image.open(f).convert('RGB'); im.thumbnail((180, 320)); im.save(f'data/strip/{v}.jpg', quality=82, optimize=True)
im = Image.open('result/yours-to-keep-v0.12-cover.png').convert('RGB'); im.thumbnail((540, 960)); im.save('data/poster.jpg', quality=85, optimize=True)
