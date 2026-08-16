# TUTTI — AI Automation & Web Design Studio

A minimalist, high-performance single-page site with a brutalist monochrome
aesthetic. Functions as a digital business card + portfolio entry point.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS variables for theming, `@theme inline`)
- **Framer Motion** — component fades / staggered reveals / slide-in panel
- **GSAP + ScrollTrigger** — subtle parallax (dynamically imported / code-split)
- **Lenis** — site-wide smooth scrolling
- **next-intl** — PT-BR / EN, switched client-side with **no page reload**
- Fonts: **Space Grotesk** (display), **Inter** (body), **Space Mono** (labels)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint
```

## Design system

Palette (all UI is greyscale; accents reserved for CTAs / hover / emphasis):

| Token         | Value     | Use                    |
| ------------- | --------- | ---------------------- |
| Jet           | `#292929` | Foreground / dark base |
| Davy's Gray   | `#585757` | Muted text             |
| Linen         | `#F5ECE4` | Background             |
| Pumpkin       | `#FC6A0A` | Accent (CTA / hover)   |
| Golden Gate   | `#E74504` | Accent-strong / errors |

Tokens live as CSS variables in `src/app/globals.css` and are exposed to
Tailwind via `@theme inline` (e.g. `bg-jet`, `text-accent`, `border-line`).

## Structure

```
src/
  app/
    layout.tsx            # fonts + providers + metadata
    page.tsx              # section composition (below-fold code-split)
    globals.css           # theme tokens, brutalist utilities, reduced-motion
    api/contact/route.ts  # stub contact endpoint (swap for Formspree/Resend)
  components/
    layout/               # Header, SettingsPanel (slide-in), Footer
    sections/             # Hero, About, Services, Process, Contact, ContactForm
    motion/               # Reveal, Stagger, Parallax
    providers/            # SmoothScrollProvider (Lenis)
  i18n/
    LocaleProvider.tsx    # client locale context + NextIntlClientProvider
    messages/{en,pt}.ts   # all copy
  lib/
    site.ts               # contact + brand constants
    usePrefersReducedMotion.ts
```

## Localization

Language is held in a client context (`useLocale`) and persisted to
`localStorage`. Switching updates messages and `<html lang>` instantly with no
navigation. Toggle it from the **Settings** panel (gear icon, top-right).
Default locale is **PT-BR**; the browser language is used as a first-visit hint.

## Contact

Update phone / email / socials in `src/lib/site.ts`. The form posts to
`/api/contact`, which validates and logs the submission — wire it to your email
or CRM provider for production.

## Accessibility & performance

- Respects `prefers-reduced-motion` (animations + smooth scroll disabled).
- Keyboard-navigable, ARIA labels on icon buttons, focus-visible rings.
- GSAP is dynamically imported; below-fold sections are code-split.
- Mobile-first responsive layout.
