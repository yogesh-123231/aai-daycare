# `public/images` Organization

## Rules
- **Folder = Page URL**: Each page's unique images live under `public/images/<route>/` (e.g. `/about/team` -> `public/images/about/team/`, `/programmes/training` -> `public/images/programmes/training/`).
- **`shared/`**: Images used across two or more pages (such as footer backgrounds, common banners, or home/gallery cross-references) are stored once in `public/images/shared/`.
- **`brand/`**: Organization logo and site icons (`public/images/brand/logo.png`).
- **No duplicates**: Every file is stored once; `/gallery` references the same files in `gallery/events/` and `gallery/activities/`.

## Folder Map
| Route / Bucket | Folder |
| --- | --- |
| Brand (logo) | `public/images/brand/` |
| Shared across 2+ pages | `public/images/shared/` |
| Home (`/`) | `public/images/home/` |
| About (`/about`) | `public/images/about/` |
| Our Journey (`/about/journey`) | `public/images/about/journey/` |
| Our Goals (`/about/goals`) | `public/images/about/goals/` |
| Our Team (`/about/team`) | `public/images/about/team/` |
| Trustee Message (`/about/trustee-message`) | `public/images/about/trustee-message/` |
| Certificates & Awards (`/about/awards`) | `public/images/about/awards/` |
| Training (`/programmes/training`) | `public/images/programmes/training/` |
| Facilities (`/programmes/facilities`) | `public/images/programmes/facilities/` |
| Achievements (`/programmes/achievements`) | `public/images/programmes/achievements/` |
| Admission (`/programmes/admission`) | `public/images/programmes/admission/` |
| Donors (`/support/donors`) | `public/images/support/donors/` |
| Supporters (`/support/supporters`) | `public/images/support/supporters/` |
| Gallery Events (`/gallery/events`) | `public/images/gallery/events/` |
| Gallery Activities (`/gallery/activities`) | `public/images/gallery/activities/` |
| Gallery Press (`/gallery/press`) | `public/images/gallery/press/` |
| Gallery Videos (`/gallery/videos`) | `public/images/gallery/videos/` |
