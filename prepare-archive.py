"""Add a non-destructive context banner to migrated HTML pages."""
import json
import os
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent
for page in (ROOT / "handbook").rglob("*.html"):
    raw = page.read_bytes()
    source = raw.decode("utf-8")
    if "archive-context.js" in source:
        continue
    src = os.path.relpath(ROOT / "archive-context.js", page.parent).replace("\\", "/")
    source = source.replace("</head>", f'<script defer src="{src}"></script></head>', 1)
    page.write_bytes(source.encode("utf-8"))

records = json.loads((ROOT / "catalog.json").read_text(encoding="utf-8"))
for record in records:
    path, _, fragment = record["url"].partition("#")
    target = ROOT / path
    assert target.is_file(), path
    if fragment and not record.get("dynamicAnchor"):
        soup = BeautifulSoup(target.read_text(encoding="utf-8"), "html.parser")
        assert soup.find(id=fragment), record["url"]
print(f"Context banners and {len(records)} catalog destinations verified.")

# Embed the canonical catalog so local file reading and no-script navigation work.
index = ROOT / "index.html"
if index.exists():
    soup = BeautifulSoup(index.read_text(encoding="utf-8"), "html.parser")
    old_data = soup.find(id="catalog-data")
    if old_data:
        old_data.decompose()
    data = soup.new_tag("script", id="catalog-data", type="application/json")
    data.string = json.dumps(records, ensure_ascii=False).replace("</", "<\\/")
    soup.head.append(data)
    fallback = soup.find(id="catalog-static-fallback")
    fallback.clear()
    categories = list(dict.fromkeys(record["category"] for record in records))
    for category in categories:
        section = soup.new_tag("section", attrs={"class": "cat-group"})
        heading = soup.new_tag("h2")
        heading.string = category
        section.append(heading)
        listing = soup.new_tag("ul", attrs={"class": "entry-list"})
        for record in records:
            if record["category"] != category:
                continue
            item = soup.new_tag("li", attrs={"class": "entry-item"})
            link = soup.new_tag("a", href=record["url"], attrs={"class": "entry-link"})
            link.string = record["title"]
            item.append(link)
            description = soup.new_tag("p", attrs={"class": "entry-desc"})
            description.string = record["description"]
            item.append(description)
            listing.append(item)
        section.append(listing)
        fallback.append(section)
    index.write_text(str(soup), encoding="utf-8")
