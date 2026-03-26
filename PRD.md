# Product Requirements Document: Growth Engineering & AI Architecture Consultancy Website

**Version:** 1.0.0
**Date:** 2026-03-26
**Status:** Ready for Engineering
**Authors:** Product, UX Architecture, Frontend Engineering

---

## Table of Contents

1. [Design System Rationale](#1-design-system-rationale)
2. [Anti-Vibe-Code Manifesto](#2-anti-vibe-code-manifesto)
3. [Full PRD](#3-full-prd)
   - 3.1 [Executive Summary](#31-executive-summary)
   - 3.2 [Target Audience & User Personas](#32-target-audience--user-personas)
   - 3.3 [Site Architecture & Page Map](#33-site-architecture--page-map)
   - 3.4 [Page-by-Page Wireframe Specifications](#34-page-by-page-wireframe-specifications)
   - 3.5 [Design Tokens](#35-design-tokens)
   - 3.6 [Component Inventory](#36-component-inventory)
   - 3.7 [Content Strategy](#37-content-strategy)
   - 3.8 [Technical Specifications](#38-technical-specifications)
   - 3.9 [@21st-dev/magic Integration Plan](#39-21st-devmagic-integration-plan)
   - 3.10 [Launch Checklist](#310-launch-checklist)

---

## 1. Design System Rationale

### Framework Selection: Next.js 15+ App Router

**Choice:** Next.js (current stable: v16.2.1) with the App Router architecture.

**Justification:** The Next.js App Router, documented at [nextjs.org/docs/app/getting-started](https://nextjs.org/docs/app/getting-started), provides the React Server Components (RSC) model as the default rendering strategy. Per the Next.js documentation: "By default, layouts and pages are Server Components, which lets you fetch data and render parts of your UI on the server, optionally cache the result, and stream it to the client" ([Server and Client Components docs](https://nextjs.org/docs/app/getting-started/server-and-client-components)).

This matters for a consultancy site because:

- **Performance:** Server Components send zero JavaScript to the client for static content. Our site is 90% informational — case studies, service descriptions, team bios. These render as pure HTML with no hydration cost. Only interactive elements (contact forms, navigation menus, animation triggers) use the `'use client'` directive.
- **SEO:** Server-rendered HTML is immediately crawlable. The App Router's built-in `metadata` API and `opengraph-image` file conventions ([Project Structure docs](https://nextjs.org/docs/app/getting-started/project-structure)) give us programmatic control over every page's OG tags and structured data.
- **File-based routing:** The App Router's conventions — `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx` — eliminate routing boilerplate. Route groups `(marketing)` let us organize pages by business concern without affecting URL slugs.
- **Font optimization:** `next/font` provides automatic self-hosting with zero layout shift via `font-display: swap` and CSS `size-adjust` properties, critical for our typography-heavy design.

**Alternatives considered and rejected:**
- **Astro:** Superior static performance but lacks the React component ecosystem needed for shadcn/ui integration. No native RSC support.
- **Remix:** Strong data loading primitives but smaller ecosystem, fewer deployment targets, and no equivalent to Vercel's edge network for global latency.
- **SvelteKit:** Different component model would prevent use of Radix UI primitives entirely.

### Styling: Tailwind CSS v4

**Choice:** Tailwind CSS v4.2 with the new CSS-first configuration model.

**Justification:** Tailwind CSS v4, documented at [tailwindcss.com/docs](https://tailwindcss.com/docs/installation), introduces the `@theme` directive — a CSS-native approach to defining design tokens that simultaneously creates CSS custom properties and generates utility classes ([Theme docs](https://tailwindcss.com/docs/theme)).

Key v4 features we depend on:

```css
@import "tailwindcss";

@theme {
  --color-*: initial;        /* Clear defaults — we own the full palette */
  --font-sans: "Inter", sans-serif;
  --font-mono: "Geist Mono", monospace;
  --color-background: oklch(0.13 0.01 260);
  --color-surface: oklch(0.17 0.01 260);
  --spacing: 4px;            /* Base unit: all spacing derives from this */
}
```

Per the Tailwind v4 docs, each `--color-*` variable automatically generates `bg-*`, `text-*`, `border-*`, `fill-*`, and `ring-*` utilities. Each `--radius-*` generates `rounded-*` utilities. This replaces the JavaScript `tailwind.config.js` entirely with type-safe CSS.

The `--*: initial` pattern (documented under "Replacing an Entire Namespace") lets us replace Tailwind's default color palette with our own semantic tokens, preventing accidental use of generic colors like `bg-blue-500`.

### Component System: shadcn/ui

**Choice:** shadcn/ui as the component methodology (not dependency).

**Justification:** Per [ui.shadcn.com/docs](https://ui.shadcn.com/docs): "This is not a component library. It is how you build your component library." Components are copied into the codebase via the CLI (`npx shadcn@latest add button`), giving us full ownership of the source code. There is no `node_modules` dependency to version-lock against.

This matters because:

- **Customization depth:** We modify component internals directly. A `Button` variant for our brand doesn't require wrapper components or style overrides fighting library CSS specificity.
- **AI-readability:** The docs note: "An AI model can learn how your components work and suggest improvements or even create new components that integrate with your existing design." This is directly relevant — we're building a site for an AI consultancy, and our codebase should demonstrate the modularity we sell.
- **Radix UI foundation:** Every interactive shadcn/ui component (Dialog, DropdownMenu, Tabs, Tooltip, etc.) delegates accessibility behavior to Radix UI primitives under the hood.

### Accessibility Layer: Radix UI Primitives

**Choice:** Radix UI primitives as the accessibility substrate for all interactive components.

**Justification:** Per [radix-ui.com/primitives/docs/overview/introduction](https://www.radix-ui.com/primitives/docs/overview/introduction): Radix primitives "adhere to the WAI-ARIA design patterns where possible" and handle "aria and role attributes, focus management, and keyboard navigation."

Per the [Radix Accessibility docs](https://www.radix-ui.com/primitives/docs/overview/accessibility): Components are "tested in a wide selection of modern browsers and commonly used assistive technologies." Focus management is intelligent — for example, "in AlertDialog, when the modal is opened, focus is programmatically moved to a Cancel button element to anticipate a response to the prompt."

Specific guarantees we rely on:
- **Dialog:** Focus trap, Escape to close, return focus to trigger on close
- **DropdownMenu:** Arrow key navigation, typeahead search, sub-menu support
- **Tabs:** Arrow key tab switching, automatic ARIA `tablist`/`tab`/`tabpanel` roles
- **Tooltip:** Delay management, portal rendering, screen reader announcements
- **NavigationMenu:** Semantic `<nav>` wrapper, keyboard arrow navigation, viewport tracking

### Animation: Motion for React (v12)

**Choice:** Motion for React (package: `motion`, v12.37.0), the successor to Framer Motion.

**Justification:** Per [motion.dev/docs/react-quick-start](https://motion.dev/docs/react-quick-start), Motion provides:

- **Layout animations:** The `layout` prop detects DOM layout changes and animates between states using transforms with automatic scale-distortion correction. `layoutId` enables shared-element transitions between routes.
- **Gesture system:** `whileHover`, `whileTap`, `whileInView` provide declarative interaction states without manual event listener management.
- **Scroll animations:** `whileInView` for viewport-triggered reveals, `useScroll()` for parallax and scroll-linked progress indicators.
- **AnimatePresence:** Wrapping components enables `exit` animations when React unmounts them — critical for page transitions and modal dismissals.
- **Performance:** "Hybrid engine leveraging Web Animations API and ScrollTimeline for 120fps performance" with JavaScript fallback for spring physics and gesture tracking.

We use Motion sparingly — only for meaningful state transitions, not decorative flourish.

### Typography: Inter + Geist Mono

**Primary typeface: Inter.** Per [rsms.me/inter](https://rsms.me/inter/): Inter is "a workhorse of a typeface carefully crafted & designed for a wide range of applications, from detailed user interfaces to marketing & signage." It supports variable font technology (`InterVariable`), 2000+ glyphs across 147 languages, and extensive OpenType features including tabular figures (`tnum`) for data-heavy tables, contextual alternates (`calt`) for intelligent punctuation, and character variants (`cv01`–`cv13`) for disambiguation.

**Monospace typeface: Geist Mono.** Per [vercel.com/font](https://vercel.com/font): Geist embodies "simplicity, minimalism, and speed" from Swiss design traditions. Geist Mono is purpose-built for code readability. Integration via `next/font`:

```tsx
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
```

We use Inter for all body and heading text. Geist Mono appears only in code snippets, technical diagrams, and the MCP integration architecture visualizations — reinforcing the engineering credibility of the consultancy.

---

## 2. Anti-Vibe-Code Manifesto: What This Site Must NOT Look Like

### Design Inspiration Benchmarks

Using @21st-dev/magic component search, we evaluated enterprise SaaS and B2B consulting site patterns. The following exemplary patterns emerged from high-quality components:

1. **SaaS Template (21st.dev):** Fixed navigation with `backdrop-blur-md`, semantic color hierarchy (`text-white/60` for secondary nav items), restrained gradient usage limited to a single headline treatment, and a clear visual hierarchy between navigation → headline → supporting copy → CTA → product screenshot.

2. **Landing Page patterns (21st.dev):** Motion-based `fadeIn` variants (`{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }`) with `staggerContainer` for grouped reveals. These demonstrate purposeful animation — elements entering as the user scrolls to them, not playing on loop.

3. **Dark professional templates (21st.dev):** Consistent use of `bg-black` with `border-gray-800/50` surface separation, `text-white` for primary content with `text-gray-400` / `text-white/60` for secondary content. No more than two accent colors. Typography does the heavy lifting — not illustration.

### Specific Anti-Patterns: DO NOT DO THIS

#### Color Palette Crimes

| Crime | Why It Fails | What To Do Instead |
|-------|-------------|-------------------|
| Rainbow gradient backgrounds (`bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500`) | Signals consumer app, not enterprise consultancy. Undermines trust. | Single-hue accent with 2-3 tonal variations. Our accent is a controlled warm amber. |
| Neon green on black (#00ff00 on #000) | "Hacker aesthetic" is a cliche. Unreadable at small sizes. WCAG AA failure at body text scale. | Muted, warm neutrals for text. Accent only at interactive affordances. |
| Blue-purple gradients for every CTA | Generic. Indistinguishable from every AI startup launched in 2023-2025. | Solid, high-contrast buttons with clear hover states. |
| Using Tailwind's default palette (`blue-500`, `gray-100`) | Signals a prototype, not a production site. Every Next.js tutorial looks like this. | Custom semantic tokens defined in `@theme`. No default Tailwind colors should appear anywhere. |
| Low-contrast text (`text-gray-400` on `bg-gray-900` for body copy) | WCAG AA requires 4.5:1 ratio for body text. `gray-400` on `gray-900` is ~3.5:1. | `text-gray-300` minimum on dark backgrounds. Test every combination. |

#### Layout Crimes

| Crime | Why It Fails | What To Do Instead |
|-------|-------------|-------------------|
| Hero section with centered text + gradient blob background + floating mockup | This is the default output of every AI landing page generator. It communicates nothing specific. | Text-led hero with a specific, quantified value proposition. Architecture diagram or data flow visualization below — not a mockup screenshot. |
| Three-column card grid with emoji icons (brain emoji, rocket emoji, chart emoji) | Infantile. No enterprise buyer takes you seriously with emoji as visual language. | Icon-free service descriptions. If icons are needed, use Lucide icons at 20px with `stroke-width: 1.5`. |
| Full-bleed sections alternating light/dark with no content hierarchy | Creates visual noise. User can't distinguish sections by importance. | Consistent background. Use spacing, typography scale, and subtle `border-b border-border` to separate sections. |
| Sticky header that takes up 80px+ of vertical space | On a 768px mobile viewport, 80px is 10% of the screen permanently consumed by navigation. | 56px max header height. Collapse to hamburger below `md` breakpoint. Use `backdrop-blur-sm` for transparency. |
| "Bento grid" layouts for services or features | Overused to the point of meaninglessness. Irregular grid sizes suggest visual creativity over information architecture. | Standard `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` for equal-weight items. Full-width sections for hierarchically important content. |
| Parallax scrolling on every section | Disorienting. Causes motion sickness (vestibular disorders). Actively hostile to users with `prefers-reduced-motion`. | Respect `prefers-reduced-motion: reduce` per Radix/Motion docs. Use `whileInView` fade-ins only. No parallax. |

#### Copy Crimes

| Crime | Why It Fails | What To Do Instead |
|-------|-------------|-------------------|
| "Revolutionize your workflow with AI" | Empty. What workflow? Whose? How? | "Connect your Salesforce pipeline data to Claude in 48 hours. No CSV exports." |
| "Harness the power of artificial intelligence" | 2019 called. Every company claims this. | "We build MCP integrations that give Claude direct access to your SEC filing database." |
| "Unleash the potential of your data" | Anthropomorphizing data is meaningless marketing speak. | "Your compliance team searches 10,000 regulatory documents in Claude instead of Westlaw." |
| "AI-powered solutions for the modern enterprise" | No specificity. Could describe any company. | "MCP integration stacks for legal, patent, and financial research teams using Claude." |
| "We're not just another AI company" | If you have to say it, you are. | Don't say it. Show differentiation through specifics: named clients (with permission), quantified outcomes, technical architecture diagrams. |
| Lorem Ipsum anywhere in production | Signals incomplete work. | Every section has real copy drafted before design begins. See Section 3.7. |

#### Animation Crimes

| Crime | Why It Fails | What To Do Instead |
|-------|-------------|-------------------|
| Typewriter text effect on hero headline | Slows down comprehension. User must wait to read your value prop. Accessibility nightmare for screen readers. | Static headline. Instant. Readable. |
| Elements bouncing/pulsing continuously | Distracting. Signals notification urgency where there is none. | Single-fire `whileInView` animations only. Once an element has appeared, it stays still. |
| 3D rotating cards on hover | Performance-expensive transforms for zero information gain. | Subtle `scale(1.02)` with `box-shadow` elevation change. 200ms `ease-out`. |
| Page transition animations longer than 300ms | Feels sluggish. Users perceive >300ms transitions as "slow." | 150-250ms for micro-interactions. 300ms max for page-level transitions. |

#### Semantic Markup Requirements (per shadcn/ui + Radix docs)

Per shadcn/ui's Radix foundation and the Radix accessibility documentation:

- Every interactive element must have an accessible name (via visible label, `aria-label`, or `aria-labelledby`)
- Navigation must use `<nav>` with `aria-label` distinguishing primary from footer nav
- Forms must use `<label>` elements associated via `htmlFor`, not placeholder-only inputs
- Modals must trap focus and return it to the trigger on close (Radix Dialog handles this)
- Skip navigation link must be the first focusable element in the document
- All images must have `alt` text (descriptive for content images, `alt=""` for decorative)
- Color must never be the sole indicator of meaning (links, errors, status)

---

## 3. Full PRD

### 3.1 Executive Summary

This website is the digital presence of a Growth Engineering & AI Architecture consultancy that specializes in building Model Context Protocol (MCP) integration stacks connecting enterprise data sources to Claude. The site must convert three audiences — AI startup CTOs, enterprise compliance officers, and R&D engineering leaders — by communicating technical depth, domain expertise across legal/compliance/patent/financial research verticals, and a clear engagement model. Success means: (1) qualified inbound leads from Series A+ AI companies averaging 2+ per week within 90 days of launch, (2) a Lighthouse performance score above 95 on every page, and (3) zero WCAG 2.1 AA accessibility violations.

### 3.2 Target Audience & User Personas

#### Persona 1: Series A/B AI Startup CTO

| Attribute | Detail |
|-----------|--------|
| **Name** | Alex Chen |
| **Title** | Co-founder & CTO, Series B AI startup (legal-tech vertical) |
| **Funding** | $18M Series B, closed 3 months ago |
| **Team** | 12 engineers, 2 focused on integrations |
| **Goals** | Ship Claude-powered features to enterprise clients within the quarter. Needs MCP integrations to connect client data (Salesforce, SharePoint, internal databases) to Claude without building a data pipeline team. |
| **Pain Points** | Integration engineers are expensive and slow to hire. Building MCP servers from scratch takes months. Every enterprise client has different data sources. Internal team lacks Claude API + MCP expertise. |
| **First 10 seconds** | Needs to see: (1) "These people build MCP integrations" stated plainly, (2) evidence of technical depth — an architecture diagram or named technologies, (3) a recognizable vertical they serve (legal, financial, patent). |
| **Decision criteria** | Technical credibility, speed to deployment, prior MCP integration experience, pricing model clarity. |

#### Persona 2: Chief Compliance Officer at a Regulated Financial Institution

| Attribute | Detail |
|-----------|--------|
| **Name** | Sarah Okonkwo |
| **Title** | Chief Compliance Officer, mid-tier regional bank ($8B AUM) |
| **Team** | 25-person compliance department, no AI/ML engineering resources |
| **Goals** | Reduce time-to-review for regulatory change analysis. Currently, her team manually reads 200+ regulatory updates per month across CFPB, OCC, FDIC, and state regulators. Wants Claude to surface relevant changes and draft initial impact assessments. |
| **Pain Points** | Board is pushing for AI adoption but risk committee demands audit trails. Existing AI vendors are black boxes. Needs explainability on how data flows from regulatory sources into Claude and what Claude can access. |
| **First 10 seconds** | Needs to see: (1) "regulatory" or "compliance" language in the hero or navigation, (2) evidence of understanding regulated industries (SOC 2, data residency, audit logging mentioned), (3) a human contact point — not a chatbot, not a self-serve demo. |
| **Decision criteria** | Data governance controls, audit trail capabilities, compliance with financial regulations, references from similar institutions, clear data flow documentation. |

#### Persona 3: VP of Engineering at a Fortune 500 R&D Team

| Attribute | Detail |
|-----------|--------|
| **Name** | Raj Patel |
| **Title** | VP of Engineering, R&D Division, Fortune 500 industrial conglomerate |
| **Team** | 80+ engineers, dedicated patent/IP analysis team of 6 |
| **Goals** | Accelerate patent landscape analysis. Currently, his team spends 3 weeks per competitive analysis cycle searching USPTO, EPO, and internal patent databases. Wants Claude to search across all patent sources via MCP and produce prior art summaries. |
| **Pain Points** | Existing patent search tools (PatSnap, Orbit Intelligence) are expensive and don't integrate with Claude. Internal patent database is a custom PostgreSQL instance with 400K records. Building a custom integration is blocked on his team's Q3 roadmap. |
| **First 10 seconds** | Needs to see: (1) "patent" or "IP" mentioned as a vertical, (2) evidence of working with large datasets (not toy demos), (3) enterprise-grade language — SOWs, SLAs, dedicated engineering teams — not "sign up for our waitlist." |
| **Decision criteria** | Scale of prior integrations, ability to connect to custom databases, dedicated engineering support (not self-serve), enterprise procurement compatibility (SOW, MSA, W-9). |

### 3.3 Site Architecture & Page Map

```
/                           → Home (primary landing page)
/services                   → Services overview
/services/mcp-integration   → MCP Integration Stacks (service detail)
/services/data-architecture → Data Architecture Consulting (service detail)
/services/ai-workflows      → Enterprise AI Workflow Design (service detail)
/verticals                  → Industry Verticals overview
/verticals/legal            → Legal & Compliance vertical
/verticals/patent           → Patent & IP Research vertical
/verticals/financial        → Financial Research vertical
/case-studies               → Case Studies listing
/case-studies/[slug]        → Individual case study (dynamic route)
/approach                   → Our Approach (methodology page)
/about                      → About the firm
/contact                    → Contact & engagement
/blog                       → Technical blog listing
/blog/[slug]                → Individual blog post (dynamic route)
/privacy                    → Privacy policy
/terms                      → Terms of service
```

**Total pages:** 17 defined routes (plus dynamic routes for case studies and blog posts).

**No TBD pages.** Every route is specified. New routes (e.g., `/careers`, `/partners`) are out of scope for v1 and will be added via subsequent PRDs.

### 3.4 Page-by-Page Wireframe Specifications

---

#### Page: Home (`/`)

**Purpose:** Primary conversion page. Must communicate what the firm does, for whom, and why they're credible — in under 10 seconds.

**Section 1: Navigation Bar**

| Attribute | Specification |
|-----------|--------------|
| Component | `NavigationMenu` (Radix primitive: `NavigationMenu`) |
| Position | `fixed top-0`, `z-50` |
| Height | `h-14` (56px) |
| Background | `bg-background/80 backdrop-blur-sm border-b border-border` |
| Content — Left | Firm wordmark (SVG, 120x28px). No icon-only logo. |
| Content — Center | Nav links: Services, Verticals, Case Studies, Approach, Blog. Each is a `NavigationMenu.Link`. |
| Content — Right | "Contact Us" `Button` (variant: `default`, size: `sm`). |
| Mobile behavior | Below `md` (768px): collapse to hamburger. Use Radix `Dialog` for mobile menu (full-screen overlay, focus-trapped). |
| Animation | Nav appears immediately. No entrance animation. Backdrop blur transitions with `transition-all duration-150`. |
| Accessibility | `<nav aria-label="Primary navigation">`. Skip-to-content link is the first focusable element before this nav. All links have visible focus indicators (`ring-2 ring-accent`). |

**Section 2: Hero**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `HeroSection` (no shadcn/ui equivalent) |
| Layout | Two rows. Row 1: headline + subheadline (centered, max-width `max-w-3xl`). Row 2: CTA buttons. |
| Headline | `<h1>`, display typography (see tokens), max 12 words. Content: "MCP Integration Stacks for Enterprise AI" |
| Subheadline | `<p>`, body-lg typography, `text-muted-foreground`. Max 30 words. Content: "We connect your data sources to Claude. Custom Model Context Protocol integrations for legal, patent, and financial research teams." |
| CTA primary | `Button` (variant: `default`, size: `lg`). Text: "See Our Work". Links to `/case-studies`. |
| CTA secondary | `Button` (variant: `outline`, size: `lg`). Text: "How We Work". Links to `/approach`. |
| Background | Solid `bg-background`. No gradient. No blob. No image. |
| Spacing | `pt-32 pb-20` (128px top to clear nav + breathe, 80px bottom). |
| Animation | Headline: `initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: "easeOut" }}`. Subheadline: same, `delay: 0.1`. CTAs: same, `delay: 0.2`. |
| Responsive | `text-4xl md:text-5xl lg:text-6xl` for headline. CTAs stack vertically below `sm`. |
| Accessibility | `<h1>` is the single top-level heading. CTAs are `<a>` elements styled as buttons (for navigation), not `<button>` elements. |

**Section 3: Social Proof Bar**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `LogoBar` |
| Layout | Single row of grayscale client/partner logos, `flex items-center justify-center gap-12`. |
| Content | 4-6 logos. Monochrome SVGs, 40px height, `opacity-50 hover:opacity-100 transition-opacity`. |
| Label | `<p class="text-sm text-muted-foreground text-center mb-6">` with text: "Trusted by engineering teams at" |
| Background | Same `bg-background` as hero. Separated by spacing only, not a border or color change. |
| Spacing | `py-16` |
| Animation | `whileInView={{ opacity: 1 }}` with `initial={{ opacity: 0 }}`, `transition={{ duration: 0.5 }}`. Single fire (use `once: true` on viewport options). |
| Accessibility | Each logo: `<img alt="[Company name] logo" />`. Decorative row has `aria-hidden` on the container if logos are purely decorative. |

**Section 4: Services Overview**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `ServiceCards` using shadcn `Card` (Radix: none — `Card` is a styled div) |
| Layout | `grid grid-cols-1 md:grid-cols-3 gap-6`. Equal-weight columns. |
| Cards (x3) | Each card: `Card` with `CardHeader` (icon + title) and `CardContent` (2-sentence description + "Learn more" link). |
| Card titles | "MCP Integration Stacks", "Data Architecture Consulting", "Enterprise AI Workflow Design" |
| Icons | Lucide icons at 24px, `stroke-width: 1.5`, `text-accent`. Specific icons: `Cable` (MCP), `Database` (data arch), `Workflow` (AI workflows). |
| Card descriptions | 20-30 words each. Specific, not generic. See Section 3.7 for copy. |
| Links | Each card has a `<Link>` to the corresponding `/services/*` page. Styled as text link with arrow: `text-accent hover:underline inline-flex items-center gap-1`. |
| Background | Cards: `bg-surface border border-border rounded-lg`. No shadow. |
| Spacing | Section: `py-20`. Internal card padding: `p-6`. |
| Animation | Staggered `whileInView` fade-in. Container: `staggerChildren: 0.1`. Each card: `initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}`. |
| Responsive | Single column on mobile. Three columns on `md`+. Cards fill available width. |
| Accessibility | Cards are not interactive as a whole — the "Learn more" link inside is the focusable element. Card titles use `<h3>`. |

**Section 5: Verticals Preview**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `VerticalsList` using shadcn `Tabs` (Radix: `Tabs`) |
| Layout | `Tabs` component with three tabs: "Legal & Compliance", "Patent & IP", "Financial Research". |
| Tab content | Each tab panel shows: 3-4 bullet points of specific problems solved in that vertical, a brief case study teaser (2 sentences), and a "View case study" link. |
| Tab behavior | Default to first tab. Keyboard arrow-key navigation per Radix Tabs spec. |
| Content area | `min-h-[280px]` to prevent layout shift between tabs. |
| Background | Section: `bg-surface/50`. Tabs: standard shadcn `Tabs` styling with `border-b` indicator. |
| Spacing | Section: `py-20`. Tab content: `pt-8`. |
| Animation | Tab content: `AnimatePresence` with `initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.2 }}`. |
| Responsive | Tabs scroll horizontally on mobile (`overflow-x-auto`). Tab panels are full width. |
| Accessibility | Radix `Tabs` provides `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, and keyboard navigation automatically. Each tab panel has `aria-labelledby` pointing to its tab trigger. |

**Section 6: CTA Section**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `CTASection` |
| Layout | Centered text block with headline, subheadline, and button. `text-center max-w-2xl mx-auto`. |
| Headline | `<h2>`: "Let's scope your integration" |
| Subheadline | `<p>`: "We'll map your data sources, design the MCP integration architecture, and give you a fixed-scope proposal within one week." |
| CTA | `Button` (variant: `default`, size: `lg`). Text: "Start a Conversation". Links to `/contact`. |
| Background | `bg-surface border-y border-border` |
| Spacing | `py-20` |
| Animation | `whileInView` fade-in, same pattern as hero. |
| Accessibility | CTA is an `<a>` element (navigation). |

**Section 7: Footer**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom `Footer` |
| Layout | `grid grid-cols-1 md:grid-cols-4 gap-8`. Columns: Firm info, Services, Verticals, Legal. |
| Column 1 | Firm wordmark, 2-sentence description, email address as `<a href="mailto:...">`. |
| Column 2 | "Services" heading + links to each service page. |
| Column 3 | "Verticals" heading + links to each vertical page. |
| Column 4 | "Company" heading + links: About, Blog, Contact, Privacy, Terms. |
| Bottom bar | `border-t border-border pt-6 mt-8`. Copyright notice + "Built with Claude" credit. |
| Background | `bg-background` (same as body). Separated from CTA by `border-t`. |
| Spacing | `py-12 px-6` |
| Accessibility | `<footer>` element with `<nav aria-label="Footer navigation">` wrapping link columns. |

---

#### Page: Services Overview (`/services`)

**Purpose:** Entry point to the three service offerings. Helps users self-select the right service.

**Section 1: Page Header**

| Attribute | Specification |
|-----------|--------------|
| Headline | `<h1>`: "Services" |
| Subheadline | 2 sentences explaining the three service areas. |
| Layout | Left-aligned, `max-w-2xl`. `pt-32 pb-12`. |

**Section 2: Service Detail Cards (x3)**

| Attribute | Specification |
|-----------|--------------|
| Layout | `space-y-12`. Each card is full-width, horizontal layout on desktop: text left, visual right. |
| Card structure | Left (60%): `<h2>` title, 80-100 word description, 3-4 bullet points ("What's included"), `Button` link to service detail page. Right (40%): Illustrative diagram (SVG or static image showing the architecture for that service). |
| Visual treatment | Cards: `bg-surface border border-border rounded-lg p-8`. |
| Responsive | Stack vertically on mobile. Image below text. |
| Animation | `whileInView` stagger, same as home page cards. |

---

#### Page: Service Detail — MCP Integration Stacks (`/services/mcp-integration`)

**Purpose:** Deep-dive on the firm's core offering. Must demonstrate technical depth to CTOs and engineering leaders.

**Section 1: Page Header**

| Attribute | Specification |
|-----------|--------------|
| Headline | `<h1>`: "MCP Integration Stacks" |
| Subheadline | 2-3 sentences. "Custom Model Context Protocol servers that connect your data sources to Claude. We build the bridge between your systems and enterprise AI." |
| Layout | Left-aligned, `max-w-2xl`. `pt-32 pb-8`. |

**Section 2: Problem Statement**

| Attribute | Specification |
|-----------|--------------|
| Layout | Two-column on desktop. Left: 3-4 paragraph explanation of the problem MCP solves. Right: Simple diagram showing "Data Sources → MCP Server → Claude" flow. |
| Content | Explain: what MCP is, why enterprises need it, what happens without it (manual data extraction, CSV hell, lost context). |
| Word count | 150-200 words. |

**Section 3: How It Works**

| Attribute | Specification |
|-----------|--------------|
| Layout | Numbered steps (`<ol>`), each with an icon, title, and 2-sentence description. |
| Steps | (1) Data source audit, (2) Architecture design, (3) MCP server development, (4) Testing & validation, (5) Deployment & monitoring. |
| Visual | Vertical timeline on desktop, each step is a node. |
| Component | Custom `Timeline` component. Each node uses Lucide icon + text. |

**Section 4: What We Connect**

| Attribute | Specification |
|-----------|--------------|
| Layout | `grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`. |
| Content | Grid of data source types with icons: PostgreSQL, MySQL, Salesforce, SharePoint, Google Workspace, Confluence, Jira, Slack, REST APIs, GraphQL APIs, S3/GCS, SFTP/File systems, Custom databases, USPTO/EPO, SEC EDGAR, Regulatory databases. |
| Each item | Icon (16px, monochrome) + label. `bg-surface/50 border border-border rounded-md p-3 text-sm`. |

**Section 5: Engagement Model**

| Attribute | Specification |
|-----------|--------------|
| Layout | Two-column comparison or single descriptive section. |
| Content | Fixed-scope engagements. How pricing works (per integration, not per hour). Timeline expectations (2-6 weeks per integration). What the deliverable includes (MCP server code, documentation, deployment scripts, monitoring setup). |

**Section 6: Related Case Studies**

| Attribute | Specification |
|-----------|--------------|
| Component | `Card` grid with 2 related case studies. |
| Layout | `grid grid-cols-1 md:grid-cols-2 gap-6`. |
| Card content | Vertical tag, headline, 1-sentence summary, "Read case study" link. |

**Section 7: CTA**
Same pattern as home page CTA section.

---

#### Page: Service Detail — Data Architecture (`/services/data-architecture`)

**Structure mirrors MCP Integration page with content focused on:** data source inventory, schema design for AI consumption, API design patterns for Claude integration, data quality and normalization pipelines.

---

#### Page: Service Detail — AI Workflows (`/services/ai-workflows`)

**Structure mirrors MCP Integration page with content focused on:** prompt engineering for enterprise workflows, multi-step Claude workflows with tool use, human-in-the-loop review systems, output validation and compliance checking.

---

#### Page: Verticals Overview (`/verticals`)

**Purpose:** Help industry-specific buyers self-select their vertical.

**Section 1: Page Header**

| Attribute | Specification |
|-----------|--------------|
| Headline | `<h1>`: "Industry Verticals" |
| Subheadline | "We specialize in three verticals where AI-powered research creates measurable ROI." |

**Section 2: Vertical Cards (x3)**

| Attribute | Specification |
|-----------|--------------|
| Layout | `space-y-8`. Each card is full-width horizontal. |
| Per card | Vertical name (`<h2>`), 60-80 word description of the problems we solve in this vertical, 3 specific use cases as bullet points, link to vertical detail page. |
| Visual | Each card has a distinct but harmonious accent color tint (not a separate palette — a subtle `bg-accent/5` background variation). |

---

#### Page: Vertical Detail — Legal & Compliance (`/verticals/legal`)

**Section 1: Page Header**
Headline: "Legal & Compliance". Subheadline focused on regulatory research, contract analysis, and compliance monitoring.

**Section 2: Use Cases**
3-4 detailed use cases, each as a content block: title, 50-word description, specific data sources involved, Claude capability leveraged.

Example use cases:
- Regulatory change monitoring (CFPB, OCC, FDIC → Claude summarizes impact)
- Contract clause extraction (SharePoint doc library → Claude identifies risk clauses)
- Compliance audit preparation (Internal controls database → Claude generates audit evidence summaries)

**Section 3: Data Sources We Connect**
Grid of legal/compliance-specific data sources: Westlaw, LexisNexis, SEC EDGAR, CFPB, state regulatory databases, SharePoint, internal document management systems.

**Section 4: Case Study Teaser**
Link to a relevant case study.

**Section 5: CTA**
"Talk to our compliance integration team."

---

#### Page: Vertical Detail — Patent & IP (`/verticals/patent`)

**Same structure as Legal.** Content focused on: prior art search, patent landscape analysis, freedom-to-operate analysis, competitive IP monitoring. Data sources: USPTO, EPO, WIPO, PatSnap, internal patent databases.

---

#### Page: Vertical Detail — Financial Research (`/verticals/financial`)

**Same structure as Legal.** Content focused on: earnings analysis, SEC filing monitoring, market data aggregation, financial modeling inputs. Data sources: SEC EDGAR, Bloomberg (via API), FactSet, internal trading systems, alternative data providers.

---

#### Page: Case Studies Listing (`/case-studies`)

**Section 1: Page Header**
Headline: "Case Studies". Subheadline: "How we've helped engineering teams ship Claude-powered features."

**Section 2: Case Study Grid**

| Attribute | Specification |
|-----------|--------------|
| Layout | `grid grid-cols-1 md:grid-cols-2 gap-8` |
| Card component | shadcn `Card` with `CardHeader` (vertical tag + title), `CardContent` (2-sentence summary + key metric), `CardFooter` ("Read more" link). |
| Filtering | No filtering in v1. Cards are ordered by recency. |
| Images | No hero images on cards. Text-only with vertical color accent on the left border (`border-l-4 border-accent`). |
| Count | Launch with 3-4 case studies. |

---

#### Page: Individual Case Study (`/case-studies/[slug]`)

**Section 1: Header**
Vertical tag, headline, 1-sentence summary, engagement duration, key metric.

**Section 2: Challenge**
3-4 paragraphs describing the client's problem. 150-200 words.

**Section 3: Solution**
Technical description of the integration built. Architecture diagram. Named technologies and data sources. 200-300 words.

**Section 4: Architecture Diagram**
Full-width SVG diagram showing the data flow: sources → MCP servers → Claude → output. Use `Geist Mono` for labels in the diagram.

**Section 5: Results**
3-4 quantified outcomes in a `grid grid-cols-2 md:grid-cols-4` stats layout. Each: large number (`text-4xl font-semibold`), label underneath (`text-sm text-muted-foreground`).

**Section 6: Testimonial**
Optional. `blockquote` with attribution. shadcn-style: `border-l-4 border-accent pl-4`.

**Section 7: Related Case Studies**
2 related case study cards.

**Section 8: CTA**
Standard CTA section.

---

#### Page: Our Approach (`/approach`)

**Purpose:** Methodology page. Builds trust by explaining how the firm works.

**Section 1: Page Header**
Headline: "Our Approach". Subheadline: "A repeatable methodology for scoping, building, and deploying MCP integrations."

**Section 2: Methodology Steps**
Same `Timeline` component as the "How It Works" section on the MCP service page, but expanded with more detail per step. 5 steps, each with 80-100 words.

**Section 3: What Makes Us Different**
3 differentiators, each as a `<h3>` + paragraph. Not generic — specific to MCP/Claude expertise: (1) We reverse-engineer data architectures from public information before the first call, (2) Fixed-scope proposals within one week, (3) Every integration includes monitoring and alerting.

**Section 4: Engagement Timeline**
Visual timeline showing typical engagement: Week 1 (Discovery), Weeks 2-3 (Design), Weeks 3-5 (Build), Week 6 (Deploy + Validate).

**Section 5: CTA**

---

#### Page: About (`/about`)

**Section 1: Page Header**
Headline: "About". Brief founding story (2-3 sentences).

**Section 2: Team**
If team is >1 person: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`. Each member: headshot (square, 200x200, `rounded-full`), name, title, 2-sentence bio, LinkedIn link (Lucide `Linkedin` icon).

If solo founder: Full-width section with larger photo and extended bio.

**Section 3: Values / Operating Principles**
3-4 principles. Short titles + 1-sentence descriptions. No emoji.

---

#### Page: Contact (`/contact`)

**Section 1: Page Header**
Headline: "Start a Conversation". Subheadline: "Tell us about your data sources and what you want Claude to do. We'll respond within one business day."

**Section 2: Contact Form**

| Attribute | Specification |
|-----------|--------------|
| Component | Custom form using shadcn `Input`, `Textarea`, `Select`, `Button`, `Label` |
| Fields | Name (`Input`, required), Email (`Input`, type="email", required), Company (`Input`, required), Role (`Select` with options: CTO/VP Engineering, Compliance/Legal, Product, Engineering, Other), Message (`Textarea`, required, `min-h-[120px]`), How did you hear about us? (`Select`, optional) |
| Submission | Server Action via Next.js. No client-side form library. `useFormStatus` for pending state. |
| Validation | HTML5 native validation + server-side validation. Error messages via shadcn form patterns. |
| Success state | Replace form with confirmation message: "Thanks, [Name]. We'll be in touch within one business day." |
| Spam prevention | Honeypot field (hidden, reject if filled). Rate limiting on the API route (5 submissions per IP per hour). |
| Accessibility | All inputs have `<Label>` with `htmlFor`. Error messages use `aria-describedby`. Required fields use `aria-required="true"`. |

**Section 3: Alternative Contact**
Email address and optional meeting booking link (Calendly embed or link).

---

#### Page: Blog Listing (`/blog`)

**Section 1: Page Header**
Headline: "Blog". Subheadline: "Technical deep-dives on MCP integrations, Claude workflows, and enterprise AI architecture."

**Section 2: Post Grid**

| Attribute | Specification |
|-----------|--------------|
| Layout | `space-y-8` (vertical list, not grid). Each post is a horizontal card on desktop. |
| Card content | Date (`text-sm text-muted-foreground`), title (`<h2>`), 2-sentence excerpt, reading time, "Read" link. |
| Content source | MDX files in `/content/blog/`. Parsed at build time via `@next/mdx` or `contentlayer`. |

---

#### Page: Blog Post (`/blog/[slug]`)

**Section 1: Post Header**
Title (`<h1>`), date, author, reading time.

**Section 2: Post Body**
MDX-rendered content. Prose typography: `max-w-prose mx-auto`. Code blocks use Geist Mono with syntax highlighting (shiki or rehype-pretty-code). Headings have anchor links.

**Section 3: Author Bio**
Small card at the end with author photo, name, role, link to about page.

**Section 4: Related Posts**
2 related posts.

---

#### Page: Privacy Policy (`/privacy`)

Plain prose page. `max-w-prose mx-auto`. Standard privacy policy content. No special components.

---

#### Page: Terms of Service (`/terms`)

Same structure as privacy page.

---

### 3.5 Design Tokens

#### Color Palette

All colors use OKLCH color space for perceptual uniformity.

| Token | Variable | OKLCH Value | Hex Approx | Usage |
|-------|----------|-------------|------------|-------|
| Background | `--color-background` | `oklch(0.13 0.005 260)` | `#111114` | Page background |
| Surface | `--color-surface` | `oklch(0.17 0.005 260)` | `#1a1a1f` | Cards, elevated elements |
| Surface Hover | `--color-surface-hover` | `oklch(0.20 0.005 260)` | `#222228` | Hovered cards, interactive surfaces |
| Border | `--color-border` | `oklch(0.28 0.005 260)` | `#36363e` | Borders, dividers |
| Border Hover | `--color-border-hover` | `oklch(0.38 0.005 260)` | `#4e4e58` | Hovered borders |
| Text Primary | `--color-text` | `oklch(0.93 0.005 260)` | `#ededef` | Headlines, primary content |
| Text Secondary | `--color-text-secondary` | `oklch(0.65 0.01 260)` | `#9494a0` | Descriptions, metadata |
| Text Muted | `--color-text-muted` | `oklch(0.50 0.01 260)` | `#6e6e7a` | Placeholders, disabled text |
| Accent | `--color-accent` | `oklch(0.75 0.12 65)` | `#d4a056` | CTAs, links, focus rings |
| Accent Hover | `--color-accent-hover` | `oklch(0.80 0.12 65)` | `#e0b472` | Hovered accent elements |
| Accent Muted | `--color-accent-muted` | `oklch(0.75 0.12 65 / 0.15)` | `#d4a05626` | Accent backgrounds, tags |
| Destructive | `--color-destructive` | `oklch(0.65 0.2 25)` | `#d94444` | Error states, validation |
| Destructive Foreground | `--color-destructive-fg` | `oklch(0.95 0.01 25)` | `#fde8e8` | Text on destructive backgrounds |
| Success | `--color-success` | `oklch(0.70 0.15 155)` | `#3db87a` | Success states |

**WCAG Compliance Check:**
- Text Primary on Background: `oklch(0.93)` on `oklch(0.13)` = contrast ratio ~13:1 (AAA)
- Text Secondary on Background: `oklch(0.65)` on `oklch(0.13)` = contrast ratio ~6.5:1 (AA)
- Text Muted on Background: `oklch(0.50)` on `oklch(0.13)` = contrast ratio ~4.0:1 (AA for large text only — used only for metadata/labels at `text-sm` or larger)
- Accent on Background: `oklch(0.75)` on `oklch(0.13)` = contrast ratio ~8.5:1 (AAA)

#### Typography Scale

| Token | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------------|------|--------|-------------|---------------|-------|
| Display | Inter | `--text-display: 3.75rem` (60px) | `--font-weight-display: 600` | `1.1` | `-0.025em` | Home hero headline only |
| H1 | Inter | `--text-h1: 2.5rem` (40px) | `--font-weight-h1: 600` | `1.2` | `-0.02em` | Page titles |
| H2 | Inter | `--text-h2: 1.875rem` (30px) | `--font-weight-h2: 600` | `1.25` | `-0.015em` | Section headings |
| H3 | Inter | `--text-h3: 1.25rem` (20px) | `--font-weight-h3: 500` | `1.4` | `-0.01em` | Card titles, subsections |
| Body | Inter | `--text-body: 1rem` (16px) | `--font-weight-body: 400` | `1.6` | `0` | Paragraphs, descriptions |
| Body Large | Inter | `--text-body-lg: 1.125rem` (18px) | `--font-weight-body-lg: 400` | `1.6` | `0` | Hero subheadlines, lead paragraphs |
| Small | Inter | `--text-sm: 0.875rem` (14px) | `--font-weight-sm: 400` | `1.5` | `0` | Metadata, labels, nav links |
| XS | Inter | `--text-xs: 0.75rem` (12px) | `--font-weight-xs: 500` | `1.5` | `0.02em` | Tags, badges, timestamps |
| Mono | Geist Mono | `--text-mono: 0.875rem` (14px) | `--font-weight-mono: 400` | `1.6` | `0` | Code snippets, tech labels |

#### Spacing System

Based on Tailwind's 4px base unit (`--spacing: 4px`):

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `--spacing-0` | `0` | 0px | Reset |
| `--spacing-1` | `0.25rem` | 4px | Tight gaps (icon-to-text) |
| `--spacing-2` | `0.5rem` | 8px | Inline spacing, small gaps |
| `--spacing-3` | `0.75rem` | 12px | Compact padding |
| `--spacing-4` | `1rem` | 16px | Standard padding, paragraph gaps |
| `--spacing-6` | `1.5rem` | 24px | Card padding, section internal |
| `--spacing-8` | `2rem` | 32px | Section gaps |
| `--spacing-12` | `3rem` | 48px | Large section gaps |
| `--spacing-16` | `4rem` | 64px | Page section spacing |
| `--spacing-20` | `5rem` | 80px | Major section breaks |
| `--spacing-32` | `8rem` | 128px | Hero top padding |

#### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `0.25rem` (4px) | Tags, badges, small elements |
| `--radius-md` | `0.375rem` (6px) | Buttons, inputs |
| `--radius-lg` | `0.5rem` (8px) | Cards, dialogs |
| `--radius-xl` | `0.75rem` (12px) | Large containers, sections |
| `--radius-full` | `9999px` | Avatars, pills |

#### Shadow Definitions

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px oklch(0 0 0 / 0.15)` | Subtle elevation (buttons) |
| `--shadow-md` | `0 4px 6px -1px oklch(0 0 0 / 0.2), 0 2px 4px -2px oklch(0 0 0 / 0.15)` | Cards on hover |
| `--shadow-lg` | `0 10px 15px -3px oklch(0 0 0 / 0.25), 0 4px 6px -4px oklch(0 0 0 / 0.15)` | Dropdowns, modals |
| `--shadow-accent` | `0 0 0 3px oklch(0.75 0.12 65 / 0.3)` | Focus rings on accent elements |

#### Motion Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | `150ms` | Hover states, color changes |
| `--duration-normal` | `250ms` | Micro-interactions, reveals |
| `--duration-slow` | `400ms` | Page-level transitions, hero entrance |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Elements entering the viewport |
| `--ease-in` | `cubic-bezier(0.7, 0, 0.84, 0)` | Elements exiting the viewport |
| `--ease-in-out` | `cubic-bezier(0.87, 0, 0.13, 1)` | Symmetrical transitions (toggle, tabs) |
| `--ease-spring` | Motion spring: `{ type: "spring", stiffness: 300, damping: 30 }` | Interactive gestures (press, drag) |

**Reduced motion:** When `prefers-reduced-motion: reduce` is active, all durations collapse to `0ms` and all transforms are disabled. Motion's `useReducedMotion()` hook is used to conditionally disable animations.

---

#### Full Tailwind v4 Theme Definition

```css
@import "tailwindcss";

@theme {
  /* Reset all defaults */
  --color-*: initial;
  --font-*: initial;

  /* Color Palette */
  --color-background: oklch(0.13 0.005 260);
  --color-surface: oklch(0.17 0.005 260);
  --color-surface-hover: oklch(0.20 0.005 260);
  --color-border: oklch(0.28 0.005 260);
  --color-border-hover: oklch(0.38 0.005 260);
  --color-text: oklch(0.93 0.005 260);
  --color-text-secondary: oklch(0.65 0.01 260);
  --color-text-muted: oklch(0.50 0.01 260);
  --color-accent: oklch(0.75 0.12 65);
  --color-accent-hover: oklch(0.80 0.12 65);
  --color-accent-muted: oklch(0.75 0.12 65 / 0.15);
  --color-destructive: oklch(0.65 0.2 25);
  --color-destructive-fg: oklch(0.95 0.01 25);
  --color-success: oklch(0.70 0.15 155);

  /* Typography */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "Cascadia Code", "Fira Code", monospace;

  --text-display: 3.75rem;
  --text-h1: 2.5rem;
  --text-h2: 1.875rem;
  --text-h3: 1.25rem;
  --text-body: 1rem;
  --text-body-lg: 1.125rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;
  --text-mono: 0.875rem;

  --font-weight-display: 600;
  --font-weight-h1: 600;
  --font-weight-h2: 600;
  --font-weight-h3: 500;
  --font-weight-body: 400;
  --font-weight-body-lg: 400;
  --font-weight-sm: 400;
  --font-weight-xs: 500;
  --font-weight-mono: 400;

  --leading-tight: 1.1;
  --leading-snug: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.6;

  --tracking-tight: -0.025em;
  --tracking-snug: -0.015em;
  --tracking-normal: 0em;
  --tracking-wide: 0.02em;

  /* Spacing */
  --spacing: 4px;

  /* Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px oklch(0 0 0 / 0.15);
  --shadow-md: 0 4px 6px -1px oklch(0 0 0 / 0.2), 0 2px 4px -2px oklch(0 0 0 / 0.15);
  --shadow-lg: 0 10px 15px -3px oklch(0 0 0 / 0.25), 0 4px 6px -4px oklch(0 0 0 / 0.15);
  --shadow-accent: 0 0 0 3px oklch(0.75 0.12 65 / 0.3);

  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;

  /* Animations */
  --animate-fade-in: fade-in 0.4s var(--ease-out);
  --animate-fade-in-up: fade-in-up 0.4s var(--ease-out);
  --animate-slide-in: slide-in 0.25s var(--ease-out);

  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes fade-in-up {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slide-in {
    from { opacity: 0; transform: translateX(8px); }
    to { opacity: 1; transform: translateX(0); }
  }
}

/* Motion tokens as CSS variables (consumed by JS) */
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out: cubic-bezier(0.87, 0, 0.13, 1);
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 0ms;
    --duration-normal: 0ms;
    --duration-slow: 0ms;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

### 3.6 Component Inventory

#### Core Components

| Component | shadcn/ui Base | Radix Primitive | Props Interface | Accessibility | Animation |
|-----------|---------------|----------------|----------------|---------------|-----------|
| `Button` | `Button` | — | `{ variant: 'default' \| 'outline' \| 'ghost' \| 'link'; size: 'sm' \| 'default' \| 'lg'; asChild?: boolean; children: ReactNode }` | Focus ring via `--shadow-accent`. `aria-disabled` when loading. | `whileTap={{ scale: 0.98 }}` with `transition={{ duration: 0.1 }}` |
| `NavigationBar` | — (custom) | `NavigationMenu` | `{ items: Array<{ label: string; href: string; children?: Array<{ label: string; href: string; description: string }> }> }` | `<nav aria-label="Primary navigation">`. Keyboard arrow navigation. Skip-to-content before nav. | Backdrop blur transition `duration-fast`. |
| `MobileMenu` | — (custom) | `Dialog` | `{ open: boolean; onOpenChange: (open: boolean) => void; items: NavigationItem[] }` | Focus trap. Escape to close. Return focus to hamburger trigger. | `AnimatePresence` with slide-in from right. `duration-normal`. |
| `Card` | `Card` | — | `{ children: ReactNode; className?: string }` | No intrinsic interactive semantics. Focusable link inside for navigation. | `whileInView` fade-in-up. |
| `ServiceCard` | `Card` | — | `{ icon: LucideIcon; title: string; description: string; href: string }` | `<h3>` for title. Link has accessible text. | Staggered `whileInView` with parent container. |
| `Tabs` | `Tabs` | `Tabs` | `{ defaultValue: string; items: Array<{ value: string; label: string; content: ReactNode }> }` | `role="tablist"`, `role="tab"`, `role="tabpanel"`. Arrow key navigation. `aria-selected`. | `AnimatePresence` on panel content change. `duration-normal`, `ease-in-out`. |
| `Input` | `Input` | — | `{ type: string; placeholder?: string; required?: boolean; error?: string; label: string }` | `<label htmlFor>`. `aria-describedby` for error message. `aria-required`. | Focus: `ring-2 ring-accent` transition `duration-fast`. |
| `Textarea` | `Textarea` | — | `{ placeholder?: string; required?: boolean; error?: string; label: string; minRows?: number }` | Same as `Input`. | Same as `Input`. |
| `Select` | `Select` | `Select` | `{ options: Array<{ value: string; label: string }>; placeholder: string; label: string; required?: boolean }` | Radix Select provides full keyboard navigation, typeahead, and ARIA. `<label>` via `htmlFor`. | Dropdown: `duration-fast`, scale from `0.95` to `1`. |
| `Dialog` | `Dialog` | `Dialog` | `{ open: boolean; onOpenChange: (open: boolean) => void; title: string; description?: string; children: ReactNode }` | Focus trap. Escape close. `aria-labelledby` title. `aria-describedby` description. | `AnimatePresence`. Enter: fade + scale from `0.95`. Exit: fade. `duration-normal`. |
| `Tooltip` | `Tooltip` | `Tooltip` | `{ content: string; children: ReactNode; side?: 'top' \| 'right' \| 'bottom' \| 'left' }` | Radix Tooltip: delay-managed, portal-rendered. Screen reader accessible via `aria-describedby`. | Scale in from `0.96`. `duration-fast`. |
| `Badge` | `Badge` | — | `{ variant: 'default' \| 'accent' \| 'outline'; children: ReactNode }` | Informational only, not interactive. | None. |
| `Separator` | `Separator` | `Separator` | `{ orientation?: 'horizontal' \| 'vertical'; decorative?: boolean }` | `role="separator"` or `role="none"` if decorative. | None. |
| `SkipToContent` | — (custom) | — | `{ targetId: string }` | First focusable element. Visible only on focus. `<a href="#main">`. | None. |

#### Page-Specific Components

| Component | Type | Props Interface | Notes |
|-----------|------|----------------|-------|
| `HeroSection` | Custom | `{ headline: string; subheadline: string; primaryCTA: { label: string; href: string }; secondaryCTA: { label: string; href: string } }` | Only used on home page. |
| `LogoBar` | Custom | `{ logos: Array<{ name: string; src: string; href?: string }> }` | Grayscale logos. |
| `Timeline` | Custom | `{ steps: Array<{ icon: LucideIcon; title: string; description: string }> }` | Numbered vertical timeline. |
| `StatBlock` | Custom | `{ stats: Array<{ value: string; label: string }> }` | Case study results grid. |
| `ContactForm` | Custom | `{}` | Self-contained. Uses Server Action for submission. |
| `BlogPostLayout` | Custom | `{ title: string; date: string; author: string; readingTime: string; children: ReactNode }` | MDX wrapper. |
| `CaseStudyCard` | Custom extends `Card` | `{ vertical: string; title: string; summary: string; metric?: string; href: string }` | Used in listings and related sections. |
| `CTASection` | Custom | `{ headline: string; description: string; buttonLabel: string; buttonHref: string }` | Reusable across all pages. |
| `PageHeader` | Custom | `{ title: string; description?: string }` | Consistent page header. `pt-32 pb-8`. |
| `Footer` | Custom | `{ }` | Static. No props. |
| `DataSourceGrid` | Custom | `{ sources: Array<{ name: string; icon?: LucideIcon }> }` | Grid of data source labels. |
| `VerticalCard` | Custom extends `Card` | `{ name: string; description: string; useCases: string[]; href: string }` | Used on verticals overview. |

#### TypeScript Interfaces (Complete)

```typescript
// types/navigation.ts
export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
  children?: NavigationItem[];
}

// types/service.ts
export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  features: string[];
}

// types/vertical.ts
export interface Vertical {
  slug: string;
  name: string;
  description: string;
  useCases: UseCase[];
  dataSources: DataSource[];
}

export interface UseCase {
  title: string;
  description: string;
  dataSources: string[];
  claudeCapability: string;
}

export interface DataSource {
  name: string;
  category: 'database' | 'api' | 'saas' | 'file-system' | 'government';
  icon?: string;
}

// types/case-study.ts
export interface CaseStudy {
  slug: string;
  title: string;
  vertical: string;
  summary: string;
  challenge: string; // MDX content
  solution: string;  // MDX content
  results: Stat[];
  testimonial?: Testimonial;
  duration: string;
  dataSources: string[];
  publishedAt: string; // ISO date
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

// types/blog.ts
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  author: TeamMember;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  content: string; // MDX content
}

// types/team.ts
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string; // path to image
  linkedin?: string;
}

// types/contact.ts
export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  role: 'cto' | 'compliance' | 'product' | 'engineering' | 'other';
  message: string;
  referralSource?: string;
}
```

---

### 3.7 Content Strategy

#### Voice & Tone Guidelines

**Rule 1: Specific over impressive.**

| Bad | Good |
|-----|------|
| "We leverage cutting-edge AI technology to transform your business operations." | "We build MCP servers that connect your PostgreSQL database to Claude. Your compliance team searches it in natural language." |

*Why:* Enterprise buyers evaluate vendors on proof of capability, not claims of capability. Specificity is proof.

**Rule 2: Second person, active voice, present tense.**

| Bad | Good |
|-----|------|
| "Our clients have seen significant improvements in their research workflows." | "Your research team finds prior art in minutes instead of weeks." |

*Why:* Second person creates immediacy. Active voice creates clarity. Present tense creates confidence.

**Rule 3: No jargon without definition. No acronyms without context.**

| Bad | Good |
|-----|------|
| "Our MCP-native RAG pipeline leverages vector embeddings for semantic retrieval." | "We build Model Context Protocol (MCP) integrations — the standard for connecting external data sources to Claude. Your data stays in your systems. Claude reads it through a secure API." |

*Why:* Persona 2 (Sarah, the CCO) doesn't know what MCP is. If she lands on the site and sees unexplained acronyms, she leaves. The site must be legible to both Persona 1 (technical) and Persona 2 (non-technical).

#### Page-by-Page Copy Outline

**Home Page:**
- Hero headline: "MCP Integration Stacks for Enterprise AI"
- Hero subheadline: "We connect your data sources to Claude. Custom Model Context Protocol integrations for legal, patent, and financial research teams."
- Primary CTA: "See Our Work"
- Secondary CTA: "How We Work"
- Social proof label: "Trusted by engineering teams at"
- Services section heading: "What We Build"
- Service 1 title: "MCP Integration Stacks"
- Service 1 description: "Custom MCP servers that give Claude secure, read-only access to your databases, document stores, and SaaS platforms. Deployed in your infrastructure."
- Service 2 title: "Data Architecture Consulting"
- Service 2 description: "We audit your data sources, design schemas optimized for AI consumption, and build the API layer that MCP servers connect to."
- Service 3 title: "Enterprise AI Workflow Design"
- Service 3 description: "Multi-step Claude workflows with human-in-the-loop review, compliance guardrails, and audit logging for regulated industries."
- Verticals section heading: "Industries We Serve"
- CTA headline: "Let's scope your integration"
- CTA description: "We'll map your data sources, design the MCP integration architecture, and give you a fixed-scope proposal within one week."
- CTA button: "Start a Conversation"

**Services Overview (`/services`):**
- Headline: "Services"
- Subheadline: "Three specializations. One goal: connect your data to Claude so your team can work faster."

**MCP Integration (`/services/mcp-integration`):**
- Headline: "MCP Integration Stacks"
- Subheadline: "Custom Model Context Protocol servers that connect your data sources to Claude. We build the bridge between your systems and enterprise AI."
- Problem statement heading: "The Integration Gap"
- How it works heading: "How We Build"
- Data sources heading: "What We Connect"
- Engagement heading: "How Engagements Work"

**Verticals — Legal (`/verticals/legal`):**
- Headline: "Legal & Compliance"
- Subheadline: "Claude-powered regulatory research, contract analysis, and compliance monitoring — connected directly to your legal data sources."

**Verticals — Patent (`/verticals/patent`):**
- Headline: "Patent & IP Research"
- Subheadline: "Prior art search, patent landscape analysis, and competitive IP monitoring — powered by Claude with direct access to USPTO, EPO, and your internal patent databases."

**Verticals — Financial (`/verticals/financial`):**
- Headline: "Financial Research"
- Subheadline: "SEC filing analysis, earnings research, and market data aggregation — Claude reads your financial data sources directly via MCP."

**Approach (`/approach`):**
- Headline: "Our Approach"
- Subheadline: "A repeatable methodology for scoping, building, and deploying MCP integrations."
- Differentiator 1 heading: "We do our homework before the first call"
- Differentiator 1 copy: "We reverse-engineer your data architecture from public sources — your API docs, job postings, tech blog, and open-source repos. By the time we meet, we already have a draft integration plan."
- Differentiator 2 heading: "Fixed scope, fixed price"
- Differentiator 2 copy: "Every engagement starts with a one-week discovery phase that produces a fixed-scope proposal. You know exactly what you're getting and what it costs before any code is written."
- Differentiator 3 heading: "Every integration ships with monitoring"
- Differentiator 3 copy: "We deploy logging, error alerting, and usage dashboards for every MCP server we build. You see exactly what Claude is accessing and when."

**Contact (`/contact`):**
- Headline: "Start a Conversation"
- Subheadline: "Tell us about your data sources and what you want Claude to do. We'll respond within one business day."

**Blog (`/blog`):**
- Headline: "Blog"
- Subheadline: "Technical deep-dives on MCP integrations, Claude workflows, and enterprise AI architecture."

**About (`/about`):**
- Headline: "About"

#### SEO Metadata Strategy

**Title template:** `{Page Title} — {Firm Name} | MCP Integration Consultancy`

| Page | Title | Meta Description |
|------|-------|-----------------|
| Home | `{Firm Name} — MCP Integration Stacks for Enterprise AI` | "Custom Model Context Protocol integrations connecting enterprise data sources to Claude. Specialized in legal, patent, and financial research verticals." |
| Services | `Services — {Firm Name} \| MCP Integration Consultancy` | "MCP integration stacks, data architecture consulting, and enterprise AI workflow design. Fixed-scope engagements." |
| MCP Integration | `MCP Integration Stacks — {Firm Name}` | "Custom MCP servers connecting PostgreSQL, Salesforce, SharePoint, and 15+ data sources to Claude. Deployed in your infrastructure." |
| Legal Vertical | `Legal & Compliance AI — {Firm Name}` | "Claude-powered regulatory research and compliance monitoring. MCP integrations for Westlaw, SEC EDGAR, and internal legal databases." |
| Case Studies | `Case Studies — {Firm Name}` | "See how we've helped engineering teams ship Claude-powered features with custom MCP integrations." |
| Blog | `Blog — {Firm Name}` | "Technical deep-dives on MCP integrations, Claude workflows, and enterprise AI architecture." |
| Contact | `Contact — {Firm Name}` | "Start a conversation about your MCP integration needs. Fixed-scope proposals within one week." |

**Structured Data (JSON-LD):**

| Page Type | Schema | Required Properties |
|-----------|--------|-------------------|
| Home | `Organization` | `name`, `url`, `logo`, `description`, `contactPoint`, `sameAs` (LinkedIn) |
| Service pages | `Service` | `name`, `description`, `provider`, `areaServed` |
| Case studies | `Article` | `headline`, `description`, `author`, `datePublished`, `publisher` |
| Blog posts | `BlogPosting` | `headline`, `description`, `author`, `datePublished`, `publisher`, `image` |
| Contact | `ContactPage` | `name`, `description` |

**Open Graph tags:** Every page gets `og:title`, `og:description`, `og:image`, `og:url`, `og:type`. Blog posts and case studies use `article` type; all others use `website`. OG images are generated dynamically using Next.js `opengraph-image.tsx` convention.

**Twitter/X cards:** `twitter:card` = `summary_large_image` for all pages.

---

### 3.8 Technical Specifications

#### Next.js App Router File Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout (html, body, fonts, analytics)
│   ├── page.tsx                      # Home page (/)
│   ├── not-found.tsx                 # Global 404
│   ├── error.tsx                     # Global error boundary
│   ├── globals.css                   # Tailwind imports + @theme
│   ├── opengraph-image.tsx           # Default OG image generator
│   ├── sitemap.ts                    # Dynamic sitemap generator
│   ├── robots.ts                     # Robots.txt generator
│   ├── favicon.ico
│   │
│   ├── (marketing)/                  # Route group: marketing pages
│   │   ├── services/
│   │   │   ├── page.tsx              # /services
│   │   │   ├── mcp-integration/
│   │   │   │   └── page.tsx          # /services/mcp-integration
│   │   │   ├── data-architecture/
│   │   │   │   └── page.tsx          # /services/data-architecture
│   │   │   └── ai-workflows/
│   │   │       └── page.tsx          # /services/ai-workflows
│   │   │
│   │   ├── verticals/
│   │   │   ├── page.tsx              # /verticals
│   │   │   ├── legal/
│   │   │   │   └── page.tsx          # /verticals/legal
│   │   │   ├── patent/
│   │   │   │   └── page.tsx          # /verticals/patent
│   │   │   └── financial/
│   │   │       └── page.tsx          # /verticals/financial
│   │   │
│   │   ├── case-studies/
│   │   │   ├── page.tsx              # /case-studies
│   │   │   └── [slug]/
│   │   │       ├── page.tsx          # /case-studies/[slug]
│   │   │       └── opengraph-image.tsx
│   │   │
│   │   ├── approach/
│   │   │   └── page.tsx              # /approach
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx              # /about
│   │   │
│   │   └── contact/
│   │       └── page.tsx              # /contact
│   │
│   ├── (content)/                    # Route group: blog
│   │   └── blog/
│   │       ├── page.tsx              # /blog
│   │       └── [slug]/
│   │           ├── page.tsx          # /blog/[slug]
│   │           └── opengraph-image.tsx
│   │
│   └── (legal)/                      # Route group: legal pages
│       ├── privacy/
│       │   └── page.tsx              # /privacy
│       └── terms/
│           └── page.tsx              # /terms
│
├── components/
│   ├── ui/                           # shadcn/ui components (owned)
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── dialog.tsx
│   │   ├── tooltip.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   ├── label.tsx
│   │   └── navigation-menu.tsx
│   │
│   ├── layout/                       # Layout components
│   │   ├── navigation-bar.tsx
│   │   ├── mobile-menu.tsx
│   │   ├── footer.tsx
│   │   ├── skip-to-content.tsx
│   │   └── page-header.tsx
│   │
│   ├── sections/                     # Page section components
│   │   ├── hero-section.tsx
│   │   ├── logo-bar.tsx
│   │   ├── service-cards.tsx
│   │   ├── verticals-tabs.tsx
│   │   ├── cta-section.tsx
│   │   ├── timeline.tsx
│   │   ├── stat-block.tsx
│   │   ├── data-source-grid.tsx
│   │   ├── testimonial-block.tsx
│   │   └── related-content.tsx
│   │
│   ├── blog/                         # Blog-specific components
│   │   ├── blog-post-layout.tsx
│   │   ├── blog-post-card.tsx
│   │   └── mdx-components.tsx
│   │
│   └── forms/                        # Form components
│       └── contact-form.tsx
│
├── lib/
│   ├── utils.ts                      # cn() helper, misc utilities
│   ├── fonts.ts                      # next/font configuration
│   ├── metadata.ts                   # Shared metadata helpers
│   └── content.ts                    # Content loading utilities
│
├── content/
│   ├── case-studies/                  # MDX files
│   │   ├── legal-compliance-mcp.mdx
│   │   ├── patent-search-integration.mdx
│   │   └── financial-research-pipeline.mdx
│   │
│   └── blog/                         # MDX files
│       ├── what-is-mcp.mdx
│       ├── building-mcp-servers.mdx
│       └── claude-enterprise-workflows.mdx
│
├── actions/
│   └── contact.ts                    # Server Action for contact form
│
└── types/
    ├── navigation.ts
    ├── service.ts
    ├── vertical.ts
    ├── case-study.ts
    ├── blog.ts
    ├── team.ts
    └── contact.ts
```

#### Data Fetching Strategy

| Component / Page | Rendering | Justification |
|-----------------|-----------|---------------|
| Root Layout | Server Component | Static shell (nav, footer). No interactivity. Zero client JS. |
| Home Page | Server Component | Static content. All text, no user-specific data. |
| Services pages | Server Component | Static content. |
| Vertical pages | Server Component | Static content. |
| Case Study listing | Server Component | Content loaded from MDX at build time. `generateStaticParams` for ISR. |
| Case Study detail | Server Component | MDX rendered server-side. `generateStaticParams` for all slugs. |
| Blog listing | Server Component | MDX metadata loaded at build time. |
| Blog post | Server Component | MDX rendered server-side. |
| Contact page | Server Component (page) + Client Component (form) | Page header is static. `ContactForm` component is `'use client'` for form state, validation, and `useFormStatus`. |
| Navigation Bar | Server Component (bar) + Client Component (mobile menu) | Nav links are static. Mobile hamburger toggle requires `'use client'` for `useState`. |
| Tabs (Verticals Preview) | Client Component | Radix Tabs requires client-side state for active tab management. |
| Animations (all `motion.*`) | Client Component | Motion requires browser APIs. Wrapped in thin `'use client'` wrappers. |

**Pattern:** Keep the `'use client'` boundary as low as possible. The page is always a Server Component. Only the interactive leaf components opt in to client rendering. This follows the Next.js docs recommendation: "add `'use client'` to specific interactive components instead of marking large parts of your UI as Client Components."

#### Performance Budget

| Metric | Target | Measurement |
|--------|--------|-------------|
| Lighthouse Performance | ≥ 95 | Desktop + Mobile, Lighthouse CI |
| LCP (Largest Contentful Paint) | ≤ 1.5s | Home page hero text. Measured via CrUX or Lighthouse. |
| CLS (Cumulative Layout Shift) | ≤ 0.05 | Font loading with `size-adjust`. No dynamic content above the fold. |
| INP (Interaction to Next Paint) | ≤ 100ms | Critical interactions: nav clicks, tab switches, form submission. |
| Total JS bundle (home page) | ≤ 80KB (gzipped) | Primarily Motion + Radix primitives for tabs/nav. |
| First byte (TTFB) | ≤ 200ms | Static pages served from Vercel edge. |
| Total page weight (home) | ≤ 500KB | Including fonts, images, CSS, JS. |

#### Image Optimization Strategy

```typescript
// next.config.ts
const config: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 768, 1024, 1280, 1536],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
  },
};
```

- All images use `next/image` with explicit `width` and `height` to prevent CLS.
- Logo SVGs are inlined, not loaded via `<img>`.
- Client logos in the LogoBar are `next/image` with `priority={false}` and `loading="lazy"`.
- Case study architecture diagrams are SVGs loaded inline for crispness at all resolutions.
- Team headshots: 200x200 source, served at 100x100 and 200x200 via `srcset`.
- OG images: generated at 1200x630 via `opengraph-image.tsx`.

#### Font Loading Strategy

```typescript
// lib/fonts.ts
import { Inter } from 'next/font/google';
import { GeistMono } from 'geist/font/mono';

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  axes: ['opsz'], // Enable optical sizing
});

export const geistMono = GeistMono({
  variable: '--font-geist-mono',
});
```

```tsx
// app/layout.tsx
import { inter, geistMono } from '@/lib/fonts';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="bg-background text-text font-sans antialiased">
        <SkipToContent targetId="main" />
        <NavigationBar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

`next/font` automatically:
- Self-hosts the fonts (no external requests to Google Fonts CDN)
- Applies `font-display: swap` for zero-FOIT
- Generates `size-adjust` CSS to minimize CLS during font swap
- Preloads the optimal font file via `<link rel="preload">`

---

### 3.9 @21st-dev/magic Integration Plan

The @21st-dev/magic component builder is used selectively to accelerate development of visual-heavy sections where design quality directly impacts conversion. We do NOT use it as a wholesale page generator — we use it to produce specific components that we then integrate into our shadcn/ui system.

#### Integration 1: Hero Section Background Treatment

| Attribute | Detail |
|-----------|--------|
| **Section** | Home page hero (`HeroSection`) |
| **Prompt** | "Subtle dark background with a minimal grid pattern fading to transparent at edges. No gradients, no blobs, no particles. Just a faint 60px grid in oklch(0.20 0.005 260) on oklch(0.13 0.005 260) background, fading to transparent with a radial mask. CSS-only, no canvas." |
| **Expected output** | A CSS background pattern component |
| **Integration** | Applied as the `background` CSS property on the `HeroSection` container div. No JavaScript. No Motion dependency. Pure CSS. |
| **Constraint** | Must not increase CLS. Must not add to JS bundle. Must respect `prefers-reduced-motion` (though static backgrounds are inherently safe). |

#### Integration 2: Architecture Diagram Component

| Attribute | Detail |
|-----------|--------|
| **Section** | MCP Integration service detail page, "How It Works" section |
| **Prompt** | "Minimal data flow diagram showing three columns: 'Data Sources' (left, with stacked items: PostgreSQL, Salesforce, SharePoint), 'MCP Server' (center, single node with a lock icon), 'Claude' (right, single node). Connecting lines between them. Dark background (oklch 0.13), white text (oklch 0.93), amber accent (oklch 0.75 0.12 65) for the connecting lines. SVG-based, responsive. Use Geist Mono for labels." |
| **Expected output** | An SVG React component |
| **Integration** | Imported as a Server Component into the service detail page. No interactivity required. Static SVG. |
| **Constraint** | Must be an SVG, not canvas or image. Must use our design tokens for colors. Must be responsive (scale to container width). |

#### Integration 3: Case Study Stats Display

| Attribute | Detail |
|-----------|--------|
| **Section** | Case study detail page, "Results" section (`StatBlock`) |
| **Prompt** | "Horizontal stat display row: 4 stats side by side on desktop, 2x2 grid on mobile. Each stat has a large number (3.75rem, font-weight 600, oklch 0.93 text) and a small label underneath (0.875rem, oklch 0.65 text). No background cards, no borders — just typography hierarchy on a dark background. Use Inter font. Subtle whileInView count-up animation on the numbers." |
| **Expected output** | A React component with Motion animation |
| **Integration** | Replaces our basic `StatBlock` component. The count-up animation is the only client-side behavior, so the component uses `'use client'`. Wraps each number in a `motion.span` with `useMotionValue` for the counting effect. |
| **Constraint** | Must use `whileInView` with `once: true`. Must respect `prefers-reduced-motion` (skip count-up, show final value immediately). Count-up duration: 1.5s with `ease-out`. |

#### Integration 4: Service Timeline Component

| Attribute | Detail |
|-----------|--------|
| **Section** | "How We Build" on MCP Integration page and "Our Approach" page |
| **Prompt** | "Vertical timeline with 5 steps. Left side: numbered circles (1-5) connected by a thin vertical line. Right side: step title (1.25rem, font-weight 500) and description (1rem, oklch 0.65). Dark background. The line and circles use amber accent (oklch 0.75 0.12 65). Timeline line should animate drawing down as the user scrolls, using scroll-linked animation. Mobile: same layout, just narrower." |
| **Expected output** | A React component with scroll-linked Motion animation |
| **Integration** | Replaces our basic `Timeline` component. Uses `useScroll()` from Motion to link line drawing to scroll position. `'use client'` component. |
| **Constraint** | Must degrade gracefully with `prefers-reduced-motion` (show fully drawn line, no animation). Must not cause layout shift during animation. |

---

### 3.10 Launch Checklist

#### Accessibility Audit

- [ ] Run axe-core via `@axe-core/react` in development — resolve all critical and serious violations
- [ ] Run axe-core via Lighthouse CI in CI pipeline — fail build on any critical violation
- [ ] Manual keyboard navigation test: tab through every page, verify all interactive elements are reachable and operable
- [ ] Manual screen reader test (VoiceOver on macOS): verify page structure, headings hierarchy, form labels, link text, and image alt text on every page
- [ ] Verify skip-to-content link works on every page
- [ ] Verify all form inputs have associated `<label>` elements
- [ ] Verify all images have appropriate `alt` text
- [ ] Verify color contrast ratios meet WCAG 2.1 AA (4.5:1 for body text, 3:1 for large text) using the defined token palette
- [ ] Verify `prefers-reduced-motion: reduce` disables all animations
- [ ] Verify `prefers-color-scheme` is handled (site is dark by default; no light mode required for v1, but must not break if user has light mode preference)
- [ ] Verify focus indicators are visible on all interactive elements (accent ring)

#### Performance Audit

- [ ] Lighthouse CI score ≥ 95 (Performance) on every page, both mobile and desktop
- [ ] Lighthouse CI score ≥ 90 (Accessibility) on every page
- [ ] Lighthouse CI score ≥ 90 (Best Practices) on every page
- [ ] Lighthouse CI score ≥ 100 (SEO) on every page
- [ ] LCP ≤ 1.5s on home page (desktop) and ≤ 2.5s (mobile, 4G throttled)
- [ ] CLS ≤ 0.05 on all pages
- [ ] INP ≤ 100ms for tab switches, nav clicks, form field focus
- [ ] Total JS bundle (home page) ≤ 80KB gzipped — verify with `next build` output
- [ ] No render-blocking resources identified in Lighthouse
- [ ] All fonts preloaded with `next/font` — verify no external font requests in Network tab
- [ ] All images served as AVIF/WebP via `next/image` — verify with Network tab
- [ ] Verify `Cache-Control` headers on static assets: `public, max-age=31536000, immutable`

#### Cross-Browser Matrix

| Browser | Version | Platform | Status |
|---------|---------|----------|--------|
| Chrome | Latest stable | macOS, Windows, Android | [ ] |
| Firefox | Latest stable | macOS, Windows | [ ] |
| Safari | Latest stable | macOS, iOS | [ ] |
| Edge | Latest stable | Windows | [ ] |
| Safari | iOS 16+ | iPhone, iPad | [ ] |
| Chrome | Android 13+ | Pixel, Samsung | [ ] |

**Breakpoint verification for each browser:**
- [ ] 320px (small mobile)
- [ ] 375px (iPhone SE)
- [ ] 390px (iPhone 14)
- [ ] 768px (iPad portrait)
- [ ] 1024px (iPad landscape / small desktop)
- [ ] 1280px (standard desktop)
- [ ] 1536px+ (large desktop)

#### SEO Validation

- [ ] Every page has a unique `<title>` tag following the template: `{Page Title} — {Firm Name} | MCP Integration Consultancy`
- [ ] Every page has a unique `<meta name="description">` between 120-160 characters
- [ ] Every page has `og:title`, `og:description`, `og:image`, `og:url`
- [ ] OG images render correctly — test with Facebook Sharing Debugger and Twitter Card Validator
- [ ] `robots.txt` allows crawling of all public pages, blocks `/api/` routes
- [ ] `sitemap.xml` includes all public pages with correct `lastmod` dates
- [ ] JSON-LD structured data validates with Google Rich Results Test on: home (Organization), services (Service), case studies (Article), blog posts (BlogPosting)
- [ ] All internal links use Next.js `<Link>` component (enables prefetching)
- [ ] No broken links — run a link checker across all pages
- [ ] Canonical URLs set on every page
- [ ] Heading hierarchy is correct on every page (single `<h1>`, sequential `<h2>`/`<h3>`)

#### Content Validation

- [ ] No placeholder text (Lorem Ipsum, "TBD", "[TODO]") on any page
- [ ] All copy reviewed for voice/tone compliance (see Section 3.7)
- [ ] All case studies have real (or realistic anonymized) data — no fake metrics
- [ ] Legal pages (Privacy, Terms) reviewed by legal counsel
- [ ] Contact form submits correctly to the defined endpoint
- [ ] Contact form success message displays after submission
- [ ] Contact form validation messages are clear and specific
- [ ] Email notifications from contact form submissions arrive at the designated inbox

#### Infrastructure

- [ ] Domain configured and pointing to Vercel (or chosen host)
- [ ] SSL certificate active (HTTPS enforced)
- [ ] Environment variables set in production: any API keys for contact form email delivery
- [ ] Analytics configured (Vercel Analytics or Plausible — no Google Analytics for privacy)
- [ ] Error monitoring configured (Sentry or Vercel's built-in)
- [ ] Contact form rate limiting tested (5 submissions per IP per hour)
- [ ] Honeypot spam field tested (submissions with honeypot filled are rejected silently)
- [ ] 404 page displays correctly for unknown routes
- [ ] Error page displays correctly (trigger with intentional server error in staging)
- [ ] `_headers` or Vercel config sets security headers: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy` (report-only initially)

#### Final Sign-off

- [ ] Stakeholder review: Home page, Services, one Case Study, Contact page
- [ ] Mobile review on a physical device (not just browser emulation)
- [ ] Final Lighthouse run on production URL (not localhost)
- [ ] Social share preview tested: paste production URL into Slack, Twitter, LinkedIn — verify OG image and text render correctly
- [ ] Google Search Console: submit sitemap, verify indexing request

---

*End of PRD. This document is the single source of truth for v1 of the website. All implementation decisions not covered here should be escalated to the product owner before engineering begins.*
