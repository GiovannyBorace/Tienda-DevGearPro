# DevGearStore Showcase — Design System

This document is the visual source of truth for the public engineering case study.

## Direction

- **Product:** developer portfolio and engineering case study.
- **Tone:** technical, precise, confident and evidence-led.
- **Pattern:** editorial hero followed by a structured portfolio grid.
- **Constraint:** communicate sophistication without exposing private implementation.

## Core tokens

| Role | Value |
| --- | --- |
| Canvas | `#07110D` |
| Elevated canvas | `#0B1712` |
| Surface | `#0F1D17` |
| Primary text | `#F0F8F3` |
| Secondary text | `#B7C8BD` |
| Accent | `#4ADE80` |
| Supporting cyan | `#67E8F9` |
| Heading type | JetBrains Mono |
| Body type | IBM Plex Sans |

Spacing and component values are implemented as custom properties in `css/styles.css`.

## Interaction rules

- Touch targets are at least 44 × 44px.
- Keyboard focus uses a high-contrast cyan ring.
- Interactive transitions stay between 150ms and 300ms.
- Hover effects use color, border and small translations without layout shifts.
- Motion is removed when `prefers-reduced-motion` is enabled.
- Tabs follow the WAI-ARIA keyboard pattern with arrow, Home and End navigation.

## Responsive rules

- **Desktop:** two-column hero, full architecture lanes and four-column stack grid.
- **Tablet:** single-column hero with two-column infrastructure and toolkit grids.
- **Mobile:** collapsed navigation, single-column content, stacked calls to action and horizontally scrollable code only.
- Verified target widths: 375px, 768px, 1024px and 1280px.

## Content rules

- Facts must be traceable to repository-level evidence.
- No production traffic, revenue or customer claims without verified data.
- Code examples must be newly authored and marked as representative.
- Never include environment values, endpoints, credentials, customer information or private operational definitions.
- Prefer architecture and engineering decisions over broad feature marketing.

## Anti-patterns

- Decorative emojis used as interface icons.
- Low-contrast muted copy.
- Animation required to understand content.
- Unverified performance claims.
- Screenshots or snippets that expose production configuration.
