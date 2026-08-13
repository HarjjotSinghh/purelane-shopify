# Purelane — Troopod AI Product Engineer assignment

Stock **Dawn 15.4.1** with five production homepage sections that match `reference/purelane-homepage.html`.

| Section | File | Anchor |
| --- | --- | --- |
| Hero | `sections/purelane-hero.liquid` | `#top` |
| Reviews rail | `sections/purelane-reviews.liquid` | `#reviews` |
| Best-selling combos | `sections/purelane-combos.liquid` | `#combos` |
| Bundles | `sections/purelane-bundles.liquid` | `#bundles` |
| Shop / product grid | `sections/purelane-shop.liquid` | `#shop` |

Page order follows the prototype (hero → reviews → combos → bundles → shop), not the numbered list on the brief.

## Docs for submission

- [Setup (store, seed, push)](docs/setup.md)
- [Build notes](docs/build-notes.md)
- [Metafields and metaobjects](docs/metafields.md)
- [AI workflow](docs/ai-workflow.md)
- [Product seed CSV](docs/seed-products.csv)

## Local

```bash
npm install -g @shopify/cli
shopify theme dev --store your-dev-store.myshopify.com
```

## What is Dawn vs what is ours

Unchanged Dawn theme, plus:

- `assets/purelane.css` / `assets/purelane.js`
- `assets/purelane-*.svg` — prototype bottle art, for product media
- `sections/purelane-*.liquid`
- `snippets/purelane-*.liquid`
- Homepage `templates/index.json`
- Small `layout/theme.liquid` hook (`pl-home` class + Outfit/Inter on the index template)

Dawn's original README and license remain in git history from the v15.4.1 tag.
