#!/usr/bin/env python3
"""Export the map fragment as a direct standalone page.

The direct page intentionally avoids a sandboxed srcdoc iframe so browser
storage remains available for NPCs, markers, and saved routes.
"""

from __future__ import annotations

import argparse
from html import escape
from pathlib import Path


SHELL_STYLE = """
:root {
  color-scheme: dark;
  --background: #181818;
  --foreground: #f7f7f7;
  --card: #202020;
  --border: #444;
  --muted: rgb(255 255 255 / 10%);
  --muted-foreground: rgb(255 255 255 / 62%);
  --popover: #2d2d2d;
  --popover-foreground: #fff;
  --destructive: #ff8549;
  --viz-series-1: #6fbeff;
  --viz-series-2: #64d98b;
  --viz-series-3: #f0b45c;
  --viz-series-4: #b896ff;
  --viz-series-5: #ff7f73;
  --viz-series-6: #e2c15b;
}
html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: var(--background); }
body { box-sizing: border-box; }
""".strip()


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument("fragment", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--title", default="九州江湖地图策划工具")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    fragment = args.fragment.read_text(encoding="utf-8")
    document = (
        "<!doctype html>\n<html lang=\"zh-CN\">\n<head>\n"
        "<meta charset=\"utf-8\">\n"
        "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n"
        f"<title>{escape(args.title)}</title>\n"
        f"<style>{SHELL_STYLE}</style>\n"
        "</head>\n<body>\n"
        f"{fragment}\n"
        "</body>\n</html>\n"
    )
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(document, encoding="utf-8")
    print(args.output)


if __name__ == "__main__":
    main()
