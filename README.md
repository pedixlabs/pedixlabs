# PedixLabs website

Free early screening for autism and dyslexia, for every child in India.

> PedixLabs is a screening aid, not a diagnosis. Only a qualified clinician can diagnose autism or dyslexia.

A static site with no framework and no dependencies. A ~70-line Node script (`build.mjs`) joins the source parts into `dist/`, which Vercel serves.

## Deploy on Vercel

**From GitHub (recommended)**

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Leave the settings as they are. `vercel.json` already sets:
   - Framework preset: none
   - Build command: `node build.mjs`
   - Output directory: `dist`
4. Click **Deploy**. Every push to `main` redeploys; pull requests get preview links.

**From your computer**

```bash
npm i -g vercel
vercel          # first deploy (preview)
vercel --prod   # production
```

To use your own domain, open the project in Vercel → **Settings → Domains**.

## Run locally

Needs Node 18 or newer. Nothing to install.

```bash
npm run dev      # builds, then serves http://localhost:3000
npm run build    # builds dist/ only
npm run build:single   # also writes dist/pedixlabs-single.html (whole site in one file)
```

Edit files in `src/`, then run `npm run dev` again to see changes.

## Structure

```
.
├── build.mjs                  # build: includes HTML, joins CSS and JS, hashes asset names
├── vercel.json                # Vercel build settings, caching and security headers
├── package.json
├── public/                    # copied as-is to dist/
│   ├── favicon.svg            # Pedi
│   └── images/                # put consented camp photos here
├── scripts/serve.mjs          # local preview server
└── src/
    ├── index.html             # page shell: <head> and the include list
    ├── partials/
    │   ├── header.html        # logo, menu, search button, EN/हि toggle
    │   ├── footer.html
    │   └── search.html        # Ctrl K search dialog
    ├── pages/                 # one file per menu item
    │   ├── home.html
    │   ├── research.html
    │   ├── us.html
    │   ├── events.html
    │   ├── policy.html
    │   └── commitments.html
    ├── styles/                # joined in this order
    │   ├── 01-base.css        # colour tokens, type, bands
    │   ├── 02-header-buttons.css
    │   ├── 03-layout.css      # hero, stats, grids, cards
    │   ├── 04-photos.css      # photo panels, ticks, peach panel
    │   ├── 05-crew-call.css   # swarm crew, video-call demo
    │   ├── 06-path-gallery.css
    │   ├── 07-research.css    # maps, model cards, paper
    │   ├── 08-pages.css       # schedule, policies, gates, forms, footer
    │   └── 09-responsive.css  # breakpoints (keep last)
    └── scripts/               # joined in this order, sharing one scope
        ├── 00-config.js       # PHOTO_SRC: real camp photos
        ├── 01-core.js         # colours, icons
        ├── 02-characters.js   # Pedi and the shape crew
        ├── 03-scenes.js       # illustrated camp scenes
        ├── 04-decor.js        # confetti, crew cards, result meter
        ├── 05-hero.js         # hero tablet with live overlays
        ├── 06-call-demo.js    # EN/HI strings and the video-call demo
        ├── 07-path-gallery.js # screening path, gallery captions
        ├── 08-system-map.js   # Research: system map
        ├── 09-signal-map.js   # Research: signal map (simulated)
        ├── 10-learning-map.js # Research: per-camp learning map
        ├── 11-research-content.js  # lifecycle, model cards, limitations, publish table
        ├── 12-policies.js     # all policy text
        └── 13-app.js          # forms, hash routing, site search
```

The site is one page with hash routing (`/#research`, `/#map-fl`, `/#pol-consent`). That keeps every link working on any static host.

## Common edits

| To change | Edit |
|---|---|
| Camp photos | Add the file to `public/images/`, then set `PHOTO_SRC.camp = '/images/camp.jpg'` in `src/scripts/00-config.js`. Scene names: `parent`, `camp`, `balloon`, `reading`, `consent`, `results`. |
| Gallery captions | `PHOTOS` in `src/scripts/07-path-gallery.js` |
| Model card specs | `MCD` in `src/scripts/11-research-content.js` |
| System map text | `N` in `src/scripts/08-system-map.js` |
| Policies | `POL` in `src/scripts/12-policies.js` |
| Limitations | `LIM` in `src/scripts/11-research-content.js` |
| Hindi and English text | `T` (interface) and `C` (Pedi's call lines) in `src/scripts/06-call-demo.js` |
| Colours | CSS variables at the top of `src/styles/01-base.css` (`--o5` is the main orange) |
| Page sections | the matching file in `src/pages/` |

To add a new script or stylesheet, give it a number so it sorts into the right place. Scripts run in file-name order, so a file can use anything defined in a lower-numbered file.

## Still to do before launch

- Real camp photos, taken with families' written consent.
- `hello@pedixlabs.org` is a placeholder, and the forms don't send yet. Connect them to a form service or a Vercel serverless function.
- Model results (sensitivity, specificity, AUC) are pending until the clinical evaluation is done.
- How long results are kept, and how a parent can withdraw consent after a camp.
- Policies are drafts for legal review.

## Notes

- The video-call demo uses the browser's speech voice for now. It will be replaced by our speech-to-speech model. It saves nothing.
- `vercel.json` allows camera and microphone for this site only, ready for real sessions later.
- The hero tablet, signal map and learning map show simulated data and say so on the page.
