# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

LEADRUM landing page - a French-language marketing site for a lead generation tool targeting web agencies and freelancers. The product scrapes Google Maps, analyzes websites with AI, and identifies businesses that need web development services.

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter
pnpm lint
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **React:** v19
- **TypeScript:** v5 with `ignoreBuildErrors: true` in next.config.mjs
- **Styling:** Tailwind CSS v4 (new syntax with @import and @theme inline)
- **UI Components:** shadcn/ui (New York style) built on Radix UI primitives
- **Package Manager:** pnpm
- **Analytics:** Vercel Analytics

## Architecture

### Single-Page Layout
The entire landing page is rendered from [app/page.tsx](app/page.tsx), which imports and composes section components:
- Navbar → Social Proof → Before/After → How It Works → Features → Roadmap → Video Demo → CTA → FAQ → Footer

### Component Organization
- **`components/`** - Landing page sections (hero-section.tsx, features.tsx, etc.)
- **`components/ui/`** - shadcn/ui primitive components (button.tsx, card.tsx, etc.)
- **`lib/utils.ts`** - cn() helper function for className merging with clsx and tailwind-merge
- **`hooks/`** - Shared React hooks

### Path Aliases
Configured in [tsconfig.json](tsconfig.json:21-23) and [components.json](components.json:13-18):
- `@/*` maps to root directory
- `@/components` → components/
- `@/lib` → lib/
- `@/ui` → components/ui/
- `@/hooks` → hooks/

## Styling System

### Tailwind CSS v4
Uses the new v4 syntax in [app/globals.css](app/globals.css):
- `@import "tailwindcss"` instead of directives
- `@theme inline` for CSS variable mapping
- `@custom-variant dark` for dark mode (line 4)
- No tailwind.config file - configuration via components.json

### Color Palette
Fixed dark theme with brand colors defined in CSS variables:
- **Primary:** Royal blue `#0025CE`
- **Secondary:** Blue-violet `#5764DB`
- **Accent:** Yellow `#FFD953`
- **Success:** Cyan `#00EAFF`
- **Background:** Deep black `#0D0D0D`
- **Card:** `#1A1A1A`

### Custom Utilities
Defined in [app/globals.css](app/globals.css:138-164):
- `.animate-gradient` - 8s gradient animation
- `.grid-pattern` - 4rem grid background
- `.dots-pattern` - 2rem dotted background

## Component Patterns

### shadcn/ui Integration
Components installed via shadcn CLI follow these conventions:
- Located in `components/ui/`
- Use `cn()` utility from `@/lib/utils` for conditional classes
- Radix UI primitives with Tailwind styling
- Forwarded refs and proper TypeScript types

### Adding New UI Components
```bash
npx shadcn@latest add <component-name>
```
This automatically installs to `components/ui/` with correct path aliases.

### Landing Page Sections
Section components (hero-section.tsx, features.tsx, etc.) typically:
- Export a single named function component
- Import UI primitives from `@/components/ui/`
- Use Lucide React for icons
- Include hardcoded French content
- Apply brand colors via Tailwind utility classes

## Build Configuration

### Next.js Config
[next.config.mjs](next.config.mjs):
- TypeScript errors are ignored during build (`ignoreBuildErrors: true`)
- Images are unoptimized (`unoptimized: true`)

### Important Notes
- The build will succeed even with TypeScript errors
- Fix type errors when possible, but they won't block deployment
- No image optimization - images served as-is from public/

## Content & i18n

- All content is in French
- Language set to `fr` in [app/layout.tsx](app/layout.tsx:46)
- No i18n system - hardcoded French strings
- Metadata includes French keywords and descriptions for SEO

## No Test Infrastructure

This project has no testing setup. When adding tests:
1. Install a testing framework (Jest, Vitest, or Playwright)
2. Add test scripts to package.json
3. Configure test environment for Next.js App Router
