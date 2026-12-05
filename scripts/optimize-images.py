from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / "public"
with Image.open(root / "product/midorivpn-extension.png") as image:
    for width in (330, 660):
        height = round(width * image.height / image.width)
        image.resize((width, height), Image.Resampling.LANCZOS).save(
            root / f"product/midorivpn-extension-{width}.webp", quality=88, method=6
        )
with Image.open(root / "brand/midorivpn-logo.png") as image:
    image.resize((440, 41), Image.Resampling.LANCZOS).save(
        root / "brand/midorivpn-logo-440.webp", quality=92, method=6
    )
