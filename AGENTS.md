<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Gather Public Website

This repository is strictly for the public Gather marketing website and public web experience.

Do not build or modify the separate Gather native application, Expo project, backend infrastructure, Supabase database architecture, or App Store code unless a future task explicitly requires a small public-site integration.

## Product

Gather is a food-rescue and volunteer-impact platform connecting:

- businesses with surplus food
- recipient organizations that can use it
- student and community volunteers who transport it

Gather's mission is:

Reduce food waste. Fight hunger. Make helping your community easier.

Gather is initially focused around Colorado and is designed to expand later.

## Quality Standard

The website must feel like a legitimate, well-funded modern organization/startup.

It must be:

- premium
- highly polished
- warm
- human
- trustworthy
- professional
- modern
- visually memorable
- responsive
- accessible
- performant

Never default to generic nonprofit templates, repetitive card grids, cheesy charity graphics, excessive gradients, giant paragraphs, or generic SaaS design patterns.

Every section should feel intentionally art-directed.

## Visual Direction

Use:

- deep natural greens
- warm cream/off-white surfaces
- restrained warm accents
- premium typography
- generous spacing
- sophisticated photography
- subtle organic shapes
- refined rounded forms
- strong editorial hierarchy
- restrained motion

A recurring thin route/path motif should visually represent food moving through the community.

The website should share Gather's brand with the app without looking like an enlarged mobile application.

## Major Brand Messages

Important campaign language includes:

- KEEP GOOD FOOD MOVING.
- JOIN THE MOVEMENT.
- Good food deserves somewhere to go.
- Every rescue leaves a mark.
- Power the next rescue.

Use exact final copy supplied by future tasks rather than inventing unsupported claims.

## Truthfulness

Never invent:

- Gather impact numbers
- partner organizations
- schools
- sponsors
- testimonials
- App Store availability
- Google Play availability
- official NHS acceptance
- official school acceptance
- business partnerships
- donation totals
- geographic coverage

Development placeholders must never appear to be real public claims.

## Engineering

Current stack:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- npm

Maintain:

- clean component architecture
- semantic HTML
- responsive design
- strong accessibility
- reduced-motion support
- image optimization
- excellent Core Web Vitals
- minimal unnecessary client-side JavaScript
- strong SEO foundations
- no committed secrets

Do not add dependencies casually. Prefer native web/CSS capabilities when appropriate.

## Responsive Design

Mobile is a separately art-directed experience, not a shrunken desktop site.

Every major section must be intentionally designed and tested for:

- mobile
- tablet
- desktop

Avoid layouts that only look good at one viewport.

## Development Workflow

For substantial visual work:

1. inspect the existing implementation
2. implement carefully
3. run lint
4. run production build
5. inspect the actual rendered result when possible
6. fix obvious visual or functional problems
7. summarize changes and validation

Do not leave intentionally broken intermediate states.

Do not redesign unrelated completed sections during narrowly scoped tasks unless necessary for consistency or correctness.
