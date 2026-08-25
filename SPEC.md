# Product Specification Document (spec.md)

**Project Name:** SLASSCOM Initiatives
**Target Deployment:** GitHub Pages (Static Site)
**Stack:** React (Vite), Tailwind CSS v4, Vanilla CSS (for animations/modals)

## 1. Product Overview
A static, interactive web dashboard visualizing SLASSCOM’s initiatives. It maps target groups (CXOs, Undergraduates, etc.) to industry segments and SLASSCOM forums.

## 2. Data Architecture (`data.json`)
The application fetches a local `data.json` on load. The schema is relational:
* **`forums`**: `{ [id]: { name, color } }`
* **`initiatives`**: `{ [id]: { title, description, forumId, isNew } }`
* **`segments`**: `[{ id, title, targetGroups: [{ title, initiativeIds: [] }] }]`

## 3. Layout & Components
* **App/Layout:** Full-width matrix layout (`max-w-[1400px]`) centered on screen.
* **Segment Rows:** Stacked vertically with alternating backgrounds.
* **Target Group Columns:** Stacked vertically within segments, containing a fluid JavaScript masonry grid (max 4 columns, 16px gutter).
* **Initiative Cards:** Fluid-height cards featuring a 4px forum color accent strip, initiative title, forum chip, and "New" badge.
* **Detail Modal (Slide-over):** Clicking an initiative opens a native `<dialog>` styled as a right-side slide-over drawer to display the full description over a dimmed backdrop.

## 4. Design System
* **Colors:** Brand Blue (`#0C2340`), Backgrounds (`#F8F9FA`, `#FFFFFF`), Text (`#2D3748`, `#718096`).
* See `DESIGN.md` for specific styling rules and layout architecture.