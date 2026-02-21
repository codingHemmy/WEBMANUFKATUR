# CLAUDE.md — WEBMANUFKATUR

AI assistant reference for this codebase. Read this before making changes.

---

## Project Overview

**WEBMANUFKATUR** is a design-focused single-page application (SPA) built as a portfolio/marketing website for a digital agency. It is early-stage (one initial commit) with a premium dark-themed aesthetic.

---

## Technology Stack

| Layer | Technology | Version |
|---|---|---|
| UI Framework | React | 19.2.0 |
| Router | React Router DOM | 7.12.0 |
| Build Tool | Vite | 7.2.4 |
| Animations | Framer Motion | 12.24.11 |
| Animations (advanced) | GSAP | 3.14.2 |
| Smooth Scroll | Lenis | 1.3.17 |
| Math utilities | math.js | 15.1.0 |
| Linting | ESLint | 9.39.1 |

**Language**: JavaScript (JSX). TypeScript type packages are installed as dev deps but TypeScript is not enabled.

---

## Package Manager

**pnpm is preferred** (`pnpm-lock.yaml` is the canonical lock file). A `package-lock.json` also exists but pnpm should be used for all installs.

```bash
pnpm install       # install dependencies
pnpm dev           # start dev server (HMR)
pnpm build         # production build → dist/
pnpm preview       # serve production build locally
pnpm lint          # run ESLint on all .js/.jsx files
```

---

## Directory Structure

```
WEBMANUFKATUR/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   └── bg.png          # Fixed background texture
│   │   └── react.svg
│   ├── components/
│   │   ├── BentoGrid/
│   │   │   ├── BentoGrid.jsx
│   │   │   └── BentoGrid.module.css
│   │   ├── ChromaGrid/
│   │   │   ├── ChromaGrid.jsx          # Not yet used in App.jsx
│   │   │   └── ChromaGrid.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.module.css
│   │   ├── GradualBlur/
│   │   │   └── GradualBlur.jsx         # Complex blur overlay, no CSS module
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.module.css
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.module.css
│   │   ├── Layout/
│   │   │   ├── Cursor.jsx              # Custom animated cursor
│   │   │   └── Layout.jsx              # Lenis smooth scroll wrapper
│   │   └── Work/
│   │       ├── WorkSection.jsx
│   │       └── WorkSection.module.css
│   ├── App.jsx                         # Root component, page composition
│   ├── App.css                         # Legacy (not actively used)
│   ├── index.css                       # Global styles + CSS custom properties
│   └── main.jsx                        # React entry point
├── index.html
├── vite.config.js
├── eslint.config.js
├── package.json
├── pnpm-lock.yaml
└── package-lock.json
```

---

## Application Architecture

### Page Composition (`src/App.jsx`)

```
<div.app>
  <Cursor />                    ← Fixed custom cursor (outside Layout)
  <Layout>                      ← Lenis smooth scroll wrapper
    <Header />                  ← Fixed top nav
    <main>
      <Hero />                  ← Full-screen hero section
      <BentoGrid />             ← Services/capabilities grid
      <WorkSection />           ← Case studies / portfolio
    </main>
    <Footer />
  </Layout>
  <GradualBlur ... />           ← Fixed bottom blur overlay (z-index: 9999+)
```

### Component Roles

| Component | Role |
|---|---|
| `Layout` | Initialises Lenis smooth scroll; wraps all page content |
| `Cursor` | Tracks mouse, renders dot + crosshair via Framer Motion; hides on pointer elements |
| `Header` | Fixed nav with brand logo (Cinzel) and CTA button; slides in via Framer Motion |
| `Hero` | Full-screen branded headline, status indicator, scroll prompt |
| `BentoGrid` | Services/capabilities presented as a CSS grid |
| `WorkSection` | Project showcase cards |
| `Footer` | Contact info and legal links |
| `GradualBlur` | Highly configurable layered backdrop-filter blur overlay |
| `ChromaGrid` | Built but **not yet wired into App.jsx** |

---

## Styling Conventions

### CSS Modules (component styles)
Every component has a co-located `ComponentName.module.css`. Import as:
```jsx
import styles from './Header.module.css';
// Usage:
<div className={styles.someClass} />
```

### Global Design Tokens (`src/index.css`)

All colours, fonts, and spacing are defined as CSS custom properties on `:root`. **Always use these variables; never hardcode values.**

```css
/* Colors */
--bg-deep:          #020408   /* primary background */
--bg-card:          rgba(15, 23, 42, 0.3)
--bg-card-hover:    rgba(56, 189, 248, 0.05)
--text-main:        #F8FAFC
--text-secondary:   #94A3B8
--accent:           #38BDF8   /* electric ice blue */
--border:           #1E293B

/* Typography */
--font-hero:        'Inter', sans-serif
--font-body:        'Inter', sans-serif
--font-brand:       'Cinzel', serif    ← logo, hero title

/* Spacing */
--spacing-container: 4vw
--spacing-section:   100px
```

### Utility Classes (global)

```css
.container        /* max-width 1920px, horizontal padding 4vw */
.glass            /* glassmorphism: dark bg + backdrop-blur + border */
.text-gradient    /* white→slate gradient text */
.uppercase-label  /* 11px uppercase tracking label */
```

### Cursor Override
The body sets `cursor: none`. All interactive elements (`a`, `button`, `[role="button"]`) also set `cursor: none`. The `Cursor` component provides the custom cursor UI.

---

## Animation Patterns

### Framer Motion
Used for entrance animations and interactive transitions. Standard pattern:

```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
/>
```

Header uses a custom cubic-bezier: `ease: [0.16, 1, 0.3, 1]`.

### GSAP
Imported but not actively used in existing components. Available for scroll-triggered animations or complex timeline sequences.

### Lenis (Smooth Scroll)
Initialised in `Layout.jsx` via `useEffect`. Config: `duration: 1.2`, custom easing, `smoothTouch: false`. The RAF loop is started manually via `requestAnimationFrame`. Always clean up with `lenis.destroy()` in the effect's return.

---

## GradualBlur Component

A self-contained, highly configurable blur overlay. It generates multiple absolutely-positioned `div`s with `backdrop-filter: blur()` and mask gradients to create a smooth edge blur.

**Key props:**
- `target`: `'parent'` (absolute) or `'page'` (fixed, full viewport)
- `position`: `'top'` | `'bottom'` | `'left'` | `'right'`
- `height`: CSS length string (e.g. `'5rem'`)
- `strength`: blur multiplier (default `2`)
- `curve`: `'linear'` | `'bezier'` | `'ease-in'` | `'ease-out'` | `'ease-in-out'`
- `preset`: shorthand config key (see `PRESETS` object in the file)

**Known issue**: A `console.log` debug statement is present in the blur-div render loop (`GradualBlur.jsx:164`). Remove before production.

---

## ESLint Configuration

Uses ESLint v9 flat config format (`eslint.config.js`). Applies to `**/*.{js,jsx}`.

Active rules beyond recommended:
- `no-unused-vars`: error, with `varsIgnorePattern: '^[A-Z_]'` (uppercase/underscore vars are allowed — covers React import in JSX files)

Ignored directories: `dist/`

Run: `pnpm lint`

---

## Known Gaps / Not Configured

- **No test framework** — no Vitest, Jest, or React Testing Library
- **No CI/CD** — no GitHub Actions or deployment pipeline
- **No TypeScript** — `@types/react` and `@types/react-dom` are installed but unused; the project is plain JS/JSX
- **No environment variables** — no `.env` files or Vite env usage
- **ChromaGrid** — component exists but is not used in `App.jsx`
- **`App.css`** — present but not imported; effectively dead code

---

## Git Workflow

- **Main branch**: `master`
- **Feature branches**: `claude/<description>` format

```bash
git checkout -b claude/my-feature
# ... make changes ...
git add <specific files>
git commit -m "descriptive message"
git push -u origin claude/my-feature
```

Do not use `git add .` or `git add -A` without reviewing what will be staged.

---

## Development Notes

1. **Inline styles vs CSS Modules**: The codebase mixes both. Prefer CSS Modules for new styles; use inline styles only for dynamic/computed values.
2. **No React.StrictMode**: `main.jsx` does not wrap the app in `<StrictMode>`. Be aware effects will not double-fire in development.
3. **Font loading**: Fonts are loaded from Google Fonts via `@import` in `index.css`. They are not self-hosted.
4. **Background image**: The page background (`bg.png`) is rendered via a CSS `body::before` pseudo-element with a darkening overlay on `body::after`. Do not add a background directly to `body`.
5. **Z-index layers**: Custom cursor sits at `z-index: 10000–10001`. GradualBlur in `page` mode sits at `z-index: config.zIndex + 100` (currently `9999 + 100 = 10099`). Be mindful when adding new fixed/absolute elements.
