# Design: dashboard shell (piece 1, approved by the owner 2026-12-01)

## Look (identity)

- Font: Vodafone, regular weight only (Arabic and Latin files in `src/styles/fonts/`, declared in
  `src/styles/fonts.css`). The browser never fakes bold (`font-synthesis: none`); strong text
  (page name, brand, buttons, current page) gets a light stroke, `--text-strong` in tokens.css.
- Two palettes (owner 2026-12-01). Values live only in `src/styles/tokens.css`: light in `:root`,
  dark in `:root[data-theme="dark"]`.
  - Light: green `#069A51`, white `#FFFFFF`, light grey `#F3F3F3`, black `#0A0A0A`. Page grey,
    surfaces white, text black; green with white text for the logo, main button and current page;
    green also for green text and lines.
  - Dark: `#0F0F0F`, `#202020`, `#5DD62C`, `#337418`, `#F8F8F8`. Page `#0F0F0F`, surfaces
    `#202020`, text `#F8F8F8`; brand `#5DD62C` with `#0F0F0F` text; current page on `#337418`.
  - Borders clear on purpose: between areas, and stronger around fields and icon buttons.
  - Status colours are not the brand green (success is blue-green), each tuned per look.
- Light and dark switch: a sun/moon button in the top bar, before the bell. The choice is saved
  (`coco.theme`); with no saved choice the device setting decides.
- No flash on refresh: a small script in `index.html` picks the look before the first paint (the
  app only reads it, `src/app/theme.ts`); the Arabic font file is preloaded and uses
  `font-display: block`, so text never jumps from another font.
- Icons: `lucide-react` outline icons only. No emoji.
- Built from zero with plain CSS modules; no UI template or component kit.

## Layout (right to left)

- Sizes: every size is in `rem` and follows one base, `html { font-size: 87.5% }` in `global.css`
  (14px on a normal browser). The whole dashboard grows or shrinks together and keeps the same
  proportions on any computer. Only 1-2px lines stay in px.
- Top bar: fixed, white, from the sidebar's edge to the screen's edge, 4rem. In order: current
  page name, general search field, light/dark switch, notifications bell.
- Search: one field "بحث عام"; it does not search anything until a piece that feeds it is approved.
  Phone: a search button opens the field over the top bar; Escape or a tap outside closes it.
- Notifications bell: opens a small panel; empty ("لا توجد إشعارات جديدة.") until a piece that sends
  notifications is approved. Closes with the bell, Escape, or a click outside.
- Sidebar: white, on the right, full height, its border line running to the top. Its head (same
  height as the top bar, line under it) holds the brand and the close button. Open 15.5rem with
  icon and label; closed 4.5rem, icons only, label shown as a tooltip, and the head shows only the
  open button. Open/closed is saved in `localStorage` (`coco.sidebar`).
- Phone (under 768px): sidebar hidden; the top bar shows the logo and the open button, which slides
  the sidebar over the page with a dim backdrop; its own button, choosing a page or tapping the
  backdrop closes it.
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
