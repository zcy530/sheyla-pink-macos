#!/usr/bin/env python3
"""
Refresh public Pinterest collections from https://www.pinterest.com/zhangcaiyii/
into sheyla-pink-macos/pinterest-boards.js.

Usage:
  python3 scripts/sync_pinterest.py
"""

import datetime
import html as html_lib
import json
import os
import re
import urllib.request

USERNAME = "zhangcaiyii"
BOARDS = [
    ("my-style", "My style", 131),
    ("graphic", "Graphic", 1),
]


def fetch(url: str) -> str:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
            ),
            "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read().decode("utf-8", errors="replace")


def scrape_board(slug: str, name: str, total_hint: int) -> dict:
    page_url = f"https://www.pinterest.com/{USERNAME}/{slug}/"
    raw_html = fetch(page_url)
    scripts = re.findall(r'<script[^>]*type="application/json"[^>]*>(.*?)</script>', raw_html, flags=re.S)
    pins = []
    seen = set()
    pin_count = total_hint

    for s in scripts:
        try:
            data = json.loads(s)
        except Exception:
            continue

        def walk(obj):
            nonlocal pin_count
            if isinstance(obj, dict):
                if obj.get("type") == "board" and obj.get("url") == f"/{USERNAME}/{slug}/" and obj.get("pin_count"):
                    pin_count = obj["pin_count"]
                if obj.get("type") == "pin" and isinstance(obj.get("images"), dict):
                    imgs = obj["images"]
                    hi = imgs.get("736x") or imgs.get("orig") or imgs.get("474x")
                    lo = imgs.get("474x") or hi
                    if isinstance(hi, dict) and hi.get("url") and hi["url"] not in seen:
                        seen.add(hi["url"])
                        pid = str(obj.get("id") or "")
                        pins.append({
                            "id": pid,
                            "pinUrl": f"https://www.pinterest.com/pin/{pid}/" if pid else page_url,
                            "thumb": lo.get("url", hi["url"]),
                            "full": hi["url"],
                            "color": obj.get("dominant_color") or "#ffe0ef",
                            "w": hi.get("width") or 736,
                            "h": hi.get("height") or 980,
                        })
                for v in obj.values():
                    walk(v)
            elif isinstance(obj, list):
                for v in obj:
                    walk(v)

        walk(data)

    return {
        "id": slug,
        "name": name,
        "boardUrl": page_url,
        "totalCount": pin_count,
        "pins": pins,
    }


def main():
    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_path = os.path.join(project_root, "pinterest-boards.js")
    boards_data = [scrape_board(slug, name, hint) for slug, name, hint in BOARDS]
    payload = {
        "username": USERNAME,
        "profileUrl": f"https://www.pinterest.com/{USERNAME}/",
        "syncedAt": datetime.date.today().isoformat(),
        "boards": boards_data,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("window.SHEYLA_PINTEREST_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n")
    for b in boards_data:
        print(f"Synced {b['name']}: {len(b['pins'])} pins (total {b['totalCount']})")


if __name__ == "__main__":
    main()
