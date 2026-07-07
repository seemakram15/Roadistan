# Design

## Source of truth
- Status: Active
- Last refreshed: 2026-07-07
- Primary product surfaces: Landing page, future route search, booking funnel, footer navigation
- Evidence reviewed: `README.md`, `app/page.tsx`, `app/globals.css`, `app/layout.tsx`, `components/text-pressure.tsx`, `components/scroll-float.tsx`, user screenshots and layout feedback

## Brand
- Personality: Premium, local, calm, editorial, and practical
- Trust signals: Real Pakistan city imagery, route-focused language, clear booking inputs, readable navigation
- Avoid: Repeating the same card pattern, oversized wrapped headings, cluttered empty space, generic travel-template sameness

## Product goals
- Goals: Make Roadistan feel like a polished Pakistan-first travel companion with routes, city discovery, and booking entry points
- Non-goals: E-commerce checkout, heavy animations everywhere, filler sections that only repeat the same layout
- Success signals: Users can understand the main route story, select a theme, and reach booking quickly on desktop and mobile

## Personas and jobs
- Primary personas: Pakistan travelers planning city-to-city trips, weekend escapes, and hotel stays
- User jobs: Compare routes, read city context, choose travel style, start a booking, and visually trust the service
- Key contexts of use: Mobile-first planning, quick desktop browsing, family trip research, route checking before departure

## Information architecture
- Primary navigation: Home, Trips, Services, About, Book now
- Core routes/screens: Landing page first; future route search and booking funnel after hero
- Content hierarchy: Hero -> featured journeys -> travel tools -> booking -> footer services

## Design principles
- Principle 1: Use one strong composition per section instead of repeating the same card grid
- Principle 2: Make real content feel premium through typography, spacing, and imagery rather than decoration alone
- Tradeoffs: Keep motion selective; use it as emphasis, not as the default for every heading

## Visual language
- Color: Warm sand backgrounds, deep navy text, teal accents, gold highlights, themeable CSS variables
- Typography: Fraunces for display, Inter for body, optional animated text accents for select words only
- Spacing/layout rhythm: Full-bleed sections, asymmetric grids, generous breathing room, no dead beige gaps
- Shape/radius/elevation: Large rounded cards, soft borders, glass panels, layered shadows
- Motion: Smooth scrolling, selective text motion, gentle hover lift, no repeated headline effects
- Imagery/iconography: Real Pakistan city and route images, clean line icons, no generic stock-travel look

## Components
- Existing components to reuse: `TextPressure`, `ScrollFloat`
- New/changed components: Theme rail, reworked section shells, theme-aware cards and form fields
- Variants and states: Theme swatches, active navigation chips, booking inputs, image overlays, responsive footer
- Token/component ownership: CSS variables own color, component classes own spacing and composition

## Accessibility
- Target standard: WCAG AA where practical
- Keyboard/focus behavior: Theme swatches, nav links, and form fields must have visible focus states
- Contrast/readability: Text must remain readable on both light panels and dark image overlays
- Screen-reader semantics: Use real headings, labels, buttons, and sections
- Reduced motion and sensory considerations: Motion should remain usable without depending on it for comprehension

## Responsive behavior
- Supported breakpoints/devices: Mobile first, then tablet, desktop, and wide screens
- Layout adaptations: Theme rail becomes compact on small screens, cards stack cleanly, booking form collapses to one column when needed
- Touch/hover differences: Hover polish only enhances desktop; touch devices must still present clear targets

## Interaction states
- Loading: Not yet implemented on the landing page
- Empty: Avoid empty section bottoms; every panel should have intentional content
- Error: Not yet implemented on the landing page
- Success: Theme selection should apply immediately and persist locally when possible
- Disabled: Disabled form affordances should remain legible if added later
- Offline/slow network, if applicable: Image-heavy sections should still keep text understandable if images lag

## Content voice
- Tone: Confident, calm, practical, and distinctly Pakistan-first
- Terminology: Use route, journey, city, travel style, hotel, and booking language
- Microcopy rules: Short labels, specific city references, no placeholder marketing filler

## Implementation constraints
- Framework/styling system: Next.js App Router, CSS variables, existing Tailwind setup
- Design-token constraints: Reuse and extend `--bg`, `--panel`, `--text`, `--muted`, `--accent`, `--accent-2`, `--accent-3`, `--line`
- Performance constraints: Keep motion light, avoid unnecessary repeated animations, use remote images sparingly and intentionally
- Compatibility constraints: Works on desktop and mobile; maintain hydration-safe client interactions
- Test/screenshot expectations: Validate with lint/build and a browser pass after redesign changes

## Open questions
- [ ] Decide whether future route search should become the primary homepage CTA or stay secondary to discovery
