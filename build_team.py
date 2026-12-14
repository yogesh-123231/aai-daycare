"""Build the two remaining pages: About > Our team and About > Testimonials.

Put this file inside the aai-web folder and run:   python build_team.py
Needs build_pages.py to have been run first (it makes PageHeader, PageIntro, PhotoGrid).
It never touches the Home page. It only replaces a page that still shows the placeholder.
"""
import html, json, re, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, MEDIA = ROOT / "src", ROOT / "public" / "media"
SITE = (sys.argv[1] if len(sys.argv) > 1 else "https://aaidaycare.org").rstrip("/")
IMG = (".jpg", ".jpeg", ".png", ".webp")
BAD = re.compile(r"casino|slot|betting|gambl|poker|jackpot|viagra|loan|porn", re.I)

LEADERS = [  # confirm names, roles and photos with the trust
    ("Swati Mahendra Mohite", "Founder and Working Chairman", "/media/2026/01/swati-e1769056610346.webp"),
    ("Premlata Rupesh Patil", "President and Principal", ""),
    ("Vidya Deepak Kharade", "Vocational In-charge", ""),
]
STAFF_FOLDERS = ["2021/05", "2025/08"]


def header(*lines):
    return "/**\n" + "".join(f" * {l}\n" for l in lines) + " */\n"


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    print("wrote", path.relative_to(ROOT).as_posix())


def fetch(slug):
    req = urllib.request.Request(f"{SITE}/{slug}/", headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")


def quotes():
    for slug in ("testimonials", "testimonial", "parents-testimonials", "reviews"):
        try:
            text = fetch(slug)
        except Exception:
            continue
        text = re.sub(r"(?is)<(script|style|nav|header|footer)\b.*?</\1>", " ", text)
        paras = [html.unescape(re.sub(r"<[^>]+>", " ", p)) for p in re.findall(r"(?is)<p\b[^>]*>(.*?)</p>", text)]
        paras = [" ".join(p.split()) for p in paras]
        found = [p for p in paras if 60 <= len(p) <= 700 and not BAD.search(p)]
        if found:
            print("read   ", slug, f"({len(found)} paragraphs)")
            return list(dict.fromkeys(found))
    print("no testimonials page found on the old site; the page will say so until you add quotes")
    return []


def page(route, body, imports):
    path = SRC / "app" / route / "page.js"
    if path.exists() and "PagePlaceholder" not in path.read_text(encoding="utf-8"):
        print("kept  ", route, "(already edited)")
        return
    name = "".join(w.title() for w in re.split(r"[/-]", route)) + "Page"
    title = "Our team" if "team" in route else "Testimonials"
    sub = ("The people who care for and teach our children." if "team" in route
           else "What families say about Aai.")
    write(path, header(f"{title} page (URL: /{route}). Only arranges components.", "Text and photos: src/data/people.js")
          + 'import PageHeader from "@/components/ui/PageHeader";\n' + imports
          + f'\nexport const metadata = {{ title: "{title}" }};\n\nexport default function {name}() {{\n'
          + f'  return (\n    <>\n      <PageHeader title="{title}" sub="{sub}" />\n{body}    </>\n  );\n}}\n')


TEAM_GRID = header("Leadership cards (photo or initials, name, role).", "Used in: src/app/about/team/page.js") + '''
import Image from "next/image";

export default function TeamGrid({ people }) {
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
        {people.map(({ name, role, photo }) => (
          <li key={name} className="rounded-2xl border border-violet/15 bg-white p-6 text-center shadow-sm">
            <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full bg-mist">
              {photo ? (
                <Image src={photo} alt={name} fill sizes="160px" className="object-cover object-top" />
              ) : (
                <span className="flex h-full items-center justify-center font-heading text-5xl font-bold text-violet">
                  {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
              )}
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-violet">{name}</h2>
            <p className="mt-1">{role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
'''

QUOTE_LIST = header("List of testimonial quotes.", "Used in: src/app/about/testimonials/page.js") + '''
export default function QuoteList({ quotes }) {
  if (!quotes.length) return <p className="wrap py-16 text-center">Testimonials will be added soon.</p>;
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] md:grid-cols-2">
        {quotes.map((q) => (
          <li key={q} className="rounded-2xl border border-violet/15 bg-mist p-6">
            <blockquote className="text-lg leading-relaxed">{q}</blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
'''


def main():
    if not (SRC / "components" / "gallery" / "PhotoGrid.js").exists():
        sys.exit("Stop: run build_pages.py first.")
    staff = []
    for f in STAFF_FOLDERS:
        d = MEDIA / f
        if d.is_dir():
            staff += sorted("/media/" + p.relative_to(MEDIA).as_posix() for p in d.iterdir() if p.suffix.lower() in IMG)
    q = quotes()
    people = [{"name": n, "role": r, "photo": p} for n, r, p in LEADERS]
    write(SRC / "data" / "people.js", header("Leadership, staff photos and testimonial quotes.", "Used in: about/team and about/testimonials. Edit freely.")
          + f"\nexport const leaders = {json.dumps(people, indent=2, ensure_ascii=False)};\n"
          + f"\nexport const staffPhotos = {json.dumps(staff, indent=2)};\n"
          + f"\nexport const quotes = {json.dumps(q, indent=2, ensure_ascii=False)};\n")
    write(SRC / "components" / "about" / "TeamGrid.js", TEAM_GRID)
    write(SRC / "components" / "about" / "QuoteList.js", QUOTE_LIST)
    page("about/team", '      <TeamGrid people={leaders} />\n      <PhotoGrid photos={staffPhotos} label="Our staff" />\n',
         'import TeamGrid from "@/components/about/TeamGrid";\nimport PhotoGrid from "@/components/gallery/PhotoGrid";\nimport { leaders, staffPhotos } from "@/data/people";\n')
    page("about/testimonials", "      <QuoteList quotes={quotes} />\n",
         'import QuoteList from "@/components/about/QuoteList";\nimport { quotes } from "@/data/people";\n')
    print(f"\nTeam: {len(LEADERS)} leaders, {len(staff)} staff photos. Testimonials: {len(q)}. Home page not changed.")


if __name__ == "__main__":
    main()