# Gather Production Design Direction

## Status and purpose

This document defines the cohesive production design direction for the Gather public marketing website and public web experience. It synthesizes the eight creative concepts in `design-references/visual-concepts/` with the permanent product, truthfulness, quality, engineering, and responsive-design requirements in `AGENTS.md`.

The concept images are creative references, not literal page designs. Production work should retain their strongest art-direction ideas while rejecting invented claims, organizations, locations, testimonials, metrics, partnerships, availability statements, app behavior, and image-generation artifacts.

The production site should feel more refined, coherent, credible, and deliberate than any individual reference.

## Creative north star

Gather should feel like **a human logistics system in motion**: editorial and emotionally warm, but also organized, credible, and operationally clear.

The identity should balance three layers:

1. **Human warmth** through real food, hands, faces, movement, and exchange.
2. **Editorial authority** through expressive typography, generous composition, and a mature visual rhythm.
3. **Operational credibility** through clear processes, restrained interface references, and purposeful information hierarchy.

The site should feel like a civic movement supported by excellent technology—not a charity template, a generic SaaS landing page, or an enlarged app interface. Premium quality should come from restraint and intention rather than decoration.

A guiding compositional principle is: **food is always moving toward people**. Layout, imagery, route lines, and scroll rhythm should reinforce that idea.

## Reference synthesis

| Page concept | Strongest ideas to retain | Ideas to reject or verify |
| --- | --- | --- |
| Homepage / Keep Good Food Moving | Monumental headline, three-part human story, asymmetric image framing, movement motif, audience gateway | Repetitive audience cards, unverified app screens, and too many competing calls to action |
| How Gather Works | Spatial journey, connected actors, movement through a route, strong narrative sequence | Fake times, locations, organizations, records, and overly literal generated maps |
| Volunteers | Human-first imagery, flexible-participation theme, group energy, clear audience framing | Claims about verified hours, school acceptance, résumés, or app functionality unless confirmed |
| Businesses | Credible food-preparation photography, operational clarity, posting-to-impact progression | Fake dashboards, businesses, metrics, matching logic, and product details |
| Recipient Organizations | Dignified receiving imagery, preference and coordination concept, partnership-oriented tone | Fake organization identities, testimonials, receipt data, and impact numbers |
| Schools & Programs | Campus energy, community-scale framing, strong dark-green conclusion | NHS claims, student records, acceptance claims, participation data, and reporting functionality unless verified |
| Impact | Colorado-rooted landscape, transparent unavailable-data treatment, narrative and photography split | Repeated metric cards and any unverified geographic or impact claims |
| Support / Download | Strong support-focused hero, clear contribution pathways, substantial footer composition | Fake partners, logos, QR codes, availability claims, store links, and inaccurate app UI |

## 1. Overall visual identity

The production language should combine documentary community photography, confident editorial typography, warm natural materials, and a visible route connecting food, people, and impact.

Large expressive editorial moments should alternate with smaller, highly functional explanations. The result should be human without becoming sentimental, polished without becoming sterile, and technology-enabled without looking like a conventional software product site.

Every section should have a clear compositional purpose. Avoid decorative volume, generic nonprofit symbolism, excessive gradients, giant text walls, repetitive component grids, and presentation patterns that could belong to any startup.

## 2. Color system

Use a restrained palette built around warm surfaces and deep natural greens. Orange should act as a signal and movement color rather than a dominant brand wash.

> **Production note:** These color values are starting design tokens. They may be visually refined during implementation as contrast, photography, typography, and real-device rendering are evaluated. Components must reference semantic tokens rather than hard-coded values so palette adjustments remain straightforward.

### Starting tokens

| Token | Starting value | Intended use |
| --- | --- | --- |
| Forest 900 | `#123528` | Primary dark fields, footer, and high-emphasis sections |
| Forest 800 | `#194331` | Primary buttons and interactive surfaces |
| Forest 700 | `#285642` | Hover states and secondary green accents |
| Moss | `#71806A` | Supporting illustration and quiet natural details |
| Sage | `#DCE3D5` | Soft section transitions and organic backgrounds |
| Warm cream | `#F5F0E6` | Primary page background |
| Paper | `#FCFAF5` | Elevated surfaces and text areas |
| Warm stone | `#D8D1C3` | Borders, rules, and separators |
| Ink | `#17241D` | Primary text |
| Muted ink | `#59625B` | Secondary copy |
| Route orange | `#E98A24` | Path lines, active indicators, and restrained highlights |

Orange should not carry small text on cream because it may not provide sufficient contrast. Use it primarily for lines, icons, underlines, focus accents, and larger decorative signals. Interactive text should remain forest or ink.

Avoid gradients as a default surface treatment. Soft tonal transitions may occasionally support an organic background, but solid fields should do most of the work.

## 3. Typography direction and hierarchy

The serif-and-sans pairing found throughout the references is fundamental, but production typography should be more disciplined and consistent.

> **Production note:** Exact production typefaces are still to be selected. Typography must remain easy to swap by using semantic font tokens and avoiding component-level font-family declarations. Favor locally hosted, licensed, variable WOFF2 files when the final families are approved.

### Typeface roles

- Use a high-character editorial serif for campaign headlines, pull quotes, and major section titles.
- Use a warm humanist sans-serif for navigation, body copy, controls, labels, and functional explanations.
- Limit the system to two families and a purposeful set of weights.
- Do not introduce a third display or handwriting family without a supplied, approved brand asset.

### Starting hierarchy

- Campaign display: approximately `clamp(3.25rem, 7vw, 7rem)` with tight leading
- Page title: approximately `clamp(2.75rem, 5vw, 5.5rem)`
- Section heading: approximately `clamp(2rem, 3.8vw, 4rem)`
- Supporting title: 1.5–2rem
- Body lead: 1.125–1.375rem
- Body: 1–1.125rem with generous line height
- Eyebrow: 0.75–0.875rem with modest tracking

All-caps serif should be reserved for short campaign language such as “KEEP GOOD FOOD MOVING.” Longer headings should use title or sentence case. The handwritten snippets in the concepts should not be imitated unless Gather supplies an authentic handwriting asset; an artificial version could become sentimental, inconsistent, and difficult to read.

## 4. Spacing and layout philosophy

Use a structured editorial grid beneath the organic compositions.

### Starting layout parameters

- Maximum content width: approximately 1280–1360px
- Desktop grid: 12 columns
- Desktop gutters: 48–64px
- Tablet gutters: 32–40px
- Mobile gutters: 20–24px
- Major section spacing: 112–160px on desktop and 72–96px on mobile
- Body-copy measure: approximately 55–68 characters

Sections should alternate in density:

1. expressive hero
2. quiet explanatory space
3. immersive photography or process sequence
4. focused action or impact moment

This cadence is more important than filling every viewport with components. Negative space should separate ideas. Overlap should be reserved for major visual transitions rather than applied to every image or surface.

## 5. Header and navigation

Retain the references' simple, integrated header treatment:

- Gather wordmark at left
- compact primary navigation centered or center-right
- utility action and one primary call to action at right
- warm cream surface integrated with the opening composition
- restrained orange underline or rule for the active section

### Recommended information architecture

- How it works
- Get involved
- Impact
- About
- Support

“Get involved” can expose volunteers, businesses, recipient organizations, and schools in a clear audience menu. This keeps the primary navigation calm and prevents the header from becoming overcrowded.

“Log in,” “Download Gather,” platform-store links, and other product-specific actions should appear only when their destinations and availability are verified.

### Mobile navigation

- Show the wordmark and one clearly labeled menu button.
- Use a calm full-height or large-sheet navigation surface.
- Expose the audience links directly.
- Place one verified primary action near the bottom.
- Provide an obvious close action and correct keyboard focus management.

A lightly sticky header is appropriate. Heavy blur, excessive transparency, and decorative motion are unnecessary.

## 6. Button and call-to-action system

Use four deliberate action levels:

1. **Primary:** filled forest pill with light text
2. **Secondary:** cream or transparent outline button
3. **Text action:** underlined or arrow-led link
4. **Icon action:** circular arrow used only as part of a labeled control

### Interaction standards

- Minimum 44px touch height
- Consistent pill radius
- Visible keyboard focus ring
- Hover state using color rather than movement alone
- Arrow movement limited to a few pixels
- No unlabeled arrow-only navigation
- One clear primary action per section

Not every audience or feature needs its own button. Editorial lists and contextual text links should replace repeated pill controls where appropriate.

## 7. Photography treatment

Photography should be documentary, tactile, and specific:

- natural or softly controlled light
- visible food texture and real working environments
- moments of preparation, transport, handoff, and collaboration
- subjects portrayed with dignity and agency
- candid movement rather than posed charity imagery
- varied ages and roles without tokenistic casting
- consistent warm grading with controlled greens

Avoid repeatedly showing identical models, branded shirts, tote bags, or implausibly perfect produce. The concepts overuse staged Gather merchandise; production photography should make the work feel real before it makes the brand visible.

### Audience perspectives

- Businesses: preparation and responsible handoff
- Volunteers: movement, navigation, and human connection
- Recipient organizations: receiving, organizing, and serving
- Schools: groups, participation, and community context
- Impact: place, network, and cumulative human effect

App and dashboard imagery should be used only after the real interfaces are available, accurate, and approved. Photography must be commissioned, licensed, or otherwise cleared for production use.

## 8. Organic shapes and image masking

The references' large asymmetrical image masks are stronger than their smaller card treatments.

Use:

- large arched corners
- soft asymmetric rectangles
- occasional cream cutouts around typography
- layered images sharing a visual edge
- low-contrast topographic or landscape-like section boundaries

Limit each composition to one dominant mask language. If every image has a different blob shape, the system will feel generated rather than art-directed.

Prefer CSS border radii and simple clipping over complex masks. They respond more predictably across breakpoints and are less expensive to render. Botanical details should remain sparse and should ideally come from an approved Gather illustration set.

## 9. Route/path line motif

The route line should become Gather's most recognizable connective device.

### Visual grammar

- 1.5–2px orange line
- rounded dashes or a thin solid stroke
- circular waypoints with a cream outer ring
- occasional leaf or sprout terminal
- gentle directional curves rather than decorative scribbles
- green secondary paths only when representing a distinct layer

### Purpose by context

- Hero: suggest continued movement beyond the viewport
- How Gather Works: connect actual process stages
- Audience pages: connect a participant to action and outcome
- Impact: connect individual rescues to cumulative results
- Closing call to action: carry the journey into the next action

The route should usually appear once or twice per page, not snake around every section. Keep it behind content, away from text, and non-interactive unless it is a genuine progress control.

Implementation should use lightweight decorative SVG or CSS marked `aria-hidden`. Create a small set of responsive path compositions instead of relying on one enormous page-wide SVG.

## 10. Motion and scroll interaction

Motion should reinforce movement and causality.

Appropriate opportunities include:

- route lines drawing as a section enters
- waypoint nodes activating sequentially
- image masks revealing softly
- process stages fading or translating a short distance
- number transitions only when displaying real live data
- header condensing subtly after scroll

Avoid:

- scroll-jacking
- long parallax sequences
- constant floating elements
- animated decorative leaves
- large entrance delays
- motion on every card or heading

Use CSS and Intersection Observer for small client-side islands. All movement must have a complete static presentation under `prefers-reduced-motion`. Transform and opacity should do most animation work.

## 11. Desktop composition principles

Desktop pages should use asymmetry intentionally:

- large type on one side with photography occupying more than half the viewport
- controlled image overlaps showing multiple stages or participants
- occasional typography that visually cuts into a large media shape
- full-width narrative bands for major transitions
- process content moving horizontally or diagonally when that improves comprehension

Do not repeat the same left-copy/right-image section throughout a page. Rotate between:

- asymmetric hero
- open process field
- editorial split
- full-width photograph
- typographic statement
- actor network
- dark concluding field

The concepts often place too many cards below a strong hero. Production pages should allow the hero's visual language to continue into the page instead of immediately reverting to a component grid.

## 12. Mobile-specific art direction

Mobile must reinterpret rather than shrink each desktop composition.

- Place the headline first, followed by one dominant image.
- Convert multi-image hero mosaics into a deliberate sequence rather than tiny overlapping thumbnails.
- Convert horizontal process flows into a vertical route.
- Show one accurate app screen at a time rather than several miniature devices.
- Simplify decorative paths and use fewer nodes.
- Preserve large typography while controlling line breaks intentionally.
- Move secondary calls to action below the primary story.
- Use mobile-specific image crops rather than relying on `object-position` alone.
- Keep semantic reading order identical to visual order.

Avoid horizontal carousels for essential information. They hide content and often create poor keyboard and screen-reader behavior.

## 13. Avoiding repetitive card layouts

Use cards only when content represents genuinely discrete, comparable objects.

Prefer:

- editorial columns separated by rules
- connected timelines
- image-led narrative sequences
- full-width audience bands
- typographic lists with icons
- split photography and copy
- actor diagrams
- inline facts
- stepped process fields
- alternating chapter sections

When cards are appropriate, place them inside one larger shared surface rather than giving every item its own shadow, border, radius, and action. One visually dominant panel with several open supporting items will feel more intentional than five equal cards.

## 14. Ideas to reuse across pages

The reusable Gather language should include:

- forest, cream, and restrained orange palette
- editorial serif and humanist sans pairing
- route line and waypoint grammar
- large asymmetric media frames
- consistent documentary photography grade
- shared header and substantial footer
- audience eyebrow treatment
- primary and secondary action system
- open icon-and-rule feature lists
- dark forest closing section
- recurring movement from action to shared outcome

These elements should create recognition without forcing every page into the same template.

## 15. Page-specific art direction

### Homepage / Keep Good Food Moving

Use the richest multi-part hero and broadest audience overview. Introduce businesses, recipient organizations, and volunteers as one coordinated system. Use the route line to establish movement, then shift into fewer, more editorial audience gateways rather than five equal cards.

### How Gather Works

Make the route motif the primary explanatory structure. Show the flow among participants through a clear sequence without invented times, maps, organizations, or product behavior. Favor a spatial narrative on desktop and a vertical journey on mobile.

### Volunteers

Use a human-scale day-in-the-life sequence and flexible participation theme. Emphasize people and movement before interface. Only show opportunity claiming, verified service, school hours, or records when those functions and claims are confirmed.

### Businesses

Center the composition on preparation, responsible handoff, and operational simplicity. An accurate posting-to-completion flow can provide product proof when real interfaces exist. Do not use fictional dashboards, partners, matching details, or impact reports.

### Recipient Organizations

Prioritize dignified receiving imagery, coordination, reliability, and partnership. Preferences or incoming-rescue interfaces may be useful only if they reflect the actual product. Do not use fictional organizations, receipt details, testimonials, or impact totals.

### Schools & Programs

Use campus-scale group imagery and a confident institutional rhythm. The dark-green conclusion from the reference is a strong page-specific device. Do not claim NHS acceptance, verified student records, academic credit, reporting, or program adoption without confirmation.

### Impact

Use Colorado-rooted place imagery and real public reporting. If verified metrics are unavailable, use an honest editorial explanation or restrained unavailable-data state rather than placeholder numbers. Avoid a row of identical metric cards; combine real data with narrative, photography, and methodology.

### Support / Download

Present verified support paths and product availability clearly. This page may carry the most comprehensive closing action and footer composition. Do not show fake partner logos, app-store availability, QR codes, donation methods, or product screenshots.

The hero system may share proportions and typography across pages, but each page should not reuse the same three-image collage.

## 16. Accessibility and performance

### Accessibility requirements

- Meet WCAG AA contrast for text and controls.
- Use semantic headings and landmarks.
- Provide a skip-navigation link.
- Keep logical DOM order independent of visual overlap.
- Make menus and disclosures keyboard operable.
- Provide visible focus states.
- Maintain minimum 44px touch targets.
- Write descriptive alt text for meaningful photography.
- Use empty alt text and `aria-hidden` for decorative foliage and paths.
- Do not communicate critical meaning only through orange, motion, or position.
- Keep text readable without interference from photography.
- Preserve layout and reading order at 200% zoom.
- Provide complete reduced-motion behavior.

### Performance requirements

- Use Server Components by default.
- Limit client components to navigation and intentional interaction.
- Use `next/image` with accurate `sizes`, reserved dimensions, and art-directed crops.
- Deliver correctly sized AVIF or WebP images.
- Give priority only to the true Largest Contentful Paint image.
- Use locally hosted, subsetted WOFF2 fonts.
- Avoid animation libraries unless native capabilities prove insufficient.
- Use SVG or CSS for the route motif instead of canvas.
- Minimize backdrop filters and large shadows.
- Avoid autoplay video in the initial production pass.
- Prevent layout shifts from overlapping imagery and font swaps.

## 17. Recommended component and design-system architecture

The repository is currently a clean Next.js App Router foundation with strict TypeScript, Tailwind CSS, and a temporary root page. No legacy component system needs to be preserved.

### Recommended structure

```text
src/
  app/
    (marketing)/
      layout.tsx
      page.tsx
      how-it-works/
      volunteers/
      businesses/
      organizations/
      schools/
      impact/
      support/
    layout.tsx
    globals.css
  components/
    site/
      site-header.tsx
      mobile-navigation.tsx
      site-footer.tsx
    ui/
      button-link.tsx
      container.tsx
      section-heading.tsx
      media-frame.tsx
      route-line.tsx
    sections/
      campaign-hero.tsx
      audience-gateway.tsx
      process-journey.tsx
      editorial-split.tsx
      photo-mosaic.tsx
      impact-summary.tsx
      closing-cta.tsx
  content/
    navigation.ts
    site.ts
  lib/
    metadata.ts
    image.ts
  types/
    content.ts
public/
  images/
    shared/
    home/
    volunteers/
    businesses/
    organizations/
    schools/
    impact/
```

### Architecture principles

- Keep page composition in route files and reusable visual grammar in components.
- Build a few purposeful hero compositions rather than one component with many boolean variants.
- Keep navigation, global actions, and approved campaign language in typed content modules.
- Keep page-specific narrative copy close to its route.
- Define color, spacing, radius, typography, and motion through semantic Tailwind and CSS tokens.
- Use Server Components unless browser state is required.
- Isolate the mobile menu and scroll-triggered route animation into small client components.
- Do not introduce a CMS, UI library, animation package, or icon package without a concrete need.
- Add metadata and structured data per route only after truthful copy and destinations are established.
- Treat real photography, real app captures, and verified impact content as required production inputs, not interchangeable placeholders.

Avoid large components controlled by many visual and behavioral flags. A small family of explicit compositions is easier to art-direct, test, and evolve than a universal section component.

## Recommended implementation sequence

1. Establish semantic tokens, typography, container rules, header, footer, and action primitives.
2. Build the homepage hero and one representative editorial section.
3. Validate desktop, tablet, mobile, accessibility, and performance.
4. Establish the route motif system.
5. Build How Gather Works as the reference implementation for process storytelling.
6. Derive audience pages without cloning their layouts.
7. Add Impact and Support only when their data, availability, and action claims are verified.

## Production guardrails

Never present development placeholders as public claims. Before publication, verify every metric, organization name, location, testimonial, partnership, platform link, product screen, donation path, and availability statement with an authoritative Gather source.

The design system should make the site visually coherent. It should not erase page-specific storytelling or encourage mechanical reuse. Every production section must earn its visual treatment through content, function, and audience need.
