"""Kiểm tra mọi liên kết nội bộ (trang .html, #id tĩnh, ảnh) trong các trang đã build.

Chạy: python tools/check_links.py  (thoát mã 1 nếu có liên kết hỏng)
Các #id do JavaScript tạo (mã học phần, id thông báo, câu hỏi, tài liệu) được kiểm tra với data.js.
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
pages = {p.name: p.read_text(encoding="utf-8") for p in ROOT.glob("*.html")}
data = (ROOT / "data.js").read_text(encoding="utf-8")
dynamic_ids = set(re.findall(r'(?:id|code): "([\w-]+)"', data))

bad = []
for name, html in pages.items():
    for ref in re.findall(r'(?:href|src)="([^"]+)"', html):
        if re.match(r"(https?:|mailto:|data:|#$)", ref):
            continue
        path, _, frag = ref.partition("#")
        path = path.split("?")[0]
        target = path or name
        if path and not (ROOT / path).exists():
            bad.append(f"{name}: thiếu tệp {ref}")
            continue
        if frag and target.endswith(".html"):
            ids = set(re.findall(r'id="([^"]+)"', pages.get(target, "")))
            if frag not in ids and frag not in dynamic_ids:
                bad.append(f"{name}: {ref} không có id #{frag}")

print("\n".join(bad) or f"OK: {len(pages)} trang, không có liên kết hỏng")
sys.exit(1 if bad else 0)
