# Design: dashboard shell (piece 1, approved by the owner 2026-12-01)

## Look (identity)

- Font: IBM Plex Sans Arabic, Arabic and Latin, weights 400, 500, 600, 700, bundled with the app
  (font files from `@fontsource`, open font licence; our own `@font-face` in
  `src/styles/fonts.css`). No web font requests at run time.
- Palette (final, owner 2026-12-01): `#0F0F0F`, `#202020`, `#5DD62C`, `#337418`, `#F8F8F8`.
  Values live only in `src/styles/tokens.css`: light in `:root`, dark in `:root[data-theme="dark"]`.
  - Light: page `#F8F8F8`, surfaces white, text `#0F0F0F`; brand `#337418` with white text.
  - Dark: page `#0F0F0F`, surfaces `#202020`, text `#F8F8F8`; brand `#5DD62C` with `#0F0F0F` text.
  - Both: current page in the sidebar on `#337418` with `#F8F8F8` text and icon.
  - Borders clear on purpose: between areas, and stronger around fields and icon buttons.
  - Status colours are not the brand green (success is blue-green), each tuned per look.
- Light and dark switch: a sun/moon button in the top bar, before the bell. The choice is saved
  (`coco.theme`); with no saved choice the device setting decides.
- No flash on refresh: a small script in `index.html` picks the look before the first paint (the
  app only reads it, `src/app/theme.ts`); the Arabic font files are preloaded and use
  `font-display: block`, so text never jumps from another font.
- Icons: `lucide-react` outline icons only. No emoji.
- Built from zero with plain CSS modules; no UI template or component kit.

## Layout (right to left)

- Top bar: fixed, white, full width, 64px. In order: brand, sidebar button, current page name,
  general search field, light/dark switch, notifications bell.
- Search: one field "بحث عام"; it does not search anything until a piece that feeds it is approved.
  Phone: a search button opens the field over the top bar; Escape or a tap outside closes it.
- Notifications bell: opens a small panel; empty ("لا توجد إشعارات جديدة.") until a piece that sends
  notifications is approved. Closes with the bell, Escape, or a click outside.
- Sidebar: white, on the right, under the top bar. Open 248px with icon and label; closed 72px,
  icons only, label shown as a tooltip. Open/closed is saved in `localStorage` (`coco.sidebar`).
- Phone (under 768px): sidebar hidden; the button slides it over the page with a dim backdrop;
  choosing a page or tapping the backdrop closes it.
- Page area: page background. Pages never repeat their own name; the top bar shows it.

## Pages

| Path | Name | Icon |
|---|---|---|
| `/orders` | إدارة الطلبات | `ClipboardList` |

Orders page (`src/pages/orders/`): one toolbar row. Right: the page's own search field
"بحث في الطلبات" (separate from the general search). Left: "تصدير" and "استيراد" (text with icon, brand-coloured outline), then
the main button "إضافة طلب". On a phone the search takes a full row and the buttons go under it. None of
these act yet: each one is designed with the owner when its piece is reached. Filters go under the
toolbar after the owner and Claude design them together.

Shared building blocks live once in `src/ui/`: `Button` (main or outline), `IconButton` (icon only,
with tooltip), `SearchField` (search input with icon).

`/` redirects to `/orders`. Pages are listed once in `src/app/pages.tsx`; the sidebar and the top
bar both read that list.
