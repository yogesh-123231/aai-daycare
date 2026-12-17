# How to Add a Blog Post

1. Open `src/data/blog.example.json` and copy one post object into `src/data/blog.json`.
2. Put your photos in `public/images/blog/<slug>/` (for example `public/images/blog/dahi-handi-at-aai/cover.jpg`).
3. Keep the `slug` unique, using only lowercase letters, numbers, and hyphens (`-`).
4. Use the date format `YYYY-MM-DD`.
5. Set `"published": false` to hide a post as a draft, or delete the object from `blog.json` to remove it.
6. Push your changes to GitHub so Vercel redeploys automatically.
