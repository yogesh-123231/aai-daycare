# Aai Day Care website

Next.js (App Router, JavaScript), Tailwind CSS v4, Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Where things are

| Folder | Holds |
|---|---|
| `src/app/` | Pages. Each folder is a URL. `page.js` only arranges components. |
| `src/components/layout/` | Navbar, menus, footer |
| `src/components/home/` | One file per Home page section |
| `src/components/motion/` | Shared animations |
| `src/components/ui/` | Pieces used by more than one section |
| `src/data/` | Text, menu links and photo paths |
| `src/lib/` | Small helper functions |
| `public/media/` | Photos and videos from the old site (keep paths unchanged) |

## Building a page (example: `/about/team`)

1. Put its text in `src/data/about.js`.
2. Make its sections in `src/components/about/`, for example `TeamGrid.js`.
3. In `src/app/about/team/page.js`, replace `PagePlaceholder` with those sections.

A new URL also needs an entry in `src/data/navigation.js`.

## Conventions

- Component files: `PascalCase.js`. URL folders: `lowercase-with-dashes`.
- Every file starts with a comment saying what it is and where it is used.
- Add `"use client"` only to components that use state, effects or animation hooks.
- A component used by one section stays in that section's folder; shared ones move to `ui/`.

## Before launch

Confirm facts, phone numbers and any bank or UPI details with the trust. Never copy payment details from the old website.
