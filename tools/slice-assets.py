#!/usr/bin/env python3
"""把 AI 生成的精灵表切成单张透明素材（白底边缘洪水填充抠图）。

源图放 art-src/（不入仓库），产物放 client/src/assets/（入仓库，压缩 WebP）。
换美术时重新生成精灵表、改下面的 SHEETS 映射再跑一遍即可。
"""
import os
from PIL import Image, ImageDraw

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SRC = os.path.join(ROOT, "art-src")
OUT = os.path.join(ROOT, "client", "src", "assets")
os.makedirs(OUT, exist_ok=True)

# (源文件, 列, 行, [名字...], 最大边长)
SHEETS = [
    ("heroes.webp", 2, 2,
     ["hero-warrior", "hero-mage", "hero-archer", "hero-priest"], 360),
    ("monsters.webp", 4, 2,
     ["mon-crab", "mon-jelly", "mon-puffer", "mon-shark",
      "mon-squid", "mon-turtle", "mon-angler", "mon-octopus"], 320),
    ("monsters2.webp", 4, 2,
     ["mon-eel", "mon-seahorse", "mon-lobster", "mon-starfish",
      "mon-manta", "mon-urchin", "mon-swordfish", "mon-hermit"], 320),
    ("monsters3.webp", 4, 2,
     ["mon-seasnake", "mon-clam", "mon-anemone", "mon-orca",
      "mon-mantis", "mon-stonefish", "mon-hatchet", "mon-vampire"], 320),
    ("monsters4.webp", 4, 2,
     ["mon-dolphin", "mon-narwhal", "mon-bluewhale", "mon-spermwhale",
      "mon-whaleshark", "mon-greatwhite", "mon-hammerhead", "mon-giantsquid"], 256),
    ("monsters5.webp", 4, 2,
     ["mon-clownfish", "mon-tang", "mon-sunfish", "mon-oarfish",
      "mon-flyingfish", "mon-tuna", "mon-moray", "mon-nautilus"], 256),
    ("monsters6.webp", 4, 2,
     ["mon-kingcrab", "mon-horseshoe", "mon-seacucumber", "mon-moonjelly",
      "mon-manowar", "mon-seaangel", "mon-isopod", "mon-ammonite"], 256),
    ("monsters7.webp", 4, 2,
     ["mon-dragonking", "mon-ninefox", "mon-qilin", "mon-phoenix",
      "mon-xuanwu", "mon-kunpeng", "mon-taotie", "mon-zhulong"], 320),
    ("monsters8.webp", 4, 2,
     ["digi-gear", "digi-pixel", "digi-circuit", "digi-ghost",
      "digi-virus", "digi-mechawhale", "digi-neon", "digi-cube"], 320),
    ("weapons.webp", 4, 2,
     ["weapon-warrior", "weapon-mage", "weapon-archer", "weapon-priest",
      "weapon-needle", "icon-shard", "icon-scroll", "icon-token"], 256),
    ("dragons.webp", 4, 2,
     ["dragon-aoqin", "dragon-aorun", "dragon-aoshun", "dragon-yinglong",
      "dragon-qinglong", "dragon-chilong", "dragon-qiulong", "dragon-yazi"], 320),
    ("icons.webp", 3, 2,
     ["icon-weapon", "icon-helm", "icon-armor",
      "icon-boots", "icon-charm", "icon-potion"], 160),
]

KEY = (255, 0, 255)


def cutout(cell):
    """从四边洪水填充近白色背景，再转透明；内部白色衣物不受影响。"""
    img = cell.convert("RGB")
    w, h = img.size
    for seed in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
                 (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2)]:
        ImageDraw.floodfill(img, seed, KEY, thresh=42)
    rgba = img.convert("RGBA")
    px = rgba.load()
    for y in range(h):
        for x in range(w):
            r, g, b, _ = px[x, y]
            if r > 200 and g < 90 and b > 200:  # 填充色及边缘溢色
                px[x, y] = (r, g, b, 0)
    bbox = rgba.getbbox()
    return rgba.crop(bbox) if bbox else rgba


def main():
    total = 0
    for fname, cols, rows, names, max_side in SHEETS:
        sheet = Image.open(os.path.join(SRC, fname))
        W, H = sheet.size
        cw, ch = W // cols, H // rows
        for i, name in enumerate(names):
            x, y = (i % cols) * cw, (i // cols) * ch
            sprite = cutout(sheet.crop((x, y, x + cw, y + ch)))
            sprite.thumbnail((max_side, max_side), Image.LANCZOS)
            path = os.path.join(OUT, name + ".webp")
            sprite.save(path, "WEBP", quality=80, method=6)
            total += os.path.getsize(path)
            print(name, sprite.size, os.path.getsize(path) // 1024, "KB")
    bg = Image.open(os.path.join(SRC, "bg.webp")).convert("RGB")
    bg.thumbnail((1024, 1024), Image.LANCZOS)
    path = os.path.join(OUT, "bg-reef.webp")
    bg.save(path, "WEBP", quality=80, method=6)
    total += os.path.getsize(path)
    print("bg-reef", bg.size, os.path.getsize(path) // 1024, "KB")
    print("assets total", total // 1024, "KB")


if __name__ == "__main__":
    main()
