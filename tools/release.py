"""Prepare a versioned EmbedHub release locally. Never commit or publish."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"
MANIFEST = ROOT / "version.json"
VERSION = r"(?:0|[1-9][0-9]{0,5})(?:\.(?:0|[1-9][0-9]{0,5})){2}"
MARKER = re.compile(r'(<meta name="embedhub-version" content=")(' + VERSION + r')(">)')


def parts(text):
    return tuple(map(int, text.split(".")))


def main():
    parser = argparse.ArgumentParser(description="Prepare a release or verify the current files")
    parser.add_argument("version", nargs="?")
    parser.add_argument("notes", nargs="*")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    html = HTML.read_bytes().decode("utf-8")
    markers = MARKER.findall(html)
    if len(markers) != 1:
        parser.error("Expected one embedhub-version meta tag in index.html")
    current = markers[0][1]
    old = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else None
    if args.check:
        if args.version or args.notes or not old:
            parser.error("Use --check alone with an existing version.json")
        version, notes = current, old["notes"]
    else:
        version, notes = args.version, [n.strip() for n in args.notes]
        if not re.fullmatch(VERSION, version or "") or (old and parts(version) <= parts(old["version"])):
            parser.error("Use a higher version number in X.Y.Z format")
    if not isinstance(notes,list) or not 1 <= len(notes) <= 6 or any(
        not isinstance(n,str) or not n.strip() or len(n.encode("utf-16-le")) > 320 for n in notes
    ):
        parser.error("Provide 1–6 short, public release notes (max 160 characters each)")
    html = MARKER.sub(lambda m: m[1] + version + m[3], html).encode("utf-8")
    item = dict(version=version, notes=notes, sha256=sha256(html).hexdigest())
    if args.check:
        if old != item:
            parser.error("Version, notes or digest mismatch. Prepare a new release.")
    else:
        HTML.write_bytes(html)
        MANIFEST.write_text(json.dumps(item, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("EmbedHub", version, item["sha256"])


if __name__ == "__main__":
    main()
