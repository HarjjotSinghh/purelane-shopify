# AI workflow notes

This is the write-up Troopod asked for: what was delegated, where it failed, what I would systematise.

## What I delegated

- Reading the 1,700-line prototype and extracting the five in-scope sections, tokens, and motion.
- Pulling current Dawn (v15.4.1) and Shopify section-schema docs (product pickers, metaobject lists, JSON templates).
- First-pass Liquid for the five sections, shared snippets, and namespaced CSS so Dawn's `.card` / layout spacing could not leak in.
- Seed catalogue shaped to the brief (8+ products, sold out, no image, long title, bundle SKUs).

I did not delegate: the data model (what is a metafield vs a block vs a real product), the decision to drop SVG `feTurbulence`, cart wiring through Dawn's `<product-form>`, or the commit split.

## Where it failed me

- **Shopify Liquid is not JS.** Early drafts used `break` outside a loop, `concat` on a product object, and `collections[setting]` when a collection setting is already a collection. Those would have shipped as silent empty grids. I treat Liquid as a compile target, not something to accept on first generate.
- **Theme editor survival.** A script tag with `document.querySelector` dies when the merchant reorders sections. Custom elements (`purelane-hero-stage`, `purelane-reveal`, `purelane-marquee`, `purelane-scenes`) reconnect on section reload. That is the pattern I would keep.
- **Pixel spec vs production CSS.** The prototype inlines everything, including two palettes. An agent will happily recreate both. The live look is palette v2; v1 is dead code. Spec = computed visual, not source order.
- **Hardcoded money.** Agents copy `₹200` from the HTML. The brief forbids that. Every amount has to trace to `variant.price` / `compare_at_price` or it is a reject.
- **Class collisions.** Copying `.card` and `.btn` into Dawn looks right in isolation and breaks the rest of the theme. Namespace first.

## What I would systematise for twenty more of these

1. **A "prototype → Dawn sections" checklist** — tokens, type scale, breakpoints, then one section at a time with a screenshot diff at 375 and 1180.
2. **A snippet kit** — glass card, price row, ATC form, empty media, reveal wrapper. Most DTC homepages are those five pieces in different clothes.
3. **A data-model prompt** that is not optional: native field → metafield → metaobject → block override. Agents default to hardcoded strings; this prompt forbids it.
4. **A seed script** — 8 products, one sold out, one without media, one long title, compare-at on everything, plus bundle SKUs. Same every time.
5. **Theme-editor fuzz** — add / remove / reorder every block with the section still mounted, reduced-motion on, cart drawer open. That is where agent CSS usually dies.
6. **Keep Dawn's cart JS.** Do not rewrite add-to-cart. Wire `<product-form>` and move on.
