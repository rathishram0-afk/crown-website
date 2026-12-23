# CROWNEDIA — Design System (`docs/design.md`)

## Brand Color Tokens (`app/globals.css`)
- **Royal Burgundy:** `#541C2D`
- **Deep Burgundy:** `#3B1421`
- **Dark Wine:** `#281018`
- **Champagne Gold:** `#B9955B`
- **Metallic Gold:** `#D6B46E`
- **Warm Ivory:** `#F8F5F0`
- **Pure White:** `#FFFFFF`
- **Dark Espresso:** `#241A1E`
- **Muted Rose:** `#9C7880` (decorative only)
- **Gold text on light:** `#7A5C2E` (small gold text on ivory/white)
- **Rose text on light:** `#6E4E56` (secondary text on ivory/white)

## Typography
- **Display / Headings:** `Playfair Display` (`.font-display`, `.font-serif-accent`)
- **Body / UI:** `DM Sans`

## Reusable Classes (`app/globals.css`)
- `.glossy-nav` — sticky translucent burgundy navigation bar
- `.glossy-gold-btn` — metallic champagne-gold CTA button
- `.glossy-glass-btn` — translucent dark-hero outline button
- `.glass-card` — warm ivory/white translucent card with subtle specular sheen on hover
- `.glossy-burgundy-panel` — deep burgundy panel with subtle sheen
- `.animate-marquee` / `.animate-marquee-ltr` — smooth GPU-composited infinite horizontal marquees (disabled under `prefers-reduced-motion`)
