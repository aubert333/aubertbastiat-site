# aubertbastiat.com

The website for Aubert Bastiat, built with [Eleventy](https://www.11ty.dev/) and hosted on Cloudflare Pages.
Every push to `main` deploys automatically.

## Editing (for Aubert, Claude, or ChatGPT)

Most edits are plain text in `src/`:

| What | Where |
|---|---|
| Homepage | `src/index.njk` |
| Work With Me (path chooser) | `src/work-with-me.njk` |
| Stronghold Private (1:1 men) | `src/stronghold-private.njk` |
| Sacred Reunion (1:1 women) | `src/sacred-reunion.njk` |
| The Stronghold (men's group) | `src/stronghold.njk` |
| Marriage Architecture (couples) | `src/marriage-architecture.njk` |
| Speaking & Media / Invite Aubert | `src/contact.njk` |
| My Story & House of Kaizen | `src/house-of-kaizen.njk` |
| Menu, application links, site name | `src/_data/site.json` |
| The four offer cards | `src/_data/offers.json` |
| Testimonials | `src/_data/testimonials.json` |
| Header / footer | `src/_includes/partials/` |
| Colors, fonts, layout | `src/static/css/main.css` |
| Images (WebP, sized 640/960/1600) | `src/static/img/` |

Pages not yet redesigned (About, Media, Events, Quiz, Free Guide, Store) are served unchanged from `legacy/`.

## Run locally

```
npm install
npm start      # preview at http://localhost:8080
npm run build  # writes the site to _site/
```

## Cloudflare Pages settings

- Build command: `npm run build`
- Build output directory: `_site`
- Node version: 20 or newer
