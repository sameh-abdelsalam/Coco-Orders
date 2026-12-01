# Design: dashboard shell (piece 1, approved by the owner 2026-12-01)

## Look (identity)

- Font: IBM Plex Sans Arabic (Arabic and Latin), weights 400, 500, 600, 700, bundled with the app
  (`@fontsource`, open font licence). No web font requests at run time.
- Colors (CSS variables in `src/styles/tokens.css`, the only place a color is written): dark only,
  black and lime, chosen by the owner. No light mode and no switch until that piece is approved.
  - Page `#101010`; top bar, sidebar, panels `#161616`; fields `#1C1C1C`; borders `#262626`.
  - Brand lime `#96D232` (logo, main button with `#101010` text, current page, focus, search while
    typing); hover `#A9DE55`; current page background `#252D19` with a `#496121` line.
  - Text `#F5F5F4`; muted text and normal icons `#B0B0AF`; faint text `#7A7A78`.
  - Status (lighter, to read on black): success `#2DD4BF` (blue-green, never confused with the
    brand), warning `#FBBF24`, danger `#F87171`, info `#60A5FA`.
- Icons: `lucide-react` outline icons only. No emoji.
- Built from zero with plain CSS modules; no UI template or component kit.

## Layout (right to left)

- Top bar: fixed, dark surface, full width, 64px. In order: brand, sidebar button, current page name,
  general search field, notifications bell.
- Search: one field "بحث عام"; it does not search anything until a piece that feeds it is approved.
  Phone: a search button opens the field over the top bar; Escape or a tap outside closes it.
- Notifications bell: opens a small panel; empty ("لا توجد إشعارات جديدة.") until a piece that sends
  notifications is approved. Closes with the bell, Escape, or a click outside.
- Sidebar: dark surface, on the right, under the top bar. Open 248px with icon and label; closed 72px,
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
