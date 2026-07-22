# GitaWise

Website for [GitaWise Inc.](https://gitawise.org) — a non-profit organization
registered in Georgia, USA, teaching values from the Bhagavad-gita through
weekly classes for kids, teens, and adults.

Live at **https://gitawise.vercel.app**

## Stack

- [Next.js 16](https://nextjs.org) (App Router, fully static)
- [Tailwind CSS v4](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com) — every push to `main` auto-deploys

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Content

Page content lives in `content/pages/*.json`, originally scraped from the old
Google Sites site with `scripts/scrape.mjs`. Images are in `public/images/`.
Structured data (nav, chapters, bhajans, events) is in `lib/site.ts`.
