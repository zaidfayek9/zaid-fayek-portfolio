# Zaid Fayek — portfolio

The portfolio site, built as a React + Vite single page. One black band at the
top, a lanyard ID card hanging in it, and the work below.

Three hero variants are kept in the repo. **Variant C is the main one** and it
is what the root of this repo builds.

| | Where | What the hero does |
|---|---|---|
| **C** (main) | repo root | A spider comes down its thread alone, spins an orb web outward from the hub, a card drops onto the web, the spider walks off, and the card swings on the web |
| A | `variants/a/` | The card hangs from a lanyard strap and swings; a red strip sits in the band |
| B | `variants/b/` | The same lanyard card, full-bleed portrait on the card face |

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

The built site is committed in `dist/`, and each variant has its own
`variants/<x>/dist/`. Asset paths are relative, so the build runs from a
subfolder as well as from a domain root.

## Layout

```
index.html            entry for variant C
src/                  variant C source: App.tsx, style.css, assets
dist/                 built variant C
variants/a/           variant A: source, config, dist
variants/b/           variant B: source, config, dist
covers/               hero screenshots of each variant at 1440 and 390
```

`src/instinct-files.tsx` holds two small layout wrappers (`FileCard`,
`Closing`) as plain components, so the page has no dependency outside
React and builds anywhere.

## Content

Copy, project descriptions and links are Zaid's own. The portrait, the project
screenshots and the typeface files in `src/assets/` are his assets; the
typeface is Inter Tight, used under the SIL Open Font License.

Contact: zaidfayek9@gmail.com
