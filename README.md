# GitaWise website

The GitaWise website ([gitawise.org](https://gitawise.org)), built with Next.js and hosted on Vercel.

**Want to change text or photos? Read [EDITING.md](EDITING.md).** No coding needed.

## How publishing works

| Branch | What it is | Who can change it |
| --- | --- | --- |
| `staging` | The review site. Every change here appears on the staging link in about a minute. | The whole team |
| `main` | The live website. | Changes arrive from `staging` through a pull request, merged by a site admin |

To publish staging to the live site: open a pull request from `staging` into `main` on GitHub and merge it.
If something goes wrong, Vercel's **Instant Rollback** restores the previous version in one click.

## Where things live

```
content/site.yaml        Site name, logo, menu, footer, social links, color theme
content/pages/*.yaml     One file per page. home.yaml is the home page; events.yaml is /events
public/images/           All photos and the logo
app/, components/, lib/  Code (developers only)
```

Adding a new file to `content/pages/` creates a new page automatically.

## For developers

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- Next.js 16 with Cache Components. Read `node_modules/next/dist/docs/` before changing framework code (see AGENTS.md).
- Page files are YAML with a list of `sections`. Each section has a `type` (`hero`, `cards`, `split`, `stats`, `gallery`, `banner`, `social`, `contact`); see `lib/content.ts` for every field and `components/sections.tsx` for how each one is drawn.
- Search engines only index the production deployment (`VERCEL_ENV=production`); staging and previews send `noindex`.
- Never commit passwords or API keys. This repository is public. Put secrets in Vercel's Environment Variables.
