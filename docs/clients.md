# CROWNEDIA — Clients (`docs/clients.md`)

- **Routes:** `/clients` (`app/clients/page.tsx`) and homepage carousel (`components/home/ClientsMarquee.tsx`)
- **Data Source:** `lib/data/clients.ts` (`CLIENT_LOGOS`, **23** unique clients)
- **Assets:** `public/images/clients/*.png` (20 transparent PNGs + 3 brand-background preserved PNGs: `elephantine-wide.png` `#474746`, `chennai-amirta.png` `#E32227`, `paarr-hypermarket-wide.png` `#E41E2D`). Original square source PNGs (`elephantine.png`, `paarr-hypermarket.png`) are retained untouched.
- **Clients Page Grid:** `5` columns desktop / `3` tablet / `2` mobile inside Warm Ivory band between Royal Burgundy hero and stats strip.
- **Homepage Carousel:** Smooth infinite left-to-right CSS marquee (`animate-marquee-ltr`), pause-on-hover, `prefers-reduced-motion` support, `aria-hidden="true"` on the cloned loop half.
