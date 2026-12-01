# SafeSpace design system

## Brand
- Deep Ink: `#172B2A`
- Warm Ivory: `#F4F1E9`
- Safe Teal: `#176B63`
- Soft Coral: `#D98278` (attention and risk only)

Purple/violet is not part of the product identity.

## Foundations
Semantic surfaces: `bg`, `surface`, `surface2`, `surface3`. Text uses `text` and `muted`. Actions use `teal`; urgent attention uses coral/red. Spacing and radius scales are exported from `src/theme.ts`.

## Navigation
Five bottom destinations: Home, Review, Vault, Learn, Me. Incident detail is a focused stack route. A global Get help sheet is available from the primary tab headers.

## Shared components
`src/components.tsx` contains Screen, Heading, Eyebrow, Panel, ActionButton, Tag, Field, EmptyState, HelpButton and HeaderActions. Use these consistently; keep controls at least 48dp high and provide meaningful accessibility labels for icon-only actions.

## Layout principles
Warm light surfaces, high-contrast ink typography, restrained corners, teal actions and coral only for risk. Avoid repeated dashboard cards, neon, glass effects and decorative gradients. The current build is mobile-first; wide-screen split-pane behavior and contrast automation remain to be verified.
