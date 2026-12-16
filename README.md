# williangiacomelli.dev.br

My portfolio: [williangiacomelli.dev.br](https://williangiacomelli.dev.br), in English at `/` and in Portuguese at `/pt/`.

Static site built with [Astro](https://astro.build) and TypeScript. Plain JavaScript only where the page needs it: editor tabs, current section, skills filter, theme, mobile menu and the contact form, which opens WhatsApp or email with the message ready. The only thing stored is the chosen theme, in the browser.

Motion uses the platform, with no library: CSS scroll-driven animations and View Transitions. Browsers without them, visitors who prefer reduced motion and pages without JavaScript get the same content, at rest.

## Run

Needs Node 24.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types, tests, build and checks on the built site
npm run preview  # serves the built site
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/site.ts` | Contact details, links and analytics ID |
| `src/content/en.ts`, `pt.ts` | All texts. Both follow the same type, so a missing translation breaks the build |
| `src/content/skills.ts` | Skills and where each one was used |
| `src/components/` | One component per section, with its own styles and script |
| `src/styles/theme.css` | Every color, for the dark theme (default) and the light one |
| `src/lib/` | Message, text and date helpers, covered by `tests/`, and the line that slides between tabs and sections |
| `scripts/check-dist.mjs` | Anchors, files, images and terms on the built site. `--external` also requests outside links |
| `public/cv/` | Résumés |

## Publish

Every push to `main` runs `npm run check` and publishes to GitHub Pages.
