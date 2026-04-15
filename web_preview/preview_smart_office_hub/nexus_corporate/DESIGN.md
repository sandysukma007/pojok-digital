# Design System Specification: The Architectural Intranet

## 1. Overview & Creative North Star
**Creative North Star: "The Editorial Executive"**

The objective of this design system is to move beyond the "utilitarian grid" of traditional corporate intranets. We are shifting from a tool-heavy interface to a curated, editorial experience. By utilizing high-contrast typography scales and a "no-line" philosophy, we create an environment that feels authoritative yet breathable.

This design system rejects the rigid, boxy constraints of legacy software. Instead, it treats the screen as a canvas of layered surfaces. We leverage intentional asymmetry—such as offset headers and varied card widths—to guide the eye through data and news naturally, rather than forcing it into a repetitive pattern.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a foundation of "Trustworthy Tones." We utilize deep corporate blues and architectural grays to establish a sense of permanence and reliability.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections or containers. 
*   **The Alternative:** Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit on a `surface` background. The eye perceives the change in tone as a structural boundary, creating a cleaner, more sophisticated aesthetic.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, similar to stacked sheets of heavy-weight vellum.
*   **Level 0 (Base):** `surface` (#f7fafc) – The canvas.
*   **Level 1 (Sections):** `surface-container-low` (#eff4f7) – Used for broad content areas.
*   **Level 2 (Active Cards):** `surface-container-lowest` (#ffffff) – Used for primary interactive modules to provide the highest contrast.
*   **Level 3 (Pop-overs/Modals):** `surface-bright` (#f7fafc) – Used for floating elements to maintain brightness.

### The "Glass & Gradient" Rule
To elevate the experience, floating navigation elements or top-level dashboard metrics should utilize **Glassmorphism**. Apply a semi-transparent `surface-container-lowest` with a `backdrop-filter: blur(20px)`. 
*   **Signature Textures:** For primary CTAs or high-level dashboard summaries, use a subtle linear gradient: `primary` (#2f5f9c) to `primary-dim` (#20538f) at a 135-degree angle. This adds "visual soul" and depth that flat color cannot provide.

---

## 3. Typography: The Editorial Voice
We utilize two distinct typefaces to create a sophisticated hierarchy: **Manrope** for structural displays and **Inter** for data-heavy utility.

*   **Display & Headlines (Manrope):** These are the "anchors." Use `display-lg` (3.5rem) for main dashboard greetings and `headline-sm` (1.5rem) for module titles. The wide aperture of Manrope communicates modernity and openness.
*   **Body & Labels (Inter):** For document lists and data tables, `body-md` (0.875rem) provides maximum legibility. 
*   **The Intentional Scale:** Use high contrast between sizes. A `display-md` page title next to a `label-md` timestamp creates a premium, editorial feel that mimics high-end business journals.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, not structural lines.

*   **The Layering Principle:** To create a "card," do not draw a box. Instead, place a `surface-container-lowest` shape onto a `surface-container` background. The slight shift in hex value provides all the definition required.
*   **Ambient Shadows:** When a floating effect is required (e.g., a dropdown or modal), use an ultra-diffused shadow:
    *   `box-shadow: 0 12px 32px rgba(40, 52, 57, 0.06);`
    *   The shadow must be tinted with the `on-surface` color (#283439) at low opacity to mimic natural light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in forms, use the `outline-variant` token at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Dashboards & Cards
*   **Constraint:** Forbid the use of divider lines.
*   **Structure:** Separate content sections using the **Spacing Scale** (e.g., 24px vertical padding) or by nesting a `surface-container-high` block inside a `surface-container-low` card.
*   **Asymmetry:** In dashboards, use a "70/30" grid split. The 70% side hosts the editorial news feed; the 30% side hosts utility widgets (Calendar, Quick Links) on a slightly darker `surface-container` background.

### Data Tables
*   **The Modern Table:** Eliminate all vertical and horizontal lines. 
*   **States:** Use a `surface-container-highest` background for the `hover` state of a row. 
*   **Header:** Table headers should use `label-md` in `on-surface-variant` with all-caps styling and 0.05em letter spacing.

### Document Lists
*   **Visual Grouping:** Use a `0.75rem` (xl) corner radius for list containers. 
*   **Metadata:** Use `body-sm` for file sizes and dates, colored in `secondary` (#49636f) to keep the primary focus on the file name (`title-sm`).

### Form Elements
*   **Inputs:** Use a "Soft Inset" style. The input field should be `surface-container-lowest` with a 2px bottom-only highlight in `primary` when focused.
*   **Buttons:** 
    *   *Primary:* `primary` background, `on-primary` text, `0.375rem` (md) radius. 
    *   *Tertiary:* No background. Use `primary` text with a `surface-container-low` background appearing only on hover.

---

## 6. Do's and Don'ts

### Do:
*   **Use Whitespace as a Tool:** Treat empty space as a structural element as important as a color or font.
*   **Layer Surfaces:** Always ask "can I define this section with a background color shift instead of a line?"
*   **Editorial Emphasis:** Use `display-sm` for empty state messages to make them feel intentional rather than like an error.

### Don't:
*   **Don't use "Pure" Black:** Use `on-background` (#283439) for text to maintain a professional, high-end softness.
*   **Don't Over-shadow:** Avoid heavy, dark shadows. If the depth isn't clear through tonal shifts, increase the contrast between your surface tokens.
*   **Don't use Standard Grids:** Avoid perfectly symmetrical 3-column layouts. Try a 2-column layout with varying widths to create visual interest.

### Accessibility Note:
While we avoid high-contrast borders, ensure that the contrast ratio between `surface` and `surface-container` tiers remains distinguishable for users with low vision. Use `outline` (#707d82) specifically for focus states to ensure keyboard navigability is never compromised.