"""Save the media and page text of aaidaycare.org. Needs only Python 3.8+.
Run inside your Next.js project folder:  python download_site.py
Output: public/media/ (images, videos)  content/ (page text)  download-report.txt
"""
import re, sys, html, urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote, quote

SITE = (sys.argv[1] if len(sys.argv) > 1 else "https://aaidaycare.org").rstrip("/")
PAGES = ["", "about-aai", "trustee-message", "admission", "goal", "our-journey", "teams",
         "certificates-awards", "training", "facilities", "children-achievement",
         "our-donars", "our-supporters", "donate", "video-gallery", "gallery-events",
         "media", "activities", "press", "news", "testimonials", "contact-us",
         "our-volunteers", "team/swati-mahendra-mohite", "team/premlata-rupesh-patil",
         "team/vidya-deepak-kharade"]
# First bytes of each allowed type; anything else is rejected.
MAGIC = {".jpg": [b"\xff\xd8\xff"], ".jpeg": [b"\xff\xd8\xff"], ".png": [b"\x89PNG"],
         ".webp": [b"RIFF"], ".gif": [b"GIF8"], ".mp4": [], ".pdf": [b"%PDF"]}
UPLOAD = re.compile(r"""/wp-content/uploads/[^"'<>?#\\)]+?\.(?:jpe?g|png|webp|gif|svg|mp4|pdf)""", re.I)

def get(url):
    req = urllib.request.Request(quote(url, safe=":/?&=%"), headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()

class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out, self.skip = [], 0
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip -= 1
    def handle_data(self, data):
        if not self.skip and data.strip():
            self.out.append(data.strip())

def valid(ext, data):
    if ext == ".mp4":
        return data[4:8] == b"ftyp"
    return any(data.startswith(m) for m in MAGIC[ext])

def main():
    media, content = Path("public/media"), Path("content")
    content.mkdir(parents=True, exist_ok=True)
    found, report = set(), []
    for slug in PAGES:
        try:
            page = get(f"{SITE}/{slug}/" if slug else f"{SITE}/").decode("utf-8", "replace")
        except Exception as e:
            report.append(f"PAGE FAILED /{slug}: {e}")
            continue
        parser = Text()
        parser.feed(page)
        name = slug.replace("/", "-") or "home"
        (content / f"{name}.txt").write_text("\n".join(parser.out), encoding="utf-8")
        found.update(UPLOAD.findall(html.unescape(page.replace("\\/", "/"))))
        print("read", name)

    # Prefer the full-size file over WordPress thumbnails (name-300x200.jpg).
    root = media.resolve()
    done = set()
    for path in sorted(found):
        original = re.sub(r"-\d+x\d+(?=\.\w+$)", "", path)
        for candidate in dict.fromkeys([original, path]):
            if candidate in done:
                break
            rel = unquote(candidate.split("/wp-content/uploads/", 1)[1])
            dest, ext = (root / rel).resolve(), Path(rel).suffix.lower()
            if root not in dest.parents or ext not in MAGIC:
                report.append(f"SKIPPED (check by hand): {candidate}")
                break
            if not dest.exists():
                try:
                    data = get(SITE + candidate)
                except Exception as e:
                    if candidate == path:
                        report.append(f"FAILED {candidate}: {e}")
                    continue
                if not valid(ext, data):
                    report.append(f"REJECTED (content does not match type): {candidate}")
                    break
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(data)
                print("saved", rel)
            done.add(candidate)
            break

    Path("download-report.txt").write_text("\n".join(report), encoding="utf-8")
    print(f"\n{len(done)} files saved, {len(report)} items in download-report.txt")

if __name__ == "__main__":
    main()