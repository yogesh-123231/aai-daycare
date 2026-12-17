# Bug sheet fixes (Aai_Day_care_Bug_sheet.xlsx)

## Video (main bug)
- `ui/ResponsiveEmbed.js`: box height now comes from `padding-top` (16:9 = 56.25%) and the child gets explicit
  `position:absolute; width/height:100%` inline. No longer depends on CSS `aspect-ratio` + `h-full`, which
  some phone browsers resolve to a small box in the top-left corner.
- `ui/YouTubePlayer.js`: iframe gets `width/height="100%"` and a referrer policy; the thumbnail `<img>` now fills
  the card (`h-full w-full object-cover`) instead of using its natural size.
- `ui/VideoModal.js`: removed `backdrop-blur` from the dialog that holds the iframe (blur layers can mis-size
  embedded players on mobile) and capped the box at the screen width.
- Removed unused `ui/useVideoFrame.js`.
- Row 1: `home/WelcomeVideoModal.js` now opens and plays on every page load / refresh of Home
  (it used to show once per tab session). It does not repeat when moving between pages inside the site.
  Autoplay with sound is blocked by phones, so it falls back to muted with a "Tap to unmute" button.

## Font sizes (rows 2-48)
New exact-size utilities in `globals.css`: `fs-14-4`, `fs-15`, `fs-16`, `fs-17`, `fs-18`, `fs-44`
(`fs-44` is 44px from 640px up, 36px on phones).
- Home: FactsStrip (44 / 16 / 18), Services, Products, Testimonials ("Families who trust" 44), FAQ
  (eyebrow 14.4, cards 17, questions 18, answers 15), Leadership / CTA (44, 14.4, 18).
- Shared: `SectionTitle` text 18 (optional `textClassName`), `BodyText` 18, `PageIntro` 18, `PageHeader` 18.
- Tag pills ("Who we are", "Our promise", "Recognition", "Skills for life", "What we offer", "Their milestones",
  "Our donors", testimonials tag) 14.4; Team "We are Aai" 14.4.
- Goals intro 17, About / Goals paragraphs 18, `/support` "Donate now" and "Give monthly" buttons 17.
- About stats (68, 12, 32, 2010): larger numbers, aligned columns, 18px labels.

## Open questions for the trust / tester
- Row 11 "Our supporters real or dummy": the four logos (HIKAL, JSW Steel, Reliance, Camlin) are real files in
  `public/images/shared/`. Confirm the trust has permission to show them.
- Row 49 URL `/support/donatee` has a typo; the real page is `/support/donate` (buttons fixed on `/support`).
- Row "UI alignment issue" (About page) has no detail; the stat strip alignment was fixed. Please re-check.
