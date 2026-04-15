# Design System Document: The Tactile Menu

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Sommelier"**

This design system moves away from the "utility-first" look of standard delivery apps and toward a high-end, editorial dining experience. The goal is to replicate the feeling of a heavy-stock paper menu and the soft lighting of a fine-dining establishment. 

We break the "template" look through **Intentional Asymmetry**—placing high-quality food photography slightly off-grid—and **Tonal Depth**, where hierarchy is defined by light and texture rather than lines and boxes. This system prioritizes the "Senior Premium" demographic: users who appreciate high-end aesthetics but require extreme legibility, generous touch targets, and a clear, non-abstract navigation path.

---

## 2. Colors & The Surface Philosophy

Our palette is built on "Warm Neutrals." It avoids the clinical coldness of pure whites and the harshness of pure blacks.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section content. Separation of concerns must be achieved through:
1.  **Background Color Shifts:** Placing a `surface-container-lowest` card (White/Cream) against a `surface-container` (Soft Beige) background.
2.  **Negative Space:** Using the spacing scale to create "breathing rooms" that naturally group elements.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine stationery.
*   **Base Layer:** `surface` (#fcf9f4) – The "tablecloth."
*   **Section Layer:** `surface-container-low` (#f6f3ee) – Large content blocks or groupings.
*   **Active Layer:** `surface-container-lowest` (#ffffff) – Primary interactive cards or menu items to provide maximum contrast.

### The "Glass & Gradient" Rule
To add soul to the "Gold" accents, use a subtle linear gradient for primary buttons: 
*   **Primary CTA Gradient:** `primary` (#775a19) to `primary_container` (#c5a059) at a 135-degree angle. This prevents the gold from looking like a flat brown and adds a "metallic" luster.
*   **Floating Navigation:** Use `surface_container_lowest` with a 20% opacity and a `20px` backdrop-blur for bottom navigation bars to create a sophisticated glassmorphism effect.

---

### 3. Typography: The Editorial Contrast

We pair a timeless Serif for storytelling with a highly-legible Sans-Serif for utility.

*   **Display & Headlines (Noto Serif):** Used for dish names, restaurant titles, and section headers. The serif conveys authority and tradition.
    *   *Scale Example:* `display-lg` (3.5rem) for hero welcome screens; `headline-md` (1.75rem) for category titles (e.g., "Main Courses").
*   **Body & Labels (Plus Jakarta Sans):** A modern sans-serif with a high x-height, making it exceptionally easy for seniors to read.
    *   *Scale Example:* `body-lg` (1rem) for ingredient descriptions. Never go below `body-sm` (0.75rem) for legal or secondary text.
*   **The "Golden Thread":** Use the `tertiary` gold (#735c00) sparingly for `label-md` text to highlight "Chef's Specials" or "Vegan" tags.

---

## 4. Elevation & Depth

### The Layering Principle
Avoid "shadow-heavy" designs. Instead, stack your surface tokens:
1.  **Bottom:** `surface_container_low`
2.  **Middle (The Card):** `surface_container_lowest`
3.  **Top (The Action):** `primary` button with a signature shadow.

### Ambient Shadows
When a component must float (e.g., a "View Cart" button), use an **Ambient Tinted Shadow**:
*   **Blur:** 24px
*   **Spread:** -4px
*   **Color:** `on_surface` (#1c1c19) at 6% opacity. This mimics natural light falling on a table.

### The "Ghost Border" Fallback
If contrast testing fails, use a "Ghost Border": `outline_variant` (#d1c5b4) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Menu Cards & Lists
*   **Rule:** No dividers. Use `surface_container_low` for the card background and `xl` (1.5rem) rounded corners.
*   **Layout:** Use asymmetrical padding. 24px on the left for text, 16px on the right for the price/add button.
*   **Imagery:** Food images should break the container's top-left boundary slightly to create a bespoke, non-grid feel.

### Buttons (Primary)
*   **Shape:** `full` (9999px) rounded corners for a "pill" look that is approachable and tactile.
*   **Size:** Minimum height of 56px to ensure a large touch target for seniors.
*   **Typography:** `title-md` (Plus Jakarta Sans, Semi-Bold).

### Selection Chips (Dietary Filters)
*   **Unselected:** `surface_container_high` with `on_surface_variant` text.
*   **Selected:** `primary` background with `on_primary` (White) text.

### Input Fields
*   **Style:** Minimalist. No bottom line. Use `surface_container_highest` as a subtle fill with `lg` (1rem) rounded corners.
*   **Focus State:** The "Ghost Border" becomes 100% opaque `primary` gold.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use "Optical Wide Spacing." Give dish descriptions room to breathe.
*   **Do** use `headline-lg` for prices. The cost should be as legible as the name of the dish.
*   **Do** use high-contrast text ratios (at least 7:1) for all body copy to support accessibility.

### Don't:
*   **Don't** use pure black (#000). Use `inverse_surface` (#31302d) for dark backgrounds to maintain the "warm" feel.
*   **Don't** use standard "Plus" and "Minus" icons in tiny circles. Use large, 48x48px touch zones with `secondary_container` backgrounds.
*   **Don't** use 1px dividers between list items. Use 16px of vertical whitespace or a slight tonal shift in the background color.

### Component Spotlight: The "Table-Side" Floating Action
Because this is an "Order from Table" app, the "Call Server" or "View Bill" actions should be housed in a semi-transparent **Glassmorphic Bar** docked at the bottom, using `surface_container_lowest` at 80% opacity with a `blur-xl` backdrop filter. This ensures the app feels like a modern tool, not a static document.