"""contact sheet: python3 tools/sheet.py out.png a.png b.png ... (2 columns, 960 wide each, labelled)"""
import sys
from PIL import Image, ImageDraw
fs = sys.argv[2:]; W = 960; H = 540; cols = 2; rows = (len(fs) + 1) // 2
sh = Image.new('RGB', (W * cols, H * rows), (0, 0, 0)); d = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((W, H)); x, y = (i % cols) * W, (i // cols) * H; sh.paste(im, (x, y)); d.text((x + 8, y + 6), f.split('/')[-1], fill=(255, 255, 0))
sh.save(sys.argv[1]); print(sys.argv[1])
