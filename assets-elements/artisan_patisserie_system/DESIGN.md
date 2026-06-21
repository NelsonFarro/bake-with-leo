---
name: Artisan Patisserie System
colors:
  surface: '#fdf9f1'
  surface-dim: '#dddad2'
  surface-bright: '#fdf9f1'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3eb'
  surface-container: '#f1ede5'
  surface-container-high: '#ece8e0'
  surface-container-highest: '#e6e2da'
  on-surface: '#1c1c17'
  on-surface-variant: '#504442'
  inverse-surface: '#31302b'
  inverse-on-surface: '#f4f0e8'
  outline: '#827472'
  outline-variant: '#d3c3c0'
  surface-tint: '#745853'
  primary: '#271310'
  on-primary: '#ffffff'
  primary-container: '#3e2723'
  on-primary-container: '#ae8d87'
  inverse-primary: '#e3beb8'
  secondary: '#625f4d'
  on-secondary: '#ffffff'
  secondary-container: '#e6e0c9'
  on-secondary-container: '#676351'
  tertiary: '#081c17'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d312b'
  on-tertiary-container: '#839991'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#e3beb8'
  on-primary-fixed: '#2b1613'
  on-primary-fixed-variant: '#5b403c'
  secondary-fixed: '#e9e2cc'
  secondary-fixed-dim: '#ccc6b1'
  on-secondary-fixed: '#1e1c0e'
  on-secondary-fixed-variant: '#4a4737'
  tertiary-fixed: '#d0e8de'
  tertiary-fixed-dim: '#b5ccc3'
  on-tertiary-fixed: '#0b1f1a'
  on-tertiary-fixed-variant: '#364b44'
  background: '#fdf9f1'
  on-background: '#1c1c17'
  surface-variant: '#e6e2da'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.02em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.03em
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-padding: 120px
---

## Brand & Style

The brand identity is rooted in the "Slow Food" movement, emphasizing craftsmanship, patience, and high-end culinary artistry. The design system evokes the sensory experience of a luxury patisserie: the warmth of a pre-dawn oven, the tactile nature of parchment paper, and the precision of gold-leaf finishing.

The visual style is **Editorial Minimalism**. It prioritizes high-fidelity photography and generous whitespace to create a "gallery" feel for the products. By blending traditional serif typography with modern, structured layouts, the UI establishes a bridge between old-world baking traditions and contemporary luxury. The interface should feel like a high-end lifestyle magazine—quiet, confident, and deeply refined.

## Colors

The palette is inspired by natural ingredients and artisan tools. 

*   **Primary (Deep Chocolate):** Used for primary text, deep-contrast backgrounds, and structural elements. It provides the grounding weight for the brand.
*   **Secondary (Warm Cream):** The primary surface color, replacing pure white to avoid a clinical feel. It mimics the tone of flour and cream.
*   **Accent (Elegant Gold):** Reserved for interactive highlights, decorative borders, and luxury signifiers. 
*   **Neutral (Parchment & Linen):** Subtle variations used for background layering and secondary UI containers to create soft depth.

Color application should follow a 60-30-10 distribution, where Cream dominates the surface area, Chocolate provides the legibility, and Gold acts as the "finishing salt" for key actions.

## Typography

The typography system relies on the contrast between the high-contrast strokes of **Playfair Display** and the geometric clarity of **Montserrat**. 

Headlines should be treated with generous tracking (letter spacing) to enhance the "premium" feel. Use `display-lg` exclusively for hero sections where the text can breathe against high-quality photography. Body text is set in Montserrat with an increased line-height to ensure maximum legibility against the warm secondary background colors. All labels and small navigational elements should use uppercase Montserrat with wide tracking to maintain the editorial aesthetic even at small scales.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. The layout philosophy is "Editorial breathing room"—whitespace is not empty space, but a luxury feature.

*   **Margins:** Large horizontal margins (64px+) on desktop focus the user's attention on the center-weighted content.
*   **Section Vertical Spacing:** Use `section-padding` (120px) to separate distinct stories or product categories, preventing the UI from feeling cluttered.
*   **Asymmetry:** Occasionally break the grid with images that bleed off-edge or text blocks that overlap image containers by one column to create a modern, curated feel.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Ambient Shadows** rather than heavy skeuomorphism.

1.  **Base Layer:** The warm Cream surface.
2.  **Raised Layer:** Parchment-toned containers with extremely soft, diffused shadows (Blur: 30px, Opacity: 4%, Color: Chocolate).
3.  **Accent Layer:** Gold outlines (0.5px to 1px thickness) used on buttons or focused cards to draw the eye without adding visual weight.

Avoid harsh dropshadows. The goal is to make elements look as if they are resting lightly on a sheet of high-quality paper. Use backdrop blurs sparingly, only on navigation overlays to maintain the "Glassmorphism-lite" feel while keeping the warm bakery aesthetic.

## Shapes

The shape language is **Soft (Level 1)**. 

While the overall layout is architectural and structured (using sharp 90-degree angles for full-bleed images), interactive components like buttons and cards use a subtle 4px (`0.25rem`) corner radius. This prevents the design from feeling too cold or aggressive, adding a "human touch" that mirrors the organic nature of bread and pastry. Large containers like modal sheets or product feature cards may use `rounded-lg` (8px) for a slightly softer appearance.

## Components

*   **Buttons:** Primary buttons feature a solid Chocolate background with Cream text. The "Luxury" variant uses a transparent background with a thin Gold border and Gold text. Hover states should involve a subtle shift to a Parchment background or a slight Gold glow.
*   **Cards:** Product cards use the Parchment neutral color. They should have a 1px Gold or Soft Linen border. Product titles are set in Playfair Display, while prices and metadata use Montserrat labels.
*   **Input Fields:** Minimalist design with only a bottom-border in Chocolate. Labels should float above the field in uppercase Montserrat.
*   **Navigation:** A centered logo with links split to the left and right. Use thin Gold dividers between high-level categories. The entire nav bar should be sticky with a subtle parchment-tinted glassmorphism effect.
*   **Icons:** Use "Gold thin-line" icons (stroke weight: 1px). Icons should be illustrative and elegant, avoiding chunky or overly playful styles.
*   **Process Steps:** Vertical or horizontal timelines for "The Craft" section, using Gold lines and small serif numerals to denote steps in the baking process.