"""Copy the old site's card/photo pairs exactly: "this card title had THIS photo".

Run inside aai-web (next to package.json), with the old site online:
    python build_blocks.py
It opens each old page, pairs every card heading (for example "Class 1: Pre-Primary")
with the photo shown above it, finds that file in public/media, and writes
src/data/blocks.js. It changes nothing else.
"""
import html as H, json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MEDIA = ROOT / "public" / "media"
SITE = (sys.argv[1] if len(sys.argv) > 1 else "https://aaidaycare.org").rstrip("/")
PAGES = {  # new route : old page
    "about": "about-aai", "about/journey": "our-journey", "about/awards": "certificates-awards",
    "programmes/training": "training", "programmes/facilities": "facilities",
    "programmes/achievements": "children-achievement", "programmes/admission": "admission",
    "support/donors": "our-donars", "support/supporters": "our-supporters",
}
IMG = re.compile(r"/wp-content/uploads/(\d{4}/\d{2}/[^\s\"'<>)?]+?\.(?:jpe?g|png|webp))", re.I)
HEAD = re.compile(r"<(h[2-6]|figcaption)\b[^>]*>(.*?)</\1>", re.I | re.S)
SKIP_IMG = re.compile(r"logo|icon|bg-|banner|title|cropped|A-3|heart|right\.png|cls-bottom", re.I)
SKIP_TXT = re.compile(r"quick links|contact us|subscribe|get involved|donate now|become a volunteer|call us|email", re.I)


def fetch(slug):
    req = urllib.request.Request(f"{SITE}/{slug}/", headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")


def base(p):
    return re.sub(r"-\d+x\d+(?=\.\w+$)", "", p)


def local(p):
    p = base(p)
    stem, ext = p.rsplit(".", 1)
    cands = [p, stem.replace("-scaled", "") + "." + ext, stem + "-scaled." + ext]
    for c in cands:
        if (MEDIA / c).exists():
            return "/media/" + c
    want = {Path(c).name.lower() for c in cands}
    for f in MEDIA.rglob("*"):
        if f.is_file() and f.name.lower() in want:
            return "/media/" + f.relative_to(MEDIA).as_posix()
    return None


def pairs(page):
    page = re.sub(r"(?is)<(script|style|nav|footer)\b.*?</\1>", " ", H.unescape(page))
    events = [(m.start(), "img", m.group(1)) for m in IMG.finditer(page)]
    for m in HEAD.finditer(page):
        t = " ".join(re.sub(r"<[^>]+>", " ", m.group(2)).split())
        if 2 <= len(t) <= 80 and not SKIP_TXT.search(t):
            events.append((m.start(), "txt", t))
    events.sort()
    out, pending, seen = [], None, set()
    for _, kind, v in events:
        if kind == "img":
            pending = None if SKIP_IMG.search(v) else v
        elif pending:
            loc = local(pending)
            key = (v, base(pending))
            if loc and key not in seen:
                seen.add(key)
                out.append({"title": v, "img": loc})
            pending = None
    return out


def main():
    if not MEDIA.is_dir():
        sys.exit("Run this inside aai-web (public/media not found).")
    result = {}
    for route, old in PAGES.items():
        try:
            result[route] = pairs(fetch(old))
        except Exception as e:
            sys.exit(f"Could not read the old page /{old}/ ({e}). Is the old site online? Nothing was written.")
        print(f"{route:28} {len(result[route])} card photos")
        for b in result[route]:
            print("    ", b["title"][:40].ljust(42), b["img"])
    out = ROOT / "src" / "data" / "blocks.js"
    out.write_text("/**\n * Exact card photos copied from the old site: each card title -> its photo.\n"
                   " * Used in: cards on programmes, about and support pages. Look up by route, then by title.\n */\n"
                   "export const blocks = " + json.dumps(result, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    print("\nWrote", out.relative_to(ROOT))


if __name__ == "__main__":
    main()