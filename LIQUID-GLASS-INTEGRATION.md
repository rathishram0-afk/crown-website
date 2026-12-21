# CROWNEDIA – Liquid Glass UI Integration Report

## 1. Official Repository & Skill Status
- **Repository:** `https://github.com/bilalgursen/liquid-glass` (MIT License)
- **Documentation:** `https://liquidglass.onemorethink.dev/`
- **Installation Attempt:** `npx --yes skills add bilalgursen/liquid-glass --yes`
- **Status:** **Blocked by local TLS environment** — `skills` CLI detected `antigravity` and attempted to clone `https://github.com/bilalgursen/liquid-glass.git`, failing with:
  `schannel: SEC_E_UNTRUSTED_ROOT (0x80090325) - The certificate chain was issued by an authority that is not trusted.`
- **Spec Kit Preservation:** All 9 Spec Kit skills in `.agents/skills/` remain intact.

---

## 2. Project Compatibility Report
| Requirement | CROWNEDIA Status | Compatible? |
|---|---|---|
| React 19 | `react@19.0.0`, `react-dom@19.0.0` | ✅ Yes |
| Tailwind CSS v4 | `tailwindcss@^4.0.0-alpha.33` + `@tailwindcss/postcss` | ✅ Yes |
| `@/` Import Alias | `"@/*": ["./*"]` in `tsconfig.json` | ✅ Yes |
| Next.js App Router | `next@15.5.29` | ✅ Yes (requires `"use client"` + SSR guards for WebGL) |

---

## 3. Next.js, SSR, WebGL & Mobile Considerations
- **SSR:** Any WebGL/canvas-based Liquid Glass component must be marked `"use client"` and dynamically imported (`next/dynamic` with `{ ssr: false }`) or guarded against `window`/`document` access.
- **WebGL Performance:** Limit active WebGL glass surfaces to key interactive elements (e.g., primary CTAs or floating map preview cards) to avoid GPU memory pressure.
- **Mobile Fallback:** Provide CSS `backdrop-filter` + translucent fallback (`.glass-card`, `.glossy-gold-btn` in `app/globals.css`) on low-power or non-WebGL devices.
- **Accessibility & Reduced Motion:** Respect `prefers-reduced-motion` and maintain WCAG AA contrast on Royal Burgundy (`#541C2D`) and Warm Ivory (`#F8F5F0`).

---

## 4. CROWNEDIA Colour Customisation
All Liquid Glass components must be themed to `DESIGN.md`:
- Royal Burgundy: `#541C2D`
- Deep Burgundy: `#3B1421`
- Dark Wine: `#281018`
- Champagne Gold: `#B9955B`
- Metallic Gold: `#D6B46E`
- Warm Ivory: `#F8F5F0`

---

## 5. Component-by-Component Rollout Plan (Awaiting Approval)
1. **GlassButton** → Enhance `components/ui/GlossyButton.tsx` (Hero & CTA buttons).
2. **GlassCard** → Enhance featured service/location cards on `/` and `/locations`.
3. **GlassTabs** → Enhance `/admin` tab switcher and `/services` category filters.
4. **GlassSearch / GlassInput / GlassSelect** → Enhance `/locations` filter bar and `/quote` form.
5. **GlassBadge** → Enhance availability (`Available` / `Booked`) and category badges.

> **Registry Command (not executed yet):**
> `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json`
