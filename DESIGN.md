# SLASSCOM Initiatives - Site Design Guidelines

## 1. Design Philosophy
The site should mirror the primary SLASSCOM website: professional, clean, and highly scannable. Because we are displaying a dense matrix of information, whitespace and subtle demarcations are critical. The design relies on a "Card & Grid" architecture rather than traditional HTML tables to ensure mobile responsiveness and a modern feel.

## 2. Color Palette
The color scheme is derived from SLASSCOM's branding guidelines to maintain institutional trust and recognition.

* **Primary Background:** `#F8F9FA` (Very light gray, keeps white cards popping)
* **Card Background:** `#FFFFFF` (Pure white)
* **Primary Text:** `#2D3748` (Dark slate gray, softer than pure black for readability)
* **Secondary Text:** `#718096` (Used for subtle UI elements)
* **SLASSCOM Brand Blue:** `#151336` and `#2E3066` (Deep navy/purple used for main headers and segment titles, matching the main website)

**Forum Identifier Colors (Chips/Badges):**
To help users immediately identify which unit is running an initiative, use color-coded chips.
* **Capacity Forum:** `#0096D6` (Cyan/Light Blue)
* **HR Forum:** `#F26522` (Orange)
* **Academy:** `#8CC63F` (Green)
* **Engineering Forum:** `#662D91` (Purple)
* **Membership / General:** `#E31837` (Red)

## 3. Typography
Use modern, clean sans-serif fonts. If integrating via Google Fonts:
* **Headings:** `Montserrat` (Bold, geometric, matches SLASSCOM's authoritative tone)
* **Body/Cards:** `Open Sans` or `Inter` (Highly legible for dense information)

## 4. Layout Architecture
The landing page should act as a holistic dashboard, structured hierarchically:

1. **Top Navigation/Header:** Minimalist, featuring the SLASSCOM logo and the title "SLASSCOM Initiatives".
2. **Segment Containers (The Rows):** 
   * Each major segment (e.g., *IT/BPM, University, School*) is a full-width horizontal section.
   * Use a subtle top border or alternating background shades (`#FFFFFF` to `#F8F9FA`) to separate these segments visually.
3. **Target Group Columns:**
   * Within each Segment, display the Target Groups (e.g., *Academics, Undergraduates*) as distinct vertical sections containing a fluid JavaScript masonry layout (max 4 columns, 16px gutter).
4. **Initiative Cards:**
   * Housed within the Target Group masonry containers. 

## 5. Component: Initiative Card
The card is the core interactive element. To keep the UI uncluttered, descriptions are hidden by default.

**Visual Specs:**
* **Border:** `1px solid #E2E8F0` with a prominent `4px solid [Forum Color]` left accent strip.
* **Shadow:** Subtle drop shadow (`box-shadow: 0 2px 4px rgba(0,0,0,0.05)`).
* **Hover State:** Elevate the card slightly (`transform: translateY(-2px); box-shadow: 0 4px 6px rgba(0,0,0,0.1)`) and change cursor to pointer.

**Card Layout:**
* **Top Left:** Initiative Title (Font weight: 600, Size: 14px or 16px).
* **Bottom Left:** Forum Chip (e.g., a small rounded pill containing "Capacity Forum" with the corresponding background color and white text).
* **Top Right (Conditional):** If `isNew` is true, display a small glowing or bordered chip saying "New" or "Proposed" in a distinct color (e.g., Amber/Gold).

**Interactivity:**
* Clicking the card triggers a **Slide-over Modal** that slides in from the right edge of the screen, revealing the `description` text pulled from the JSON. The backdrop dims to focus attention on the drawer.