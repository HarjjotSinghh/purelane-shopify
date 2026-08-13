# Metafields and metaobjects

Store-level definitions. Create these in **Settings → Custom data** (or via Admin API) before connecting products in the theme editor.

## Product metafields (`purelane`)

| Key | Type | Used by | Why |
| --- | --- | --- | --- |
| `purelane.badge` | Single line text | Shop grid | "Best seller" / "Top rated" / "New". Native product fields have no badge. |
| `purelane.included_products` | List of product references | Combos | Stack of products inside a combo SKU. |
| `purelane.item_captions` | List of single line text | Combos | Short line under each stacked product ("Cuts grease instantly"). Index-aligned with `included_products`. |
| `purelane.flag` | Single line text | Combos | "Most popular" / "Best value". |
| `purelane.highlight` | True/false | Combos | Featured card chrome. |
| `purelane.item_count` | Integer | Combos | Overrides "3 products" when the list length is wrong (e.g. 5-product home bundle showing 3 images). |

Theme editor block settings override these when filled, so a marketing team can ship without metafields and a larger catalogue can move the data onto the products later.

## Standard review metafields

Dawn already reads these. Use them so ratings are real Shopify data:

| Key | Type |
| --- | --- |
| `reviews.rating` | Rating |
| `reviews.rating_count` | Integer |

## Metaobject: `purelane_review`

Reviews are not a native Shopify object. A metaobject is the correct store-owned model (Judge.me etc. can sync into it later).

| Field | Key | Type |
| --- | --- | --- |
| Headline | `headline` | Single line text |
| Quote | `quote` | Multi-line text |
| Author | `author` | Single line text |
| Product label | `product_label` | Single line text |
| Rating | `rating` | Integer (1–5) |
| Product | `product` | Product reference (optional) |

Storefront access: **Public read**.

The reviews section setting `reviews` is a `metaobject_list` of this type. Until the definition exists, use the Review blocks — they match the prototype copy and keep the section merchant-editable.

## Bundle / offer products

"Any 2 for ₹349" is not a native product field. Create real products:

- `Any 2 products` — ₹349 compare-at ₹598
- `Any 3 products` — ₹499 compare-at ₹897
- `Any 5 products` — ₹799 compare-at ₹1495

Point the hero slides and bundle tiers at these SKUs so money formatting, compare-at, and ATC all come from the platform. A production follow-up is a Shopify Function or Bundles app for "pick any N"; that is out of scope for a two-day theme build.
