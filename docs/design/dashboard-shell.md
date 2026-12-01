# Design: dashboard shell (piece 1, approved by the owner 2026-12-01)

## Look (identity)

- Font: IBM Plex Sans Arabic (Arabic and Latin), weights 400, 500, 600, 700, bundled with the app
  (`@fontsource`, open font licence). No web font requests at run time.
- Colors (CSS variables in `src/styles/tokens.css`, the only place a color is written): light,
  with a dark lime brand, chosen by the owner. No dark mode, no neon, no pale lime anywhere.
  - Page `#F5F5F4`; top bar, sidebar, panels and fields white `#FFFFFF`.
  - Borders made clear on purpose: between areas `#D6D6D3`; around fields and icon buttons
    `#B0B0AF`.
  - Brand dark lime `#3F6510` (logo, main button, focus, search while typing) with white text;
    hover `#4D7A13`; its lighter shade is still dark, `#5E8C17`, behind the current page in the
    sidebar with white text and icon.
  - Text `#101010`; muted `#4A4A48`; faint `#7A7A78`; grey hover `#F0F0EE`.
  - Status: success `#0D9488` (blue-green, never confused with the brand), warning `#B45309`,
    danger `#DC2626`, info `#2563EB`.
- Icons: `lucide-react` outline icons only. No emoji.
- Built from zero with plain CSS modules; no UI template or component kit.

## Layout (right to left)

- Top bar: fixed, white, full width, 64px. In order: brand, sidebar button, current page name,
  general search field, notifications bell.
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
"بحث في الطلبات" (separate from the general search). Left: export and import icon buttons, then the
main button "إضافة طلب". On a phone the search takes a full row and the buttons go under it. None of
these act yet: each one is designed with the owner when its piece is reached. Filters go under the
toolbar after the owner and Claude design them together.

Shared building blocks live once in `src/ui/`: `Button` (main button), `IconButton` (icon only,
with tooltip), `SearchField` (search input with icon).

`/` redirects to `/orders`. Pages are listed once in `src/app/pages.tsx`; the sidebar and the top
bar both read that list.
