"""Ghép src/layout.html với từng src/pages/*.html thành trang hoàn chỉnh ở thư mục gốc.

Chạy: python tools/build.py
Dòng đầu mỗi trang con: <!-- title: ... | desc: ... | nav: ... -->
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
layout = (ROOT / "src" / "layout.html").read_text(encoding="utf-8")
META = re.compile(r"^\s*<!--\s*(.*?)\s*-->\s*", re.S)

pages = sorted((ROOT / "src" / "pages").glob("*.html"))
for p in pages:
    text = p.read_text(encoding="utf-8")
    m = META.match(text)
    if not m:
        sys.exit(f"{p.name}: thiếu dòng meta <!-- title: ... | desc: ... | nav: ... -->")
    meta = dict(part.split(":", 1) for part in m.group(1).split(" | "))
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    for key in ("title", "desc"):
        if key not in meta:
            sys.exit(f"{p.name}: thiếu '{key}' trong dòng meta")
    out = (layout.replace("{{title}}", meta["title"])
                 .replace("{{desc}}", meta["desc"])
                 .replace("{{page}}", p.stem)
                 .replace("{{main}}", text[m.end():].rstrip()))
    nav = meta.get("nav")
    if nav:  # đánh dấu mục đang xem trên thanh điều hướng
        out = out.replace(f'<a href="{nav}.html">', f'<a href="{nav}.html" aria-current="page">', 1)
    assert "{{" not in out, f"{p.name}: còn placeholder chưa thay"
    (ROOT / p.name).write_text(out, encoding="utf-8", newline="\n")
    print("built", p.name)
