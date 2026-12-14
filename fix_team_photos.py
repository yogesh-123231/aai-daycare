"""Match every team member to THEIR OWN photo using the old site's Teams page.

Run inside aai-web (next to package.json):
    python fix_team_photos.py            # builds src/data/teamPhotos.js
    python fix_team_photos.py --audit    # also lists photos reused in many places

It reads https://aaidaycare.org/teams/, finds each person's name, takes the photo that
sits just before that name on the old page, and finds the same file in public/media.
It never touches pages or components. It only writes src/data/teamPhotos.js.
"""
import html as htmllib, json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MEDIA = ROOT / "public" / "media"
SITE = "https://aaidaycare.org"
SLUGS = ["teams", "our-team", "team"]
NAMES = [  # as written on the old Teams page
    "Swati Mahendra Mohite", "Mahendra Mohite", "Premlata Rupesh Patil", "Vidya Deepak Kharade",
    "Siddhant Ramesh Mhatre", "Shilpa Vijay Patil", "Nisha Prashant Patil", "Shamika Vishal Kondekar",
    "Pratibha Pramod Mokal", "Suvarna Aadesh Patil", "Jyotsna Hari Wargude", "Chaitrali Chandrakant Devde",
    "Sarika Ajay Dapake", "Harshada Ramannath Mhatre", "Sawani Godbole", "Shraddha Patil", "Amalu Jobish",
]
IMG = re.compile(r"/wp-content/uploads/(\d{4}/\d{2}/[^\s\"'<>)?]+?\.(?:jpe?g|png|webp))", re.I)


def fetch(slug):
    req = urllib.request.Request(f"{SITE}/{slug}/", headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")


def base(path):
    """Drop the WordPress size suffix: photo-300x200.jpg -> photo.jpg"""
    return re.sub(r"-\d+x\d+(?=\.\w+$)", "", path)


def local(path):
    """Find the same file inside public/media. Returns a /media/... URL or None."""
    p = base(path)
    stem, ext = p.rsplit(".", 1)
    cands = [p, stem.replace("-scaled", "") + "." + ext, stem + "-scaled." + ext]
    for c in cands:
        if (MEDIA / c).exists():
            return "/media/" + c
    names = {Path(c).name.lower() for c in cands}
    for f in MEDIA.rglob("*"):
        if f.is_file() and f.name.lower() in names:
            return "/media/" + f.relative_to(MEDIA).as_posix()
    return None


def team_page():
    for slug in SLUGS:
        try:
            return slug, htmllib.unescape(fetch(slug))
        except Exception:
            continue
    sys.exit("Could not open the old Teams page. Is the old site online?")


def main():
    if not MEDIA.is_dir():
        sys.exit("Run this inside aai-web (public/media not found).")
    slug, page = team_page()
    page = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", page)
    imgs = [(m.start(), m.group(1)) for m in IMG.finditer(page)]
    low = page.lower()
    found, spans = {}, []
    for name in sorted(NAMES, key=len, reverse=True):  # longest first so "Swati Mahendra Mohite" wins
        pat = re.compile(r"\s+".join(map(re.escape, name.split())), re.I)
        taken = [m.start() for m in pat.finditer(page)
                 if not any(a <= m.start() < b for a, b in spans)]  # not inside a longer, already placed name
        if not taken:
            continue
        pos = taken[0]
        before = [(p, u) for p, u in imgs if p < pos]
        if not before:
            continue
        # skip logos, icons and backgrounds
        before = [(p, u) for p, u in before if not re.search(r"logo|icon|bg-|banner|title", u, re.I)]
        if not before:
            continue
        spans.append((pos, pos + len(name) + 5))
        found[name] = local(before[-1][1]) or None
        print(f"{name:32} -> {found[name] or 'NOT IN public/media: ' + before[-1][1]}")
    dup = {}
    for n, f in found.items():
        if f:
            dup.setdefault(f, []).append(n)
    for f, ns in dup.items():
        if len(ns) > 1:
            print("WARNING: same photo for", ", ".join(ns), "->", f)
    out = ROOT / "src" / "data" / "teamPhotos.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        "/**\n * Each team member's own photo (matched from the old site's Teams page).\n"
        " * Used in: the team page and leadership cards. Look people up by exact name.\n */\n"
        "export const teamPhotos = " + json.dumps(found, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"\nWrote {out.relative_to(ROOT)} ({sum(1 for v in found.values() if v)} of {len(NAMES)} matched, from /{slug}/)")
    if "--audit" in sys.argv:
        audit()


def audit():
    uses = {}
    for f in (ROOT / "src").rglob("*.js"):
        for m in re.finditer(r"/media/[^\"'`\s)]+\.(?:jpe?g|png|webp)", f.read_text(encoding="utf-8", errors="ignore")):
            uses.setdefault(m.group(0), set()).add(f.relative_to(ROOT).as_posix())
    print("\nPhotos used in 3 or more files (check these are not the 'same image everywhere' problem):")
    for p, fs in sorted(uses.items(), key=lambda x: -len(x[1])):
        if len(fs) >= 3:
            print(f"  {p}  ({len(fs)} files)")


if __name__ == "__main__":
    main()