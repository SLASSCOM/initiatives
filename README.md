# SLASSCOM Initiatives

An interactive, responsive dashboard mapping SLASSCOM's initiatives to target groups and industry segments.

## Tech Stack
- **Framework:** React + Vite
- **Styling:** Tailwind CSS v4 + Vanilla CSS
- **Data:** Static JSON (`public/data.json`)
- **Deployment:** GitHub Pages

## Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`.

## Architecture
- `public/data.json`: The single source of truth for all segments, target groups, and initiatives. Edit this file to update the matrix content.
- `src/router.js`: Lightweight History-API router supporting standalone sub-pages under `/initiatives/` (with GitHub Pages `404.html` fallback).
- `src/components/`: Shared React components (`Header`, `Footer`, `Matrix`, `SegmentRow`, `TargetGroupColumn`, `InitiativeCard`, `DetailModal`).
- `src/pages/`: Standalone initiative pages sharing the site header and footer (e.g. `CompensationBenefitsReportPage.jsx` at `/initiatives/compensation-benefits-report`).
- `src/content/`: Structured content files for standalone initiative pages.
- `src/index.css`: Tailwind v4 theme tokens, animations, dialog styling, and responsive report page styles.

## Documentation
- `SPEC.md`: Technical specification and data schema.
- `DESIGN.md`: UI/UX guidelines and styling rules.
