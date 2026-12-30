# kimtaehwan.me

[한국어](README.ko.md)

Source of Kim Taehwan’s portfolio site, [kimtaehwan.me](https://kimtaehwan.me): a static [Astro](https://astro.build) site in English (`/`) and Korean (`/ko/`), with a light/dark theme and one-page resume PDFs in both languages.

## Requirements

- [Bun](https://bun.sh) 1.5 (the lockfile is `bun.lock`)
- Google Chrome, only for `bun run assets`

## Commands

| Command | What it does |
| --- | --- |
| `bun install` | Install the pinned dependencies |
| `bun run dev` | Start the dev server at `http://localhost:4321` |
| `bun run build` | Build the static site into `dist/` |
| `bun run preview` | Serve the built `dist/` locally |
| `bun run check` | Type-check the project (`astro check`) |
| `bun run assets` | Regenerate `public/resume-en.pdf`, `public/resume-ko.pdf`, `public/og.png` and `public/apple-touch-icon.png` |

## Where things live

| Path | Contents |
| --- | --- |
| `src/data/site.ts` | Profile, section labels, other work, education, experience, certification, training and the publication |
| `src/data/projects.ts` | The three featured projects and their detail pages |
| `src/data/i18n.ts` | The `Text` type (`{ en, ko }`) and path helpers |
| `src/components/`, `src/layouts/` | Page templates; they read the data files and hold no copy of their own |
| `src/pages/` | Thin routes for each language |
| `scripts/render-assets.ts` | Builds the resume PDFs and the Open Graph image from the same data |
| `public/images/` | Portrait and screenshots from the projects’ public repositories |

Every visible string is a `{ en, ko }` pair in `src/data/`. To change copy, edit it there; the site and the resume both pick it up. After changing anything the resume shows, run `bun run assets` and commit the regenerated PDFs. The script fails if a resume no longer fits on one A4 page.

## Theme and language

The theme follows the system setting until the visitor presses the toggle; the choice is stored in `localStorage` under `theme`. A small inline script in `<head>` sets it before the first paint, so the wrong theme never flashes. The EN/KO switch links to the same page in the other language.

## Deployment

`.github/workflows/deploy.yml` builds with `withastro/action` and publishes with `actions/deploy-pages` on every push to `main`. All actions are pinned to commit SHAs.

One-time setup on GitHub (not done yet):

1. In the repository settings, under **Pages**, set **Source** to **GitHub Actions**.
2. Under **Pages → Custom domain**, enter `kimtaehwan.me`. With Actions publishing, GitHub does not use a `CNAME` file, so the repository has none.
3. At the DNS provider, point the apex domain at GitHub Pages (`A`/`AAAA` records, see [GitHub’s guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)), then enable **Enforce HTTPS**.

## Content and licenses

The portrait is the owner’s own illustration. Project screenshots come from each project’s public repository; the FoodBank POS screens show sample data. This repository has no license file.
