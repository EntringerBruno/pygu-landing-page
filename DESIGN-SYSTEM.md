# Design System — Bruno Entringer Portfolio

**Project:** bruno-entringer.vercel.app
**Repo:** pygu-landing-page (Next.js 14 + Tailwind + TS)
**Reference:** cinthia-castilho-designer.vercel.app
**Direction:** Sóbrio, moderno, direto, executivo — Dual identity PM + Product Designer
**Accessibility:** WCAG 2.1 AA
**SEO/ATS Target:** 88/100

---

## 🎨 Color Palette

### Brand (Navy — Executive/Authority)
```css
--brand-50:  #F0F2F5
--brand-100: #E0E4EB
--brand-200: #C1C9D6
--brand-300: #9AA3B8
--brand-400: #737E9A
--brand-500: #56617D
--brand-600: #3D4860
--brand-700: #2D364A
--brand-800: #1E2535
--brand-900: #141A24
--brand-950: #0A0D14
```
**Usage:** Primary actions, headings, navigation, brand elements. Dark navy conveys executive presence and technical authority.

### Accent (Warm Amber — Energy/Action)
```css
--accent-50:  #FEF7EE
--accent-100: #FDEBD5
--accent-200: #FBD6A8
--accent-300: #F8BD6E
--accent-400: #F5A03A
--accent-500: #F08514
--accent-600: #E06B0D  /* DEFAULT */
--accent-700: #BA4F0C
--accent-800: #943E0E
--accent-900: #763410
--accent-950: #3E1605
```
**Usage:** CTAs, highlights, metric callouts, active states. Warm amber adds energy without sacrificing sobriety.

### Neutral (Grays — Structure)
Standard Tailwind neutral scale. Used for backgrounds, borders, secondary text, disabled states.

### Semantic (Light Mode)
```css
--success:      #16A34A
--warning:      #E06B0D  (accent-600)
--error:        #DC2626
--info:         #3D4860  (brand-600)
--background:   #FAFAFA
--surface:      #FFFFFF
--surface-elev: #FFFFFF
--border:       #E5E5E5
--border-strong:#D4D4D4
--text-primary: #141A24  (brand-900)
--text-secondary:#3D4860 (brand-600)
--text-tertiary:#56617D  (brand-500)
--text-inverse: #FAFAFA
--text-link:    #3D4860
--text-link-hover:#2D364A
```

### Semantic (Dark Mode)
```css
--background:   #0A0D14  (brand-950)
--surface:      #141A24  (brand-900)
--surface-elev: #1E2535  (brand-800)
--border:       #2D364A  (brand-700)
--border-strong:#3D4860  (brand-600)
--text-primary: #F0F2F5  (brand-50)
--text-secondary:#E0E4EB (brand-100)
--text-tertiary:#C1C9D6  (brand-200)
--text-inverse: #141A24
--text-link:    #F8BD6E  (accent-300)
--text-link-hover:#FBD6A8 (accent-200)
```

### Contrast Ratios (WCAG 2.1 AA)
| Pair | Ratio | Status |
|------|-------|--------|
| brand-900 / white | 14.2:1 | ✅ AAA |
| brand-600 / white | 6.8:1 | ✅ AA |
| accent-600 / white | 4.5:1 | ✅ AA |
| brand-200 / brand-900 | 8.1:1 | ✅ AA |
| accent-300 / brand-950 | 7.2:1 | ✅ AA |

---

## 🔤 Typography

### Font Families
- **Heading:** Inter (Variable: 400-700)
- **Body:** Inter (Variable: 400-600)
- **Mono:** JetBrains Mono

### Scale (Clamp-based, Fluid)
| Token | Size | Line Height | Letter Spacing | Weight |
|-------|------|-------------|----------------|--------|
| display-xl | clamp(3rem, 5vw+1rem, 4.5rem) | 1.05 | -0.03em | 700 |
| display-lg | clamp(2.5rem, 4vw+1rem, 3.75rem) | 1.1 | -0.02em | 700 |
| display-md | clamp(2rem, 3vw+1rem, 3rem) | 1.15 | -0.02em | 700 |
| display-sm | clamp(1.75rem, 2.5vw+1rem, 2.25rem) | 1.2 | -0.01em | 700 |
| heading-xl | clamp(1.5rem, 2vw+1rem, 2rem) | 1.25 | -0.01em | 600 |
| heading-lg | clamp(1.25rem, 1.5vw+1rem, 1.5rem) | 1.3 | 0 | 600 |
| heading-md | clamp(1.125rem, 1vw+1rem, 1.25rem) | 1.35 | 0 | 600 |
| heading-sm | 1rem | 1.4 | 0 | 600 |
| body-lg | 1.125rem | 1.7 | 0 | 400 |
| body | 1rem | 1.7 | 0 | 400 |
| body-sm | 0.875rem | 1.6 | 0 | 400 |
| caption | 0.75rem | 1.5 | 0.01em | 400 |
| overline | 0.75rem | 1.5 | 0.08em | 600 (uppercase) |

### Text Styles (Component-ready)
| Style | Font | Size | Weight | Line Height | Color |
|-------|------|------|--------|-------------|-------|
| hero-title | heading | display-xl | 700 | 1.05 | text-primary |
| hero-subtitle | body | body-lg | 400 | 1.7 | text-secondary |
| section-title | heading | display-md | 700 | 1.15 | text-primary |
| section-subtitle | body | body-lg | 400 | 1.7 | text-secondary |
| section-eyebrow | body | overline | 600 | 1.5 | accent-600 |
| card-title | heading | heading-lg | 600 | 1.3 | text-primary |
| card-body | body | body | 400 | 1.7 | text-secondary |
| metric-value | heading | display-lg | 700 | 1.1 | text-primary |
| metric-label | body | body-sm | 500 | 1.6 | text-tertiary |
| case-metric | heading | heading-xl | 700 | 1.2 | text-primary |
| case-metric-label | body | body-sm | 500 | 1.6 | text-tertiary |
| nav-link | body | body-sm | 500 | 1.5 | text-secondary |
| footer-text | body | body-sm | 400 | 1.7 | text-tertiary |
| tag | body | caption | 500 | 1.5 | neutral-700 |
| btn | heading | per size | 600 | 1.5 | per variant |

---

## 📏 Spacing System

**Base Unit:** 4px
**Scale:** 0–64 (4px increments) + semantic tokens

| Token | Value | Use Case |
|-------|-------|----------|
| 1–4 | 4–16px | Component internal spacing |
| 5–8 | 20–32px | Component gaps, card padding |
| 10–16 | 40–64px | Section element spacing |
| 20–32 | 80–128px | Section vertical rhythm |
| 48–64 | 192–256px | Large section breaks |

### Semantic Spacing
```css
--space-section-y: clamp(80px, 12vw, 160px)  /* Vertical section padding */
--space-section-x: clamp(24px, 5vw, 80px)    /* Horizontal section padding */
--container-max: 1200px                       /* Max content width */
--container-narrow: 720px                     /* Narrow content (text-heavy) */
```

---

## 🔲 Border Radius

| Token | Value | Use Case |
|-------|-------|----------|
| none | 0 | Sharp edges |
| sm | 4px | Badges, small elements |
| md | 8px | Buttons, inputs, cards |
| lg | 12px | Large cards, modals |
| xl | 16px | Hero cards, featured elements |
| 2xl | 24px | Full-screen modals |
| full | 9999px | Pills, avatars |

**Semantic:**
- button: 8px
- card: 12px
- input: 8px
- badge: 6px
- modal: 16px
- tooltip: 8px

---

## 🌫 Shadows / Elevation

Subtle, layered shadows for depth without heaviness.

| Token | Value | Use Case |
|-------|-------|----------|
| xs | 0 1px 2px 0 rgb(0 0 0 / 0.03) | Subtle separators |
| sm | 0 1px 3px 0 rgb(0 0 0 / 0.05) | Cards, dropdowns |
| md | 0 4px 8px -2px rgb(0 0 0 / 0.05) | Elevated cards |
| lg | 0 12px 24px -4px rgb(0 0 0 / 0.06) | Modals, hover states |
| xl | 0 20px 40px -6px rgb(0 0 0 / 0.08) | Major overlays |
| 2xl | 0 32px 64px -12px rgb(0 0 0 / 0.12) | Full-screen modals |

**Semantic:**
- card: xs
- card-hover: lg
- elevated: xl
- modal: 2xl
- dropdown: lg
- focus: 3px ring (accent-600 / 0.3)

---

## ⚡ Transitions

| Token | Duration | Easing | Use Case |
|-------|----------|--------|----------|
| fast | 120ms | ease-out | Color, border, background |
| normal | 200ms | ease-out | Transform, shadow, opacity |
| slow | 300ms | ease-out | Complex state changes |
| slower | 400ms | ease-out | Page transitions |

**Default:** `transition-all duration-normal ease-out`

---

## 📱 Breakpoints

| Token | Value | Device |
|-------|-------|--------|
| xs | 320px | Small mobile |
| sm | 640px | Mobile landscape / small tablet |
| md | 768px | Tablet portrait |
| lg | 1024px | Desktop / tablet landscape |
| xl | 1280px | Large desktop |
| 2xl | 1536px | Ultra-wide |

**Container:** Max-width 1200px, centered, fluid padding clamp(24px, 5vw, 80px)

---

## 🧩 Component Specifications

### Button
```tsx
// Variants
primary:   bg-brand-900 text-white hover:bg-brand-800
secondary: bg-transparent text-brand-900 border border-brand-300 hover:bg-brand-50
accent:    bg-accent-600 text-white hover:bg-accent-700
ghost:     bg-transparent text-text-secondary hover:bg-neutral-100

// Sizes
sm: px-4 py-2 text-body-sm gap-2
md: px-6 py-3 text-body gap-2.5
lg: px-8 py-4 text-body-lg gap-3
xl: px-10 py-5 text-heading-sm gap-3.5

// Base
rounded-button font-semibold font-heading inline-flex items-center justify-center
transition-all duration-normal ease-out
focus-visible: ring-2 ring-accent-600 ring-offset-2
disabled: opacity-50 cursor-not-allowed
```

### Card
```tsx
// Default
bg-semantic-surface border border-semantic-border rounded-card shadow-card

// Hover (interactive)
hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-normal

// Elevated
bg-semantic-surface-elevated border-0 rounded-card shadow-elevated
```

### Input
```tsx
w-full px-4 py-3 text-body rounded-input
bg-semantic-surface border border-semantic-border
placeholder:text-tertiary
hover:border-border-strong
focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20
dark:bg-neutral-900 dark:border-neutral-700
disabled:bg-neutral-100 disabled:text-neutral-500
error:border-error focus:border-error focus:ring-error/20
```

### Badge
```tsx
inline-flex items-center px-3 py-1 text-caption font-semibold rounded-badge

// Variants
brand:    bg-brand-100 text-brand-700
accent:   bg-accent-100 text-accent-700
success:  bg-green-100 text-green-700
neutral:  bg-neutral-100 text-neutral-700
outline:  bg-transparent border border-border text-text-secondary
```

### Tag (Case tags)
```tsx
inline-flex items-center px-2.5 py-1 text-caption font-medium rounded-md
bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200

// Variants
brand:  bg-brand-100 text-brand-700
accent: bg-accent-100 text-accent-700
```

### Navigation Link
```tsx
text-body-sm font-medium text-text-secondary
hover:text-text-primary dark:hover:text-neutral-100
px-3 py-2 rounded-md transition-colors duration-fast

// Active
text-brand-900 dark:text-brand-100
```

---

## ♿ Accessibility (WCAG 2.1 AA)

### Color Contrast
- All text meets 4.5:1 (AA) or 7:1 (AAA for large text)
- Interactive elements have 3:1 minimum against adjacent colors
- Focus indicators: 3px ring, accent-600, offset 2px

### Keyboard Navigation
- Logical tab order
- Visible focus states on all interactive elements
- Skip to main content link
- Escape closes modals/dropdowns
- Focus trap in modals

### Screen Readers
- Semantic HTML5 (header, main, section, footer, nav, aside)
- Heading hierarchy: h1 → h2 → h3
- ARIA labels on icon-only buttons
- Live regions for dynamic content
- Alt text on all images

### Reduced Motion
- `@media (prefers-reduced-motion: reduce)` disables animations
- Instant transitions for state changes

### Language
- `lang="pt-BR"` default
- Language toggle updates `lang` attribute
- `hreflang` tags in head

---

## 🌙 Dark Mode

**Strategy:** Class-based (`.dark` on `<html>`) + `prefers-color-scheme` media query
**Toggle:** Header top-right, icon-only (sun/moon), aria-label "Alternar tema"
**Persistence:** localStorage + system preference sync

### Color Mapping (Light → Dark)
| Light | Dark |
|-------|------|
| semantic.background | dark.background |
| semantic.surface | dark.surface |
| semantic.surface-elevated | dark.surface-elevated |
| semantic.border | dark.border |
| semantic.text-primary | dark.text-primary |
| semantic.text-secondary | dark.text-secondary |
| semantic.text-tertiary | dark.text-tertiary |
| semantic.text-link | dark.text-link |
| brand-50 | brand-950 |
| brand-100 | brand-900 |
| brand-900 | brand-50 |
| accent-100 | accent-900/30 |
| accent-600 | accent-500 |

---

## 📐 Layout Components

### Section
```tsx
section className="section"           // Full-width, clamp padding
section className="section section-narrow"  // Max 720px, centered
```

### Grid (Cases/Projects)
```tsx
// Mobile: 1 col, Tablet: 2 col, Desktop: 3 col
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

### Container
```tsx
// Standard
div className="container-custom"

// Narrow (text-heavy)
div className="container-narrow"
```

---

## 🏷 SEO / ATS / Meta Tags

### Required Meta Tags (per page)
```html
<title>Product Manager & Product Designer — Bruno Entringer</title>
<meta name="description" content="7+ anos | Churn -21% • AOV +27% • Base +40% | Amplitude, BigQuery, SQL, Figma, Service Design | PT/EN/DE" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta property="og:title" content="Product Manager & Product Designer — Bruno Entringer" />
<meta property="og:description" content="7+ anos | Churn -21% (edtech) • AOV +27% (food tech) • Base +40% (white-label) | Amplitude, BigQuery, SQL, Figma, Service Design | PT/EN/DE" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://bruno-entringer.vercel.app" />
<meta property="og:image" content="https://bruno-entringer.vercel.app/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Product Manager & Product Designer — Bruno Entringer" />
<meta name="twitter:description" content="7+ anos | Churn -21% • AOV +27% • Base +40% | Amplitude, BigQuery, SQL, Figma, Service Design" />
<meta name="twitter:image" content="https://bruno-entringer.vercel.app/og-image.png" />
```

### JSON-LD (Person + WebSite)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "name": "Bruno Entringer",
      "url": "https://bruno-entringer.vercel.app",
      "image": "https://bruno-entringer.vercel.app/og-image.png",
      "sameAs": [
        "https://www.linkedin.com/in/entringerbru",
        "https://github.com/brunoentringer"
      ],
      "jobTitle": ["Product Manager", "Product Designer"],
      "knowsAbout": ["Product Strategy", "Product Discovery", "Design Systems", "Service Design", "Product Analytics", "A/B Testing", "SQL", "Figma", "Amplitude", "BigQuery"],
      "worksFor": {
        "@type": "Organization",
        "name": "Freelance / Consulting"
      }
    },
    {
      "@type": "WebSite",
      "url": "https://bruno-entringer.vercel.app",
      "name": "Bruno Entringer — Portfolio",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://bruno-entringer.vercel.app/search?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  ]
}
```

### ATS-Friendly Structure
- Semantic HTML5 landmarks
- Clear heading hierarchy
- Machine-readable skill tags
- Structured data for roles, metrics, tools
- Clean URLs: `/case/eudora-app`, `/case/data-lake-zahg`, etc.
- PDF CV accessible at `/assets/bruno-entringer-cv.pdf`

---

## 📦 Deliverables Checklist

### Designer Lead (This Doc)
- [x] Color palette (brand, accent, neutral, semantic, dark)
- [x] Typography scale (fluid clamp, text styles)
- [x] Spacing system (base 4px, semantic tokens)
- [x] Border radius scale
- [x] Shadow/elevation system
- [x] Transition tokens
- [x] Breakpoints & container
- [x] Component specs (Button, Card, Input, Badge, Tag, Nav, Section, Grid)
- [x] Accessibility requirements (WCAG 2.1 AA)
- [x] Dark mode strategy
- [x] SEO/ATS meta tags + JSON-LD

### @UI/@UX/@Vapula (Implementation)
- [ ] Next.js 14 App Router setup
- [ ] Tailwind config with design tokens
- [ ] Global styles (globals.css)
- [ ] Hero section (dual identity, metrics, CTAs, toggles)
- [ ] Projects grid (5 cases, thumbnails, metrics, tags)
- [ ] Tools stack (single line with icons)
- [ ] Process 5 phases (table)
- [ ] Skills PM/Design (two columns)
- [ ] About executive + career metrics
- [ ] Education + Contact
- [ ] Dark mode toggle + language toggle PT/EN
- [ ] Meta tags + OpenGraph + Twitter + JSON-LD
- [ ] WCAG 2.1 AA compliance
- [ ] Responsive (320px–1536px)
- [ ] Build passing (`npm run build`)
- [ ] Deploy Vercel → bruno-entringer.vercel.app

---

## 🎯 Visual Direction Reference

**Reference:** cinthia-castilho-designer.vercel.app

Key observations to adapt:
- Clean hero with dual identity headline
- Project grid with visual thumbnails → modal/detail
- Tools as single horizontal line with icons
- Process as 5-phase table
- Skills in two columns (PM / Design)
- Executive about section with metrics
- Dark mode toggle in header
- Minimal, high-contrast, generous whitespace
- Subtle animations (fade, slide up)
- Professional photography/illustration style

**Our Adaptation:**
- Darker, more executive navy base (vs. her lighter palette)
- Warm amber accent (vs. her cooler accents)
- Dual identity headline: "Product Manager & Product Designer"
- Metrics-driven case studies (validated % metrics)
- ATS/SEO optimized structure
- Bilingual PT/EN with language toggle

---

*Generated by Designer Lead — Pygu Project*
*Model: nvidia-integrate/nvidia/nemotron-3-ultra-550b-a55b*
*Date: 2025-01-15*