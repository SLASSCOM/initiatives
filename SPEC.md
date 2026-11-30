# Product Specification Document (spec.md)

**Project Name:** SLASSCOM Initiatives
**Target Deployment:** GitHub Pages (Static Site)
**Stack:** React (Vite), Tailwind CSS v4, Vanilla CSS (for animations/modals)

## 1. Product Overview
A static, interactive web dashboard visualizing SLASSCOM’s initiatives. It maps target groups (CXOs, Undergraduates, etc.) to industry segments and SLASSCOM forums.

## 2. Data Architecture (`data.json`)
The application fetches a local `data.json` on load. The schema is relational:
* **`forums`**: `{ [id]: { name, shortName, color } }`
* **`initiatives`**: `{ [id]: { title, description, forumId, supportingForumIds?, isNew, page?: { route, label } } }`
* **`segments`**: `[{ id, title, targetGroups: [{ title, initiativeIds: [] }] }]`

Standalone initiative pages store structured page content under `src/content/` (e.g., `src/content/compBenSurvey2026.json`) and static media assets under `public/<route>/`.

## 3. Routing & Pages
* **Client-Side Router (`src/router.js`):** Minimal History-API router relative to Vite's `BASE_URL` (`/initiatives/`). Production builds copy `dist/index.html` to `dist/404.html` so deep links resolve on GitHub Pages.
* **Standalone Pages (`src/pages/`):** Registered in `src/App.jsx` and share the common `Header` and `Footer` components.
  * `/initiatives/compensation-benefits-report` (`CompensationBenefitsReportPage.jsx`): Dedicated landing page for the 2026 Sri Lanka IT & BPM Industry Compensation & Benefits Report, linked from the `compensation-benefits-report` detail modal.

## 4. Layout & Components
* **App/Layout:** Full-width matrix layout (`max-w-[1400px]`) centered on screen.
* **Segment Rows:** Stacked vertically with alternating backgrounds.
* **Target Group Columns:** Stacked vertically within segments, containing a fluid JavaScript masonry grid (max 4 columns, 16px gutter).
* **Initiative Cards:** Fluid-height cards featuring a 4px forum color accent strip, initiative title, forum chip, and "New" badge.
* **Detail Modal (Slide-over):** Clicking an initiative opens a native `<dialog>` styled as a right-side slide-over drawer to display the full description, placements, and an optional CTA link when `initiative.page` is defined.

## 5. Design System
* **Colors:** Brand Blue (`#151336`, `#2E3066`), Backgrounds (`#F8F9FA`, `#FFFFFF`), Text (`#2D3748`, `#718096`).
* See `DESIGN.md` for specific styling rules and layout architecture.