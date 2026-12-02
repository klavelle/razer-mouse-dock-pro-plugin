#!/usr/bin/env python3
"""Build the self-contained SignalRGB plugin from clean source + PNG asset."""
from pathlib import Path
import base64
root = Path(__file__).resolve().parent
source = (root / "Razer_Mouse_Dock_Pro.source.js").read_text(encoding="utf-8")
image = (root / "assets" / "BasiliskV3Pro.png").read_bytes()
assert image.startswith(b"\x89PNG\r\n\x1a\n"), "Invalid PNG"
token = "__BASILISK_SUBDEVICE_IMAGE_BASE64__"
assert source.count(token) == 1, "Missing or duplicated image placeholder"
output = source.replace(token, base64.b64encode(image).decode("ascii"))
(root / "Razer_Mouse_Dock_Pro.js").write_text(output, encoding="utf-8")
print(f"Built Razer_Mouse_Dock_Pro.js ({len(output)} characters)")
