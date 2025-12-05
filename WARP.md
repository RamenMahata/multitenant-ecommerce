# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
This is a multitenant e-commerce application built with Next.js 15.2.4, React 19, TypeScript, and Tailwind CSS v4. It uses the App Router architecture (not Pages Router).

## Development Commands

### Running the Application
```bash
npm run dev          # Start development server at http://localhost:3000
npm run build        # Create production build
npm start            # Run production server (requires build first)
npm run lint         # Run ESLint checks
```

The project uses Bun for package management (bun.lock present), but npm commands work as well.

### Development Workflow
- The dev server auto-reloads on file changes
- Primary entry point for pages: `src/app/page.tsx`
- Root layout with metadata: `src/app/layout.tsx`
- Global styles: `src/app/globals.css`

## Architecture

### Framework & Structure
- **Next.js App Router**: Uses the modern `app/` directory structure (not `pages/`)
- **File-based routing**: Routes are defined by folder structure in `src/app/`
- **Server Components by default**: All components in `app/` are React Server Components unless marked with `"use client"`

### TypeScript Configuration
- Path aliases configured: `@/*` maps to `./src/*`
- Target: ES2017
- Strict mode enabled
- Use path aliases for imports: `import { Component } from "@/components/Component"`

### Styling
- **Tailwind CSS v4**: Uses the new `@import "tailwindcss"` syntax in globals.css
- **Custom theme**: CSS variables for colors defined in `globals.css` using `@theme inline`
- **Fonts**: Geist Sans and Geist Mono loaded via `next/font/google`
- Dark mode: Configured via `prefers-color-scheme` media query

### Code Quality
- ESLint configured with Next.js core web vitals and TypeScript rules
- Configuration in `eslint.config.mjs` using flat config format
- Extends: `"next/core-web-vitals"` and `"next/typescript"`

## Key Patterns

### Component Creation
- Place components in `src/app/` for route components
- For shared components, create `src/components/` directory (not yet present)
- Use TypeScript with proper typing for props
- Server Components by default; add `"use client"` only when needed for interactivity

### Image Handling
- Use Next.js `Image` component from `next/image`
- Static assets in `public/` directory
- Reference public assets with `/filename.ext`

### Metadata
- Define `metadata` export in layout.tsx or page.tsx files
- Type with `Metadata` from `"next"`

## Project Status
This appears to be a newly initialized Next.js project. The codebase currently contains:
- Standard Next.js scaffolding
- Basic layout and landing page
- No custom components, API routes, or business logic yet
- No database configuration or data models visible

When building out the multitenant e-commerce functionality, consider organizing code into:
- `src/components/` - Reusable UI components
- `src/lib/` - Utility functions and shared logic
- `src/app/api/` - API routes
- `src/types/` - TypeScript type definitions
- Tenant-specific routing patterns in the app directory
