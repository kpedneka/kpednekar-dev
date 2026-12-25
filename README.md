# kpednekar.dev

A static site built with Astro. It sends no JavaScript, cookies or analytics to visitors.

## Run it

Needs Node 22.23.4 or newer.

    npm install
    npm run dev      # opens at http://localhost:4321, with boxes where files are missing
    npm run build    # makes the real site in dist/, leaving missing items out

## Change it

| To change | Edit |
| --- | --- |
| Photos, diagrams, videos | `assets/` (names are in its README) |
| Intro, Substack and LinkedIn links | `src/data/site.json` |
| Interests | `src/data/interests.json` |
| A project | its file in `src/content/projects/` |
| Colors and layout | `src/styles/global.css` |

To add a project, copy a file in `src/content/projects/` and rename it. The file name is also the asset name.

Before making this repo public, check `assets/`: original photos can contain the place they were taken.

## Publish it

The site runs on Cloudflare Workers static hosting. Once this repo is connected in the Cloudflare dashboard, every push to `main` rebuilds and publishes the site:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

To publish by hand instead, run `npm run deploy` and sign in to Cloudflare.
