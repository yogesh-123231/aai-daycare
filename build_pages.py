"""Add the old site's photos and videos to the new inner pages.

Put this file inside the aai-web folder and run:   python build_pages.py
It reads each old page, notes which files it used, and matches them to public/media/.
It never touches the Home page (app/page.js, components/home, data/home.js).
Only pages that still show "coming soon" are replaced, so your own edits are safe.
"""
import html, json, re, sys, urllib.request
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent
SRC, MEDIA = ROOT / "src", ROOT / "public" / "media"
SITE = (sys.argv[1] if len(sys.argv) > 1 else "https://aaidaycare.org").rstrip("/")

# new page: (old page, key in data/media.js, title)
PAGES = {
    "about": ("about-aai", "about", "About us"),
    "about/trustee-message": ("trustee-message", "trustee", "Trustee message"),
    "about/journey": ("our-journey", "journey", "Our journey"),
    "about/awards": ("certificates-awards", "awards", "Awards"),
    "programmes/training": ("training", "training", "Training"),
    "programmes/facilities": ("facilities", "facilities", "Facilities"),
    "programmes/achievements": ("children-achievement", "achievements", "Achievements"),
    "programmes/admission": ("admission", "admission", "Admission"),
    "support/donors": ("our-donars", "donors", "Our donors"),
    "support/supporters": ("our-supporters", "supporters", "Supporters"),
    "gallery/events": ("gallery-events", "events", "Events"),
    "gallery/activities": ("activities", "activities", "Activities"),
    "gallery/press": ("press", "press", "Press"),
}

CONTENT = {
 "about": {"sub": "A home, a school and a workshop for children with intellectual disabilities in Pen, Raigad.",
  "paras": ["Aai Day Care Sanstha is a residential vocational training centre at Ramwadi, Pen. It was founded by Swati Mahendra Mohite and began in her own home. The trust was registered in 2010, started by seven parents who wanted their children to become more independent.",
            "Donors have given land, a house, a plot, construction help and vehicles. The hostel has room for 40 students. Teaching still happens inside the hostel, so the trust needs a separate school building."],
  "items": []},
 "about/trustee-message": {"sub": "Words from our founder.",
  "paras": ["In 1993 Swati Mohite's daughter Chaitali was diagnosed with cerebral palsy. This led her to study special education, and she began caring for other children as well.",
            "Today our students make lamps, candles and jewellery. What they earn goes into their own bank accounts."], "items": []},
 "about/goals": {"sub": "What we work towards for every child.", "paras": [],
  "items": [("Vocational skills","Training that leads to work and income."),("Social awareness and inclusion","Helping society welcome our children."),("Guidance for parents","Advice and support for families."),("Daily living skills","Eating, dressing, travelling and managing a routine.")]},
 "about/journey": {"sub": "How Aai grew.", "paras": ["We began with door-to-door surveys in nearby villages and meetings with parents, to find children who had no school to go to."], "items": []},
 "about/awards": {"sub": "Recognition for our work.", "paras": ["Aai Day Care received the Madhavrao Gore Seva Gaurav Award in 2024. Certificates and award photos are below."], "items": []},
 "programmes": {"sub": "Learning, therapy and work training, step by step.", "paras": ["Each child joins a class that suits their age and ability, and moves forward at their own pace. Every child has an Individual Education Program, reviewed every three months."],
  "items": [("Training","Six class levels, from pre-primary to vocational work."),("Facilities","Classrooms, therapy rooms and a hostel."),("Achievements","What our children make and win."),("Admission","How to enrol your child.")]},
 "programmes/training": {"sub": "From first lessons to earning.", "paras": [],
  "items": [("Class 1: Pre-primary","Daily habits, play and movement."),("Class 2: Primary","Basic reading, numbers and social skills."),("Class 3: Pre-vocational","Hand skills and routines, with NIOS study."),("Class 4: Pre-vocational","More practice in hand skills."),("Class 5: Vocational","Candles, lamps, files, bags and jewellery."),("Class 6: SWAYAM project","Practice at earning and living independently."),("Exhibition stall","Children sell their own work.")]},
 "programmes/facilities": {"sub": "Care and learning under one roof.", "paras": [],
  "items": [("Classrooms","Bright rooms for each level."),("Therapy rooms","Speech and occupational therapy."),("Sensory play and recreation","Space to play and unwind."),("Hostel","Residential care for 40 students."),("Health","Free medical check-ups and medicine."),("Computer education","Basic computer skills.")]},
 "programmes/achievements": {"sub": "What our children make in a year (approximate).", "paras": [],
  "items": [("40,000","candles"),("850","cardboard files"),("10,000+","Ganesh mushak"),("70,000","painted Diwali diyas"),("5,500","earthen lamps"),("1,200","cloth bags")]},
 "programmes/admission": {"sub": "Three simple steps. We are with you through each one.", "paras": ["After the assessment we observe your child, visit your home and write an Individual Education Program. Parents attend all meetings."],
  "items": [("Call or visit us","We talk about your child and what you hope for."),("Bring the reports","Civil Surgeon's medical certificate, psychologist's report and IQ certificate."),("Assessment","Our special educator meets your child and plans their learning."),("Papers to bring","Birth certificate, proof of residence, copy of the child's Aadhaar and a parent's PAN.")]},
 "support": {"sub": "Every gift reaches a child.", "paras": ["Your support pays for teachers, therapies, meals, transport and learning materials."],
  "items": [("Donate","One-time or monthly gifts."),("Our donors","People who have helped us grow."),("Supporters","Companies that stand with us."),("Volunteer","Give your time and skills.")]},
 "support/donate": {"sub": "Ways to give.", "paras": ["To donate, please call us or visit. We will share the trust's official payment details directly."],
  "items": [("Give once","Help with a need that cannot wait."),("Give monthly","Steady support for staff and meals."),("Sponsor a child","Cover a child's learning and therapy."),("Give materials","Raw materials, kitchen supplies and learning aids.")]},
 "support/donors": {"sub": "Thank you to everyone who has given.", "paras": [], "items": []},
 "support/supporters": {"sub": "Companies and organisations that support Aai.", "paras": ["HIKAL, JSW Steel, Uttam Galva Steel, Reliance Industries, Camlin and Navjeevan Global Health Center."], "items": []},
 "support/volunteer": {"sub": "Give your time to a child.", "paras": ["You can teach a skill, help at an event, or help our children sell what they make. Call us and we will find a role that suits you."], "items": []},
 "gallery": {"sub": "Moments from Aai.", "paras": [], "items": []},
 "gallery/events": {"sub": "Festivals and celebrations.", "paras": [], "items": []},
 "gallery/activities": {"sub": "Learning and making, every day.", "paras": [], "items": []},
 "gallery/videos": {"sub": "Watch life at Aai.", "paras": [], "items": []},
 "gallery/press": {"sub": "Aai in the news.", "paras": [], "items": []},
 "products": {"sub": "Made by our children. Message us on WhatsApp to order.", "paras": [], "items": []},
 "contact": {"sub": "We would love to hear from you.", "paras": [], "items": []},
}

EXTRA = ["", "video-gallery", "news", "contact-us"]  # read to find shared images and videos

UPLOAD = re.compile(r"""/wp-content/uploads/([^"'<>?#\\)\s,]+?\.(?:jpe?g|png|webp|gif|mp4))""", re.I)
YOUTUBE = re.compile(r"(?:youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=)|youtu\.be/)([\w-]{11})")
# Never shown: logos, icons, backgrounds and the unverified payment QR code.
SKIP = re.compile(r"logo|icon|bg-|-bg|crpn-|cls-bottom|right\.png|hsl-|2026/01/A-3", re.I)


def fetch(slug):
    url = f"{SITE}/{slug}/" if slug else f"{SITE}/"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        text = r.read().decode("utf-8", "replace")
    return html.unescape(text.replace("\\/", "/"))


def local(rel):
    """Return the /media/... path of the downloaded file, preferring the full-size one."""
    rel = unquote(rel)
    for name in (re.sub(r"-\d+x\d+(?=\.\w+$)", "", rel), rel):
        if ".." not in name and (MEDIA / name).is_file():
            return None if SKIP.search(name) else f"/media/{name}"
    return None


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    print("wrote", path.relative_to(ROOT).as_posix())


def header(*lines):
    return "/**\n" + "".join(f" * {l}\n" for l in lines) + " */\n"


PAGE_HEADER = header("Title banner at the top of an inner page.", "Used in: inner page.js files") + '''
export default function PageHeader({ title, sub }) {
  return (
    <header className="bg-mist py-[clamp(2.5rem,8svh,6rem)] text-center">
      <div className="wrap">
        <h1 className="heading">{title}</h1>
        {sub && <p className="mx-auto mt-4 max-w-[40em] text-lg">{sub}</p>}
      </div>
    </header>
  );
}
'''

PHOTO_GRID = header("Photo grid; click a photo to view it large.", "Used in: gallery, about, programmes and support pages", "Photo lists: src/data/media.js") + '''"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function PhotoGrid({ photos, label, fit = "cover" }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);

  if (!photos?.length) return <p className="wrap py-16 text-center">Photos will be added soon.</p>;

  const show = (i) => {
    setIndex((i + photos.length) % photos.length);
    if (!dialog.current.open) dialog.current.showModal();
  };
  const button = "rounded-full bg-white px-5 py-2 font-semibold text-violet";
  const current = photos[index] ?? photos[0];

  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid grid-cols-2 gap-[clamp(0.5rem,1.4vw,1.25rem)] md:grid-cols-3 lg:grid-cols-4">
        {photos.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => show(i)}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-mist"
            >
              <Image
                src={src}
                alt={`${label} photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className={`transition duration-500 group-hover:scale-105 ${fit === "contain" ? "object-contain p-3" : "object-cover"}`}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${label} photo viewer`}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") show(index - 1);
          if (e.key === "ArrowRight") show(index + 1);
        }}
        className="m-auto w-[92vw] max-w-none bg-transparent backdrop:bg-black/85"
      >
        <div className="relative h-[78svh]">
          <Image src={current} alt={`${label} photo ${index + 1}`} fill sizes="92vw" className="object-contain" />
        </div>
        <div className="mt-3 flex justify-center gap-3">
          <button type="button" onClick={() => show(index - 1)} className={button}>Previous</button>
          <button type="button" onClick={() => dialog.current.close()} className={button}>Close</button>
          <button type="button" onClick={() => show(index + 1)} className={button}>Next</button>
        </div>
      </dialog>
    </section>
  );
}
'''

VIDEO_GRID = header("Uploaded videos and YouTube videos.", "Used in: src/app/gallery/videos/page.js", "Video lists: src/data/media.js") + '''
export default function VideoGrid({ files, youtube }) {
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
        {youtube.map((id) => (
          <li key={id} className="aspect-video overflow-hidden rounded-2xl bg-mist">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title="Aai Day Care video"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              className="h-full w-full"
            />
          </li>
        ))}
        {files.map((src) => (
          <li key={src} className="aspect-video overflow-hidden rounded-2xl bg-black">
            <video src={src} controls preload="metadata" className="h-full w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
'''


PAGE_INTRO = header("Paragraphs and point cards at the top of an inner page.", "Used in: inner page.js files", "Text lives in: src/data/pages.js") + '''
export default function PageIntro({ paras = [], items = [] }) {
  if (!paras.length && !items.length) return null;
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      {paras.map((p) => (
        <p key={p} className="mx-auto mb-4 max-w-[46em] text-lg leading-relaxed">{p}</p>
      ))}
      {items.length > 0 && (
        <ul className="mt-8 grid gap-[clamp(0.75rem,1.6vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-violet/15 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-violet">{title}</h2>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
'''

CONTACT = '''
export default function ContactBody() {
  const rows = [
    ["Address", "Government Polytechnical College Road, near Panchayat Samiti, Ramwadi, Pen, Dist. Raigad 402107"],
    ["Phone", "97666 28593, 79779 16049, 90045 89001"],
    ["Email", "aaidaycare@gmail.com"],
  ];
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <dl className="mx-auto grid max-w-[46em] gap-4">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-violet/15 bg-white p-6">
            <dt className="font-heading font-bold text-violet">{k}</dt>
            <dd className="mt-1 text-lg">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
'''


def page(route, title, imports, body):
    path = SRC / "app" / route / "page.js"
    if path.exists() and "PagePlaceholder" not in path.read_text(encoding="utf-8"):
        print("kept  ", path.relative_to(ROOT).as_posix(), "(already edited)")
        return
    name = "".join(w.title() for w in re.split(r"[/-]", route)) + "Page"
    write(path, header(f"{title} page (URL: /{route}). Only arranges components.", "Photo lists: src/data/media.js")
          + 'import PageHeader from "@/components/ui/PageHeader";\nimport PageIntro from "@/components/ui/PageIntro";\nimport { pageText } from "@/data/pages";\n' + imports
          + f'\nexport const metadata = {{ title: "{title}" }};\n\nexport default function {name}() {{\n'
          + f'  return (\n    <>\n      <PageHeader title="{title}" sub={{pageText["{route}"].sub}} />\n      <PageIntro paras={{pageText["{route}"].paras}} items={{pageText["{route}"].items}} />\n{body}    </>\n  );\n}}\n')


def main():
    if not (ROOT / "package.json").exists() or not MEDIA.is_dir():
        sys.exit("Stop: put this file inside the aai-web folder (public/media must be there).")
    if not (SRC / "components" / "ui").is_dir():
        sys.exit("Stop: run apply_structure.py first.")

    pages = {}
    for slug in [old for old, _, _ in PAGES.values()] + EXTRA:
        try:
            pages[slug] = fetch(slug)
            print("read  ", slug or "home")
        except Exception as e:
            print("FAILED", slug or "home", e)
    missing = [old for old, _, _ in PAGES.values() if old not in pages]
    if missing:
        sys.exit(f"Stop: could not read {', '.join(missing)}. Nothing was changed. Try again.")

    found = {slug: list(dict.fromkeys(filter(None, map(local, UPLOAD.findall(text))))) for slug, text in pages.items()}
    # A file on 6 or more pages belongs to the header or footer, not to one page.
    count = {}
    for files in found.values():
        for f in files:
            count[f] = count.get(f, 0) + 1
    found = {s: [f for f in files if count[f] < 6] for s, files in found.items()}

    data = {key: [f for f in found[old] if not f.lower().endswith(".mp4")] for old, key, _ in PAGES.values()}
    videos = sorted("/media/" + p.relative_to(MEDIA).as_posix() for p in MEDIA.rglob("*.mp4"))
    youtube = list(dict.fromkeys(i for s in ("video-gallery", "news") for i in YOUTUBE.findall(pages.get(s, ""))))

    out = header("Photos and videos for the inner pages, grouped as on the old site.",
                 "Generated by build_pages.py. Delete or reorder lines freely.")
    for key, files in data.items():
        out += f"\nexport const {key}Photos = {json.dumps(files, indent=2)};\n"
    out += f"\nexport const videoFiles = {json.dumps(videos, indent=2)};\n"
    out += f"\nexport const youtubeIds = {json.dumps(youtube, indent=2)};\n"
    media_js = SRC / "data" / "media.js"
    if media_js.exists():
        (ROOT / "media.js.backup").write_text(media_js.read_text(encoding="utf-8"), encoding="utf-8")
    write(media_js, out)

    write(SRC / "data" / "pages.js", header("Page titles and text for the inner pages.", "Used in: every inner page.js. Edit the wording here.")
          + "\nexport const pageText = " + json.dumps({k: {**v, "items": [list(i) for i in v["items"]]} for k, v in CONTENT.items()}, indent=2, ensure_ascii=False) + ";\n")
    write(SRC / "components" / "ui" / "PageIntro.js", PAGE_INTRO)
    write(SRC / "components" / "ui" / "ContactBody.js", CONTACT)
    write(SRC / "components" / "ui" / "PageHeader.js", PAGE_HEADER)
    write(SRC / "components" / "gallery" / "PhotoGrid.js", PHOTO_GRID)
    write(SRC / "components" / "gallery" / "VideoGrid.js", VIDEO_GRID)

    grid = 'import PhotoGrid from "@/components/gallery/PhotoGrid";\n'
    for route, (_, key, title) in PAGES.items():
        fit = ' fit="contain"' if key in ("awards", "press", "supporters", "donors") else ""
        page(route, title, grid + f'import {{ {key}Photos }} from "@/data/media";\n',
             f'      <PhotoGrid photos={{{key}Photos}} label="{title}"{fit} />\n')
    page("gallery", "Gallery", grid + 'import { activitiesPhotos, eventsPhotos } from "@/data/media";\n',
         '      <PhotoGrid photos={[...new Set([...eventsPhotos, ...activitiesPhotos])]} label="Gallery" />\n')
    page("gallery/videos", "Videos",
         'import VideoGrid from "@/components/gallery/VideoGrid";\nimport { videoFiles, youtubeIds } from "@/data/media";\n',
         '      <VideoGrid files={videoFiles} youtube={youtubeIds} />\n')

    for route, title in [("about/goals","Our goals"),("programmes","Programmes"),("support","Support us"),
                         ("support/donate","Donate"),("support/volunteer","Volunteer"),("products","Products")]:
        page(route, title, "", "")
    page("contact", "Contact us", 'import ContactBody from "@/components/ui/ContactBody";\n', "      <ContactBody />\n")

    print("\nFiles per page:")
    for key, files in data.items():
        print(f"  {key:14}{len(files)}")
    print(f"  {'videos':14}{len(videos)} files, {len(youtube)} YouTube")
    print("\nDone. Home page not changed. Now run: npm run dev")


if __name__ == "__main__":
    main()