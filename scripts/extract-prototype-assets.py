import base64
import re
from pathlib import Path

html = Path(r"c:\Users\admin\Downloads\purelane-homepage.html").read_text(encoding="utf-8")
out = Path(r"C:\Users\admin\Projects\purelane-shopify\assets")
pat = re.compile(r"--p-([a-z0-9]+):url\(\"data:image/svg\+xml;base64,([^\"]+)\"\)")
found = pat.findall(html)
print("found", len(found), [n for n, _ in found])
for name, b64 in found:
    data = base64.b64decode(b64)
    path = out / f"purelane-{name}.svg"
    path.write_bytes(data)
    print(path.name, len(data))
