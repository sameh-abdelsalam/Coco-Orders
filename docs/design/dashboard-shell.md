# Design: dashboard shell (piece 1, approved by the owner 2026-12-01)

## Look (identity)

- Font: IBM Plex Sans Arabic (Arabic and Latin), weights 400, 500, 600, 700, bundled with the app
  (`@fontsource`, open font licence). No web font requests at run time.
- Colors (CSS variables in `src/styles/tokens.css`, the only place a color is written):
  brand `#2D1B69`, brand accent `#7C3AED`, brand tint `#F4F0FF`, surface `#FFFFFF`, border `#E5E5E5`,
  text `#0F172B`, text muted `#45556C`, text faint `#62748E`;
  success `#059669`, warning `#D97706`, danger `#DC2626`, info `#2563EB`.
- Icons: `lucide-react` outline icons only. No emoji.
- Built from zero with plain CSS modules; no UI template or component kit.

## Layout (right to left)

- Top bar: fixed, white, full width, 64px. Holds the sidebar button and the current page name.
- Sidebar: white, on the right, under the top bar. Open 248px with icon and label; closed 72px,
  icons only, label shown as a tooltip. Open/closed is saved in `localStorage` (`coco.sidebar`).
- Phone (under 768px): sidebar hidden; the button slides it over the page with a dim backdrop;
  choosing a page or tapping the backdrop closes it.
- Page area: brand tint background. Pages never repeat their own name; the top bar shows it.

## Pages

| Path | Name | Icon |
|---|---|---|
| `/orders` | إدارة الطلبات | `ClipboardList` |

`/` redirects to `/orders`. Pages are listed once in `src/app/pages.tsx`; the sidebar and the top
bar both read that list.
