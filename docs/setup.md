# Setup — store, seed, theme

You need a Shopify Partner account and a development store. Both are free. This repo is the theme; it cannot create the store for you.

## 1. Partner account and Dawn store

1. Create a Partner account: https://www.shopify.com/partners
2. Partners dashboard → Stores → Add store → **Development store**
3. Online Store → Themes → **Add theme** → Dawn, or leave the default Dawn install
4. Online Store → Preferences → set a storefront password (needed for the submission)

Store currency: **INR (₹)** so money matches the prototype.

## 2. Seed products

Admin → Products → Import → `docs/seed-products.csv`

Then, by hand (the CSV cannot do these well):

- **Sold out:** Fabric conditioner already has inventory 0. Confirm it cannot be purchased.
- **No image:** Refill pouch — do not upload media.
- **Long title:** already in the CSV.
- **Images for the rest:** upload the matching SVG from `assets/purelane-*.svg` (tap, kitchen, metal, wm, dish, floor, toilet, laundry, handwash, eraser, kbtl/tbtl/mbtl for hero bottles).
- Create a collection **Bestsellers** and add the eight shop products.

## 3. Metafields

Follow `docs/metafields.md`. Minimum to look finished:

- Product metafield `purelane.badge` on the shop products
- `reviews.rating` + `reviews.rating_count` on a few products
- Optional: `purelane_review` metaobject, then pick entries in the reviews section

## 4. Push this theme

```bash
npm install -g @shopify/cli
shopify theme push --unpublished --store your-store.myshopify.com
```

Preview the unpublished theme, then in the theme editor:

1. Hero slides — pick bottle products + the Any 2 / Any 3 offer SKUs
2. Shop — pick eight products (or the Bestsellers collection)
3. Combos — pick the five combo products and their included items
4. Bundles — pick Any 2 / Any 3 / Any 5 as the price-source products
5. Reviews — already filled from blocks; switch to metaobjects if you created them

## 5. Submit

Email **both** of these (the recruiter mail and the assignment page disagree):

- To: `foundersoffice@pushstart.in`
- Cc: `rahul.bhola@pushstart.in`, `nj@troopod.io`
- Subject: `AI Product Engineer Assignment - Harjot Singh Rana`

Include:

1. Dev store URL + password
2. This GitHub repo
3. `docs/metafields.md`
4. `docs/build-notes.md`
5. `docs/ai-workflow.md`
