# Design System Document: RM Puspa

## 1. Overview & Creative North Star: "The Modern Hearth"
This design system is built to transform the digital presence of RM Puspa from a standard eatery into a premium culinary destination. Our Creative North Star is **"The Modern Hearth"**—a philosophy that blends the soul of traditional Indonesian hospitality with the precision of high-end editorial design.

We move away from the rigid, "boxed-in" grids typical of food apps. Instead, we embrace **Intentional Asymmetry** and **Tonal Depth**. By utilizing overlapping elements, expansive white space, and a sophisticated layering of warm, earthen tones, we create an experience that feels organic, inviting, and curated. This system doesn't just display a menu; it tells a story of spice, heritage, and warmth.

---

## 2. Color Palette & Atmospheric Theory
Our palette is rooted in the ingredients of the Indonesian archipelago: deep clove oranges, pandan greens, and rich teak browns.

### Primary Tones (The Spice)
*   **Primary (`#9e3e00`) & Primary Container (`#c2520f`):** Used for key actions and branding. These represent the heat and richness of *Sambal*.
*   **Secondary (`#54642c`):** Our "Fresh Herb" accent. Used for health-conscious callouts or organic elements.

### Neutral & Surface Hierarchy (The Canvas)
*   **Background (`#fdf9f3`):** A warm, paper-like off-white that prevents visual fatigue.
*   **Surface Containers:** From **Lowest (`#ffffff`)** to **Highest (`#e6e2dc`)**, these tokens are your primary tools for building structure.

### The "No-Line" Rule
To maintain a high-end editorial feel, **1px solid borders are strictly prohibited** for sectioning. Boundaries must be defined through:
1.  **Background Color Shifts:** Placing a `surface-container-low` section against a `surface` background.
2.  **Tonal Transitions:** Using subtle shifts in the neutral scale to imply containment without "locking" the content in a cage.

### The "Glass & Gradient" Rule
Flatness is the enemy of premium design. 
*   **CTAs:** Use subtle linear gradients transitioning from `primary` to `primary_container` to add "soul" to buttons.
*   **Floating UI:** For navigation bars or modal overlays, utilize **Glassmorphism**. Combine semi-transparent surface colors with a `backdrop-filter: blur(20px)` to allow the rich food photography to bleed through the interface.

---

## 3. Typography: Editorial Clarity
We pair two distinct sans-serifs to achieve a balance of modern utility and character.

*   **Headings (Plus Jakarta Sans):** Our "Character" font. With its wide stance and modern geometric terminals, it feels authoritative yet welcoming. Use `display-lg` and `headline-lg` with generous letter-spacing to create an editorial, magazine-like feel.
*   **Body & Labels (Be Vietnam Pro):** Our "Workhorse." Selected for its exceptional readability at small scales (`body-md`, `label-sm`). It stays out of the way, allowing the imagery and headlines to lead.

**Hierarchy Tip:** Always lean into high-contrast scales. A massive `display-md` headline next to a restrained `body-md` description creates the intentional "designed" look we are striving for.

---

## 4. Elevation & Depth: The Layering Principle
We reject standard drop shadows in favor of **Tonal Layering**.

*   **The Stacking Order:** Instead of using shadows to lift a card, place a `surface-container-lowest` card on top of a `surface-container-low` background. This creates a natural, "soft lift" reminiscent of fine stationery.
*   **Ambient Shadows:** Where elevation is mandatory (e.g., a floating Action Button), shadows must be "Ambient." Use a large blur (20px+) and low opacity (4–8%). The shadow color should be a tinted version of `on-surface` (brownish-grey) rather than pure black, mimicking natural light filtering through a room.
*   **The Ghost Border:** If accessibility requires a stroke, use the `outline-variant` token at **10-20% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** Rounded-pill shape (`rounded-full`). Gradient background (`primary` to `primary_container`). Soft ambient shadow.
*   **Secondary:** No background. Use a "Ghost Border" and `primary` text.
*   **Tertiary:** Purely typographic with a slightly heavier weight from the `label-md` scale.

### Cards & Menu Items
*   **The Rule of No Dividers:** Never use lines to separate menu items. Use vertical whitespace or a `surface-container` shift.
*   **Imagery:** Cards should feature "Bleed Imagery" where the photo reaches the top and side edges, softened by the `lg` (1rem) roundedness scale.

### Chips (Ingredients/Tags)
*   Used for spice levels or dietary tags (e.g., "Vegan").
*   **Styling:** Use `secondary_container` with `on_secondary_container` text. Keep corners `rounded-md` for a distinct look from the "pill" buttons.

### Input Fields
*   **Surface:** `surface_container_low`.
*   **Focus State:** Shift to `surface_container_lowest` and apply a subtle `primary` ghost border. No harsh outlines.

### Floating Cart / Navigation
*   This is the home for **Glassmorphism**. A `surface_blur` container with `surface_variant` text provides a premium, high-tech touch to the warm, organic brand.

---

## 6. Do's and Don'ts

### Do:
*   **Embrace White Space:** Give food photography and headlines room to breathe.
*   **Use Asymmetric Grids:** Offset images from text blocks to create a rhythmic, editorial flow.
*   **Layer Tones:** Use the full range of `surface-container` tokens to create hierarchy.

### Don't:
*   **Don't use 100% Black:** Always use `on-surface` or `on-background` for text to keep the "warmth."
*   **Don't use hard shadows:** Avoid the "default Material" look. Keep shadows diffused and tinted.
*   **Don't use borders:** If you feel the need to draw a line, try adding 16px of padding instead.
*   **Don't crowd the plate:** Just like in plating, the arrangement of UI elements should feel intentional and uncluttered.

---
*Document end.*