# Bikash Sah — Portfolio

Personal portfolio of Bikash Sah, youth leader and community development practitioner from Janakpur, Nepal.
Built with Next.js as a fully static site (illustrated scroll journey, scrapbook gallery, paper-and-ink design).

Designed & developed by [Aashish Shah](https://aashishshah.com.np).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

## Editing content

- All text lives in `src/data/content.ts`.
- Journey drawings are in `src/components/journey/art.tsx`.
- Colours are the CSS variables at the top of `src/app/globals.css`.

## Photos

Photos are pre-compressed WebP files in `public/photos/` (480, 960 and 1600 px wide).
To add or re-import photos from a folder of originals:

```bash
node scripts/import-photos.mjs "<folder of original photos>"
```

This rewrites `public/photos/` and `src/data/photos.json`. Originals are never committed.

## Deploy (Vercel)

The site is a static export (`output: "export"`), so Vercel serves plain files from its CDN:
no serverless functions and no Image Optimization usage. Import the repo on Vercel; no settings needed.
