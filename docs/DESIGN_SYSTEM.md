# SafeSpace design system

## Brand
Deep Ink `#172B2A`, Warm Ivory `#F4F1E9`, Safe Teal `#176B63`, Soft Coral `#D98278`. Purple and violet are prohibited in product tokens and screens.

## Principles
Use a warm light canvas, clear ink typography, teal for primary actions, coral only for risk/attention, restrained borders and consistent touch targets. Avoid dashboard clutter, repeated identical cards, neon and decorative gradients.

## Current component foundation
`src/components.tsx`: Screen, Heading, Eyebrow, Panel, ActionButton, Tag, Field, EmptyState, HelpButton and HeaderActions. Component extraction and full accessibility audit remain in progress.

## Responsive and accessibility status
The current routes are mobile-first. Desktop rail, 360/412/768/1280 viewport verification, 130% font scaling, screen reader walkthrough and WCAG contrast audit are not yet verified. Do not claim AA compliance without measured contrast results.
