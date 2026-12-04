# TumiraThumela design system — "Msasa & Clay"

An original identity for a cross-border (South Africa ⇄ Zimbabwe) marketplace.
Tokens live in `app/globals.css` (`--tt-*` variables, exposed to Tailwind as
`bg-brand`, `text-ink`, `border-line`, …). Never hard-code hex values in
components; add a token instead.

## Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `brand` | `#0E5A4E` | Header, links, selected states | white on it 8.1:1 · on paper 7.6:1 |
| `brand-ink` | `#0A3F37` | Footer, hover, hero panels | white on it 11.4:1 |
| `clay` | `#B3401C` | Primary actions only (Add to cart, Checkout) | white on it 5.7:1 |
| `ink` | `#1C1A17` | Body text, secondary dark buttons | on paper 16.3:1 |
| `ink-muted` | `#5E574D` | Secondary text | on paper 6.7:1 · on sand 6.0:1 |
| `sun` | `#F2B33D` | Deal badges, highlights — **always with ink text** | ink on it 9.3:1 |
| `success` | `#1F6B3A` | In stock, free delivery | on white 6.5:1 |
| `warn` | `#8A5300` | Low stock | on white 6.2:1 |
| `paper` / `sand` / `line` | `#FBF7F0` / `#F3EDE2` / `#E8E1D5` | Surfaces and dividers | — |
| `line-input` | `#8F8576` | Form control borders | 3.6:1 on white (non-text 3:1) |

## Type
- Display: **Bricolage Grotesque** 600–800 (`font-display`, automatic on h1–h3).
- Body/UI: **Inter**. Prices use `tabular` for aligned numerals.
- Loaded via `next/font` in `lib/fonts.ts` (self-hosted at build, no runtime Google request).

## Shape & depth
- Radius: cards `rounded-2xl`/`rounded-3xl`, buttons and chips `rounded-full`, inputs `rounded-xl`.
- Borders do the work; `shadow-card` for resting elevation, `shadow-lift` on hover.
- Tap targets ≥ 44px (`h-11`/`h-12`) for primary actions.

## Motif: the route line
`.route-line` draws a dashed parcel path (`currentColor`). Used under section
headings (`components/ui/SectionHeading.tsx`), in the logo mark, the delivery
card and footer. Keep it subtle — one per block.

## Patterns
- **One badge per product card** (sold out > discount > limited deal > new > best seller).
- **Delivery promise everywhere**: `lib/delivery.ts` mirrors `/shipping` and `lib/shipping.ts`; cards, PDP, cart and drawer read from it.
- **Location/currency chip** in the header opens the location picker; currency follows country (ZAR / USD display).
- **Marketplace-ready**: PDP shows "Sold & shipped by {seller}" (falls back to TumiraThumela when `product.seller` is absent).
- **Mobile**: bottom tab bar (`MobileTabBar`), filters in a bottom sheet (`MobileFilters`), product rails scroll with snap.
- **Honesty**: no fabricated reviews, countdowns or stock numbers.

## Avoid
Navy header + orange search button, yellow/orange dual buy buttons, blue/red
stacked deal badges, "Hello, sign in / Account & Lists" phrasing — these read as
other retailers' identities.
