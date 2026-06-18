---
name: AquaFacture
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006a61'
  on-secondary: '#ffffff'
  secondary-container: '#86f2e4'
  on-secondary-container: '#006f66'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00201c'
  on-tertiary-container: '#009485'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#71f8e4'
  tertiary-fixed-dim: '#4fdbc8'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005048'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  container-max: 1280px
---

## Brand & Style
The design system is engineered for a modern utilities infrastructure, blending the high-density information architecture of **Linear** with the polished aesthetic of **Stripe**. The brand personality is authoritative yet frictionless—designed to transform the traditionally opaque world of water utility management into a transparent, data-driven experience.

The style is **Corporate Modern**, prioritizing high legibility and a systematic visual hierarchy. It utilizes a refined palette of deep oceanic tones to evoke stability, contrasted with vibrant teals to represent liquidity and modern technology. The interface relies on subtle tonal layering, hairline borders, and precise alignment to maintain professional trust while handling complex billing and consumption data.

## Colors
The palette is centered on a high-contrast utility logic. **Slate-950 (#0F172A)** serves as the primary ink and structural foundation, providing a sense of permanence and professional weight. **Teal-600 (#0D9488)** is used for primary actions and "active flow" states, representing the core product focus: water.

- **Primary:** Deep Navy for text, navigation, and core branding.
- **Secondary/Accent:** Vibrant Teals for success states, interactive buttons, and data highlights.
- **Surface:** A range of cool grays (Slate-50 to Slate-200) for "Notion-style" content segregation.
- **Support:** Standardized semantic colors for alerts (Red-600) and warnings (Amber-500) must be used sparingly to maintain the calm, professional atmosphere.

## Typography
This design system utilizes **Inter** for all primary UI elements, capitalizing on its exceptional legibility in data-dense environments. To enhance the "SaaS tool" feel, **JetBrains Mono** is introduced for secondary labels, consumption metrics, and account numbers—adding a technical, precise character to administrative data.

All headlines utilize a tighter letter-spacing to maintain a "Stripe-like" premium appearance. Body copy defaults to 14px for standard UI components (lists, tables) and 16px for long-form reading or empty states.

## Layout & Spacing
The layout follows a **Fixed-Fluid hybrid grid**. Dashboards and data tables leverage the full width of the viewport with a maximum container cap of 1280px to ensure readability. 

- **Grid:** 12-column layout for desktop; 4-column for mobile.
- **Rhythm:** An 8px linear scale is the standard (8, 16, 24, 32, 48, 64). 
- **Density:** High-density spacing is used within data tables (8px padding) to maximize information visibility, while marketing and landing pages utilize generous whitespace (64px+ sections) for a "Minimalist" breathing room.

## Elevation & Depth
Depth is communicated through **Tonal Layering** and **Low-contrast Outlines** rather than heavy shadows. The background is typically Slate-50, with cards and primary containers sitting on pure White (#FFFFFF).

- **Borders:** 1px solid borders using Slate-200 are the primary method of separation.
- **Shadows:** A single, extremely soft "Ambient Shadow" (0px 1px 3px rgba(15, 23, 42, 0.08)) is used for interactive cards to provide a subtle "lift" from the page.
- **Active State:** Elements in focus or active selection use a 2px Teal-500 ring with an inner white offset to mirror modern OS-level focus indicators.

## Shapes
The shape language is sophisticated and approachable. All standard containers, such as cards and input fields, use an **8px (0.5rem)** radius. This level of roundedness softens the technical data without feeling "bubbly" or consumer-grade.

- **Small elements:** Buttons and tags use a 6px radius for a sharper, more precise look.
- **Large elements:** Modal overlays and feature cards use 16px (rounded-lg) to create a distinct visual "island."

## Components
- **Buttons:** Primary buttons are solid Slate-950 or Teal-600 with white text. Ghost buttons use a Slate-200 border. Transitions should be an immediate 150ms ease-in.
- **Data Tables:** These are the heart of the system. Use a "borderless" internal style with 1px Slate-100 dividers. Row hovering should trigger a subtle Slate-50 background change.
- **Cards:** White background, 1px Slate-200 border, 12px-16px padding. Title headers within cards should have a subtle bottom divider.
- **Inputs:** 1px Slate-300 border that transitions to Teal-600 on focus. Labels must be in Inter SemiBold 12px for clarity.
- **Charts:** Use the Teal-400 to Teal-700 range for data visualization. Grid lines in charts should be Slate-100 and minimal.
- **Status Chips:** Small, uppercase labels with low-opacity background tints (e.g., Success: Green-100 background with Green-700 text).