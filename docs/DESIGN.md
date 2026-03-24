# Design System Specification: The Academic Curator

## 1. Overview & Creative North Star
This design system is built on the philosophy of **"The Digital Curator."** In an educational landscape often cluttered with information, our goal is to provide a sense of calm, authoritative order. We move beyond the "template" look by utilizing intentional asymmetry, expansive negative space, and a sophisticated layering of surfaces. 

The system treats information not as data points in a grid, but as curated exhibits on an editorial plane. By leveraging high-contrast typography and subtle tonal depth, we create an environment that feels both academically prestigious and modernly accessible for students, parents, and educators alike.

---

## 2. Color & Surface Theory
The palette is rooted in a deep, intellectual navy (`primary`) and a celebratory academic gold (`secondary`). However, the "premium" feel is achieved through the nuanced application of neutral surfaces.

### The "No-Line" Rule
To maintain an editorial, high-end aesthetic, **1px solid borders are prohibited for sectioning.** Boundaries must be defined solely through background color shifts or tonal transitions.
- Use `surface` as your base.
- Use `surface_container_low` for secondary content areas.
- Use `surface_container_highest` for interactive elements that need to pop against the background.

### Surface Hierarchy & Nesting
Think of the UI as physical layers of fine paper.
- **Level 0 (Base):** `surface` (#f8f9fa)
- **Level 1 (Sections):** `surface_container` (#edeeef)
- **Level 2 (Cards/Modules):** `surface_container_lowest` (#ffffff) sitting on Level 1.

### The "Glass & Gradient" Rule
For floating elements (modals, dropdowns), use **Glassmorphism**. Apply `surface_container_low` at 80% opacity with a `backdrop-filter: blur(12px)`. To add "soul" to the professional navy, use a subtle linear gradient from `primary` (#00113a) to `primary_container` (#002366) on primary CTAs and hero headers.

---

## 3. Typography
We utilize a dual-font strategy to balance modern approachability with structured legibility.

*   **Display & Headlines (Manrope):** Chosen for its geometric precision and modern "open" feel.
    *   *Usage:* Use `display-lg` and `headline-lg` with tight tracking (-0.02em) to create an authoritative, editorial impact.
*   **Body & Titles (Manrope):** The workhorse for long-form educational content.
    *   *Usage:* `body-lg` (1rem) is the standard for student/parent readability.
*   **Labels (Plus Jakarta Sans):** Used for micro-copy and functional UI (chips, buttons, stats). Its slightly wider stance ensures clarity at small scales like `label-sm` (0.6875rem).

---

## 4. Elevation & Depth
In this system, depth is a whisper, not a shout.

*   **The Layering Principle:** Place a `surface_container_lowest` (Pure White) card on a `surface_container_low` background. This creates a soft, natural "lift" without the "dirty" look of heavy shadows.
*   **Ambient Shadows:** For elevated elements (e.g., a floating profile card), use a shadow with a 24px blur and 4% opacity, using the `on_surface` color as the tint.
*   **The "Ghost Border" Fallback:** If a container requires a border for accessibility (e.g., high-contrast mode), use `outline_variant` at **15% opacity**. Never use 100% opaque borders.
*   **Glassmorphism:** Use semi-transparent `surface_variant` layers for navigation bars to allow page content to bleed through subtly, maintaining a sense of place.

---

## 5. Components

### Buttons
*   **Primary:** Background `primary` (#00113a), text `on_primary` (#ffffff). Border-radius `md` (0.375rem).
*   **Secondary (The Gold Standard):** Background `secondary_container` (#fed65b), text `on_secondary_container` (#745c00). This provides high-contrast "Action" cues for parents and students.
*   **Tertiary:** Transparent background, `primary` text. Use `surface_container_high` on hover.

### Cards & Stats (Editorial Layouts)
*   **The Rule:** No dividers. Use `10` (2.5rem) or `12` (3rem) spacing units to separate content blocks.
*   **Stats:** Large `headline-lg` numbers in `primary` with a small `label-md` descriptor in `secondary` (Gold) to denote importance.
*   **Profiles:** Round images (radius `full`) paired with `title-lg` names. Surround with generous `8` (2rem) padding.

### Messaging UI
*   **Bubbles:** Incoming messages use `surface_container_high`. Outgoing messages use `primary_container` with `on_primary_fixed_variant` text.
*   **Contextual Chips:** Use `secondary_fixed` (#ffe088) with `sm` (0.125rem) radius for "Teacher" or "Urgent" tags.

### Input Fields
*   **Style:** Background `surface_container_lowest`. No border; use a 2px `primary` bottom-stroke that expands on focus. Labels must be `label-md` in `on_surface_variant`.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical margins (e.g., a wider left margin than right) for dashboard headers to create an editorial look.
*   **Do** use `primary_fixed_dim` (#b3c5ff) for subtle background accents behind text to highlight key academic concepts.
*   **Do** prioritize vertical whitespace over lines. When in doubt, increase spacing from `4` (1rem) to `6` (1.5rem).

### Don't:
*   **Don't** use pure black (#000000) for text. Use `on_surface` (#191c1d) to maintain professional softness.
*   **Don't** use the `secondary` gold for large background areas; it is a highlight tool, not a structural one.
*   **Don't** use traditional "Drop Shadows" on cards. Rely on background color shifts (`surface` tiers) to define the hierarchy.