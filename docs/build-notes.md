# Build notes

## What I would flag in the original file

- Two palettes stacked in one document. Dark tokens are fully overridden by a second `:root` block. The live design is the light mint one; that is what this theme implements.
- Product art is CSS `background-image` with inlined SVG. That is not merchant-editable, not cacheable per product, and breaks the "no image" seed case. Production uses Shopify media with a branded empty state.
- `feTurbulence` water layers are a Core Web Vitals problem (paint cost, especially on mobile). Replaced with CSS caustics / light shafts that keep the same colour story.
- Duplicate IDs in SVG gradients (`id="cg"`, `id="wf"` used twice) and duplicate review cards in the DOM for the marquee. The marquee still duplicates in markup (required for a seamless CSS loop) but each card is a real block/metaobject, not copy-pasted HTML.
- `.card`, `.btn`, `.badge` would collide with Dawn. Everything is namespaced `pl-`.
- `div` / `span` used as buttons and headings. Sections use `h1`–`h3`, `article`, and real `button` / `form` elements.
- Hardcoded rupee amounts. Prices now come from the product/variant. Compare-at drives "% off" and "Save ₹X".
- Hero heading is three lines of presentational `<br>`. Merchants get a textarea plus an accent field.
- No focus management on the hero rotator. Dots are tabs; hover/focus pauses autoplay; `prefers-reduced-motion` disables it.
- Long titles would blow the product card. Cards clamp to 3 lines so the seed "very long title" product cannot break the grid.
- Inline `style=""` on several layout bits. Kept only where the prototype used one-off spacing that is still merchant-facing (kicker/heading gap), otherwise moved into CSS.

## What changed in the code, and why

- **Dawn 15.4.1 as the base.** Assignment asked for stock Dawn, not a premium section framework. Custom work lives in `sections/purelane-*.liquid`, `snippets/purelane-*.liquid`, `assets/purelane.css`, `assets/purelane.js`.
- **Five sections, merchant-editable.** Hero, reviews, combos, bundles, shop. Copy, links, products, badges, and slides are settings/blocks. Removing, reordering, or emptying a block cannot throw — empty states render.
- **Real cart.** Cards use Dawn's `<product-form>` so add-to-cart hits the cart drawer. Sold-out variants disable the button.
- **Reusable cards.** Shop, combo, and review cards are snippets. Price math is one snippet.
- **Homepage chrome.** `body.pl-home` overlays Dawn's header so the hero can be `100svh` without a redesign of header.liquid. Announcement bar copy matches the prototype ticker line.
- **Page order follows the file, not the numbered list.** Hero → reviews → combos → bundles → shop, which is how the prototype actually reads.

## What I would do with more time

- Restyle Dawn header into the glass pill nav (logo mark, Outfit wordmark, cart count) instead of overlaying the stock header.
- Ticker, ingredients, pillars, proof rotator, category tiles, footer, sticky mobile CTA — all present in the file, marked bonus.
- True "pick any N" via Shopify Functions + a bundle builder drawer, instead of offer SKUs.
- Self-host Outfit/Inter on the Shopify CDN (no Google Fonts round trip).
- Upload the extracted bottle SVGs (`assets/purelane-*.svg`) as product media so the hero stage matches the prototype bottles before photography exists.
- Visual regression screenshots at 375 / 768 / 1180 against the prototype.
- Translate strings through Dawn's locale files.
