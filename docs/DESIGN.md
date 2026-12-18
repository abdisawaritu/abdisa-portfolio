# Portfolio Design Specification

Single source of truth for the design and architecture of this personal developer portfolio.
Last updated: 2026-12-18.

## How to read this document

Every decision carries a status tag:

- **[A] Approved**: decided by the project owner. Do not change without the owner's approval.
- **[P] Proposed**: needed to implement, but derived or suggested and not yet explicitly approved. Implementation may follow it, and the owner can still change it.
- **[O] Open**: unresolved. Do not implement until the owner decides. See section 16.

Personal content (biography, project descriptions, dates, links) is not stored here. This document covers design and structure, plus the owner's decisions about how content is labeled (for example, certifications versus training).

## 1. Principles

- **[A]** Light, minimal, professional, responsive and accessible.
- **[A]** Not allowed: dark mode, gradients, 3D effects, particles, skill bars, testimonials, a database, a blog.
- **[A]** No vague headline counters (for example "2+ Experience" or "100+ Commits").
- **[A]** The section list and structure in section 9 are fixed.
- **[P]** No decorative animation. Short color transitions only (150ms or less).

## 2. Technology and constraints

| Item | Decision | Status |
|---|---|---|
| Framework | Next.js 16 App Router (16.5.3 installed) | [A] |
| UI library | React 19 (19.3.1 installed) | [A] |
| Language | TypeScript (strict mode) | [A] |
| Styling | Tailwind CSS 4 (4.3.3 installed), loaded through `@tailwindcss/turbopack` in `next.config.ts` | [A] |
| Data | Static TypeScript modules in `src/data`; no database | [A] |
| Fonts | Geist Sans and Geist Mono via `next/font/google` | [A] |
| Next.js config | `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts` | existing config |

Framework constraints (verified in the bundled docs at `node_modules/next/dist/docs/`):

- Next.js 16 differs from older versions. Read the relevant bundled guide before writing framework code (see `AGENTS.md`).
- With `cacheComponents` on, `new Date()` in a Server Component causes a prerender error unless it is inside a `"use cache"` function or behind a Suspense boundary. This affects the footer copyright year.
- `cacheComponents`, `partialPrefetching` and Server Actions are not supported with `output: 'export'`. A static-hosting choice would require changing `next.config.ts`.
- Tailwind through `@tailwindcss/turbopack` applies to Turbopack builds only. A `--webpack` build would need `@tailwindcss/postcss` and a `postcss.config.mjs`.

## 3. Colors

All colors are **[A]**. They are defined as Tailwind theme tokens in `src/app/globals.css`, so each name below is also a Tailwind utility suffix (for example `bg-surface`, `text-muted`).

| Token | Hex | Purpose | Contrast |
|---|---|---|---|
| `background` | `#FFFFFF` | Primary background | n/a |
| `surface` | `#F8FAFC` | Secondary background | n/a |
| `foreground` | `#0F172A` | Primary text | 17.85:1 on white |
| `muted` | `#475569` | Secondary text | 7.58:1 on white, 7.24:1 on `surface` |
| `accent` | `#1D4ED8` | Primary blue (links, primary buttons, focus ring) | 6.70:1 on white |
| `accent-hover` | `#1E40AF` | Hover state | 8.72:1 with white text |
| `accent-pressed` | `#1E3A8A` | Pressed state | 10.36:1 with white text |
| `accent-soft` | `#EFF6FF` | Tag background | `accent` text 6.16:1 |
| `line` | `#E2E8F0` | Borders | 1.23:1 (decorative only) |
| `field` | `#64748B` | Form field color | 4.76:1 on white |
| `error` | `#B91C1C` | Error | 6.47:1 on white |
| `success` | `#15803D` | Success | 5.02:1 on white |
| `footer` | `#0F172A` | Footer background | n/a |
| `footer-text` | `#CBD5E1` | Footer text | 12.02:1 on `footer` |
| `footer-focus` | `#93C5FD` | Focus ring on the footer | 9.90:1 on `footer` |

Contrast ratios were calculated with the WCAG relative-luminance formula.

Rules:

- **[A]** `footer-focus` is kept. `accent` on `footer` is only 2.66:1, which is below the 3:1 needed for focus indicators.
- **[A]** The `card` token (`#FFFFFF`) is not part of the spec and was removed from `globals.css` in task T04 (`1fb6fe5`). Cards use `background`.
- **[P]** Never use `accent` for text or links on `footer`. Footer links use `footer-text`.
- **[P]** `line` is decorative only. A boundary that identifies an interactive control must use a color with at least 3:1 contrast (for example `field`).
- **[P]** `field` is used for form field borders and placeholder text. Typed text uses `foreground`.
- **[P]** Primary buttons use white text on `accent`. Tags use `accent` text on `accent-soft`.

## 4. Typography

| Style | Mobile and tablet (below 1024px) | Desktop (1024px and above) | Weight | Line height |
|---|---|---|---|---|
| H1 | 36px | 56px | 600 | 1.1 |
| H2 | 28px | 36px | 600 | 1.2 |
| H3 | 20px | 24px | 600 | 1.3 |
| Body | 16px | 17px | 400 | 1.65 |
| Label | 14px | 14px | 500 | 1.4 |

- **[A]** Geist Sans for general text. Geist Mono for labels.
- **[A]** The sizes in the table, the line heights and the font weights.
- **[A]** The type size changes at the desktop breakpoint (1024px).
- **[A]** Tablet uses the mobile sizes until the 1024px desktop breakpoint (O4, resolved).
- **[P]** Labels are not forced to uppercase.
- **[A]** Tailwind has no 56px, 28px or 17px step, so the scale is defined in `globals.css` as the utilities `text-h1`, `text-h2`, `text-h3` and `text-label`, plus the body size on `<body>`. Sizes are in `rem`, and the classes are used without breakpoint prefixes. Implemented in task T05 (`a2b4443`).
- **[A]** The global body line height of 1.65 is already set in `globals.css`.

## 5. Breakpoints

| Name | Range | Tailwind prefix |
|---|---|---|
| Mobile | below 768px | none (mobile first) |
| Tablet | 768px to 1023px | `md` |
| Desktop | 1024px and above | `lg` |

- **[A]** Tablet breakpoint 768px and desktop breakpoint 1024px (they match Tailwind's `md` and `lg` defaults).
- **[P]** Styles are written mobile first. The layout must work from 320px width and at 200% zoom.

## 6. Layout and spacing

| Item | Value | Status |
|---|---|---|
| Maximum content width | 1152px | [A] |
| Grid | 12 columns, left-aligned | [A] |
| Section vertical spacing | 64px mobile, 80px tablet, 96px desktop | [A] |
| Page side padding | 16px mobile, 24px tablet, 32px desktop | [A] |
| Card padding | 24px | [A] |
| Radius for cards, buttons and fields | 8px | [A] |
| Card shadows | None | [A] |
| Section backgrounds | Alternating `background` and `surface` | [A] |
| Grid gap | 24px | [A] |
| Tag radius | 6px | [A] |
| Tag padding | 8px at the sides, 4px at the top and bottom | [A] |
| Container alignment | Centered in the viewport, with text left-aligned inside | [P] |
| Side padding relative to the 1152px width | Padding sits outside the 1152px (outer width up to 1216px at desktop) | [A] |
| First section background | `background`, then alternating | [P] |
| Borders | 1px `line` | [P] |

**[A]** Implemented in `globals.css` as the utilities `page-container`, `section-spacing`, `card-padding` and `grid-12`, and the radius tokens `rounded-card`, `rounded-button`, `rounded-field` and `rounded-tag`. Values are in `rem`. Task T06 (`68c5c41`).

**[A]** Spacing inside sections: the gap between the label and the heading is 8px, and the gap between the heading and the content is 32px (O8, resolved). Items in a `grid-12` grid use the 24px grid gap. Spacing between items in non-grid lists is not specified yet (O12).

## 7. Components

Reusable components live in `src/components/ui` and `src/components/layout`.

| Component | Specification | Status |
|---|---|---|
| Button, primary | `accent` background, white text, hover `accent-hover`, pressed `accent-pressed`, 8px radius, 44px minimum height, with a transparent 1px border so both variants have the same size | [A] |
| Button, secondary | `foreground` text with a 1px `field` border (4.76:1 on white, 4.55:1 on `surface`). On hover the text and border turn `accent`, and when pressed `accent-pressed`. No fill. | [A] |
| Button, both variants | Geist Sans at the body size, weight 500, 24px side padding, 8px vertical padding (so wrapped text keeps its spacing) and a 150ms color transition (none for visitors who prefer reduced motion). It renders a link (`<a>`) when given an `href`, and otherwise a `<button>` that defaults to `type="button"`. Implemented in `src/components/ui/Button.tsx` (T12, `408f79a`). | [A] |
| Tag | `accent-soft` background, `accent` text, Geist Mono 14px (the `text-label` style), 6px radius, 8px side and 4px top and bottom padding. It is an `inline-block` `<span>`, so tags sit side by side. Implemented in `src/components/ui/Tag.tsx` (T13, `e536eff`). | [A] |
| Card | `background` fill, 1px `line` border, 8px radius, 24px padding, no shadow. It is a plain `<div>` with no heading or link of its own, and the content decides the semantics. Implemented in `src/components/ui/Card.tsx` (T13, `e536eff`). | [A] |
| Link | `accent` color, underlined on hover and focus | [P] |
| Form field | Visible label above the field, 1px `field` border, 8px radius, `error` text linked by `aria-describedby`, `success` text announced to assistive technology, placeholders never replace labels | [A] colors and radius, [P] behavior |
| Form field, label and control | The label is Geist Sans at the body size, weight 500, `foreground`, with an 8px gap above the field. A required field also shows "(required)" in `muted` after the label. That text is hidden from screen readers because the native `required` attribute already announces it. The control has a `background` fill, a 16px side and 8px vertical padding, a 44px minimum height and a `field` border, with `foreground` typed text and a `field` placeholder (4.76:1 on white). | [A] |
| Form field, error and behavior | While a field has an error its border turns `error`, the message appears below it in `error` text at the body size with an 8px gap, and the control gets `aria-invalid` and an `aria-describedby` that points at the message (a caller's own `aria-describedby` is kept). `label` is a required prop, and `TextField` accepts only the types `text`, `email`, `tel` and `url`. `TextArea` shows 5 rows by default and can be resized vertically. An extra `className` goes on the wrapper around the label, control and error. The components hold no state and no submission logic, so they are Server Components that work inside a client form. The announced `success` text belongs to the form (T27), not to a single field. Implemented in `src/components/ui/TextField.tsx`, `TextArea.tsx` and the shared `FieldParts.tsx` (T14, `a092e67`). | [P] |
| Page container | Centered, 1152px content width, with 16px, 24px and 32px side padding outside it. Implemented in `src/components/layout/Container.tsx` (T10, `7583645`). | [A] |
| Section wrapper | `id`, `aria-labelledby` pointing at the H2, a Geist Mono 14px label in `muted` above an H2, section spacing and a required `tone` (white `background` or light `surface`). Label-to-heading gap 8px, heading-to-content gap 32px. Implemented in `src/components/layout/Section.tsx` (T11, `d99eb70`). A section without a heading (the Hero) can pass its own `aria-labelledby`. | [A] |
| Skip link | The first focus stop on every page, with the text "Skip to main content" that jumps to `<main id="main">`. It sits just above the top edge of the viewport, out of sight but reachable by keyboard and screen reader. On focus it moves 16px into view at the top left and looks like the primary Button: white text on `accent`, 8px radius, weight 500, 44px minimum height, plus the global focus ring. `z-50` keeps it above the sticky navbar. There is no animation. Implemented in `src/components/layout/SkipLink.tsx` and rendered first in the body by `src/app/layout.tsx` (T15, `38ff47d`). | [A] |
| Navbar | The sticky site header with the brand and the section links. The details are in section 8. Implemented in `src/components/layout/Navbar.tsx` (T16, `3251064`) and rendered by `src/app/layout.tsx` right after the skip link. | [A] |
| Mobile menu | The navigation for screens below 768px, in `src/components/layout/MobileMenu.tsx` (T17, `7550b52`), rendered by the Navbar. It is a disclosure button and a panel with the same six links. The behavior and look are in section 8. It is the only client component so far. The links reach it as plain `{ label, href }` data from the server-rendered Navbar, and no third-party library is used. | [A] button look, [P] behavior and panel |
| Focus ring | 2px solid `accent`, 2px offset on `:focus-visible` (already in `globals.css`). On the footer it uses `footer-focus`. | [A] |
| Icons | Inline SVG only, no icon library | [P] |
| Motion | Smooth scrolling only when `prefers-reduced-motion` allows it (already in `globals.css`) | [A] |

## 8. Navigation

- **[A]** Sticky navbar, 64px high. Implemented in T16 (`3251064`) as a `<header>` with `position: sticky` at the top, 64px tall including its border, and `z-40` (the skip link, `z-50`, stays above it).
- **[A]** Accessible mobile navigation using a disclosure button. Implemented in T17 (`7550b52`) as the `MobileMenu` client component, rendered by the Navbar below 768px.
- **[P]** The bar has an opaque `background` and a 1px `line` bottom border, with no transparency, blur or drop effects. Implemented.
- **[A]** The brand sits on the left and links to the top of the page (`/#hero`). Its text is the profile name (`profile.name`), in Geist Sans at the body size, weight 600, `foreground`, with a 44px minimum height. It has no hover style, because none was specified.
- **[A]** Section links are About, Skills, Projects, Experience, Education and Contact, in that order, read from `src/data/navigation.ts`. Each is body size, weight 500 and `foreground`, turns `accent` on hover (the same hover as the secondary Button, 150ms, none for visitors who prefer reduced motion), and has no underline. Each has 12px of side padding and a 44px minimum height for the touch target. A `-mr-3` on the list lines the last link's text up with the right edge of the page content.
- **[A]** Responsive behavior: the six links appear from 768px (`md`), so tablets and desktops show them inline and they fit on one row at 768px. Below 768px the inline links are hidden and the mobile menu button (T17) takes their place.
- **[P]** Landmarks: the bar is a `<header>` and the links sit in a `<nav aria-label="Main">` list, so the footer can have its own labelled `nav`. The mobile menu is a second `<nav aria-label="Main">`. Only one of the two is displayed at any width, because the other is `display: none`, so assistive technology sees a single "Main" navigation.
- **[A]** The brand and the section links are plain `<a>` anchors, not `next/link`, with hrefs of the form `/#<sectionId>` built by one typed `sectionHref` helper. Reason: a router link to the URL the visitor is already on does nothing, so clicking "Projects", scrolling away and clicking "Projects" again did not scroll (found in browser testing at 768px and 1024px). A plain anchor always scrolls. The `/` prefix keeps the links working from other routes, such as the not-found page, which uses the same layout. The Next.js lint rule `@next/next/no-html-link-for-pages` rejects a literal `/#...` href, so the hrefs go through the helper, and the rule is not suppressed.
- **[A]** Mobile menu button (chosen by the owner): an inline SVG hamburger icon that turns into an X while the menu is open, next to the visible word "Menu". The word is the button's accessible name, and the icon is hidden from assistive technology. It uses the navbar link style (weight 500, `foreground`, `accent` on hover, the 150ms color transition and none for visitors who prefer reduced motion), 12px of side padding and a 44px minimum height. A `-mr-3` lines it up with the right edge of the page content, like the desktop links.
- **[P]** Mobile menu behavior (implemented and tested in T17): the button has `aria-expanded` and an `aria-controls` that points at the panel (its id comes from `useId`). While the menu is closed the panel is `hidden`, so its links cannot be reached by keyboard or screen reader. Enter and Space open the menu, and clicking the button again closes it. Escape closes it from anywhere on the page and returns focus to the button. Selecting any link in the bar closes it: the six section links and the brand. Focus is not moved after a selection, so Tab continues after the section that was jumped to and Shift+Tab goes back to the Menu button. A repeated click on the same link still scrolls. No third-party library is used.
- **[P]** Mobile menu panel: a full-width drop-down that opens over the page just under the 64px bar and does not push the page down. It has an opaque `background`, 1px `line` borders at the top and bottom and six links of at least 44px each, aligned with the page content. Its height is limited to the space under the bar (`100dvh` minus 4rem) and it scrolls when that is too short, with `scroll-py-2` so a focused link keeps its full focus ring inside the panel.
- **[P]** Mobile menu limits, as tested: tapping outside the bar or on blank space in the panel does not close it, because the spec lists only the button, Escape and link selection. The open state is kept if the window is widened past 768px (the menu is then hidden) and narrowed again.
- **[P]** Anchor targets use `scroll-padding-top: 5rem` (already in `globals.css`) so headings are not hidden under the 64px bar. Checked in T16: every link puts its section at 80px from the top of the viewport, below the bar.
- **[A]** Highlighting the active section is outside the current scope (O3, resolved). The navbar does not track scroll position.

## 9. Page sections

**[A]** Sections, in order: 1. Navbar, 2. Hero, 3. About, 4. Skills, 5. Projects, 6. Experience, 7. Education, 8. Contact, 9. Footer. Testimonials are excluded.

| Section | Anchor id | Background | Layout on the 12-column grid | Status |
|---|---|---|---|---|
| Navbar | none | `background` | Full width bar, content inside the container | [A] section, [P] details |
| Hero | `hero` | `background` | Text in columns 1 to 8. Optional photo in columns 9 to 12 if one is provided. | [A] section, [P] layout |
| About | `about` | `surface` | Text in columns 1 to 8. Languages are shown here. | [A] section and languages, [P] layout |
| Skills | `skills` | `background` | Category cards containing tags. No levels or bars. | [A] section, [P] layout |
| Projects | `projects` | `surface` | Cards: one column on mobile, two on desktop. | [A] section, [P] layout |
| Experience | `experience` | `background` | List with a Geist Mono date label in columns 1 to 3 and details in columns 4 to 12. | [A] section, [P] layout |
| Education | `education` | `surface` | Same pattern as Experience, plus a certifications and training group (see section 11). | [A] section and certifications group, [P] layout |
| Contact | `contact` | `background` | Intro in columns 1 to 5, form in columns 6 to 12. | [A] section, [P] layout, [O] form delivery |
| Footer | none | `footer` | `footer-text` on `footer`, copyright and the same links as the navbar. | [A] section, [P] details |

**[A]** Page shell (T15, `38ff47d`): `src/app/page.tsx` renders `<main id="main">` with seven empty `Section` wrappers in the order Hero, About, Skills, Projects, Experience, Education and Contact. Their ids and backgrounds follow the table above, alternating `background` and `surface` and starting with `background`. The wrappers have no headings and no text of their own, and each one is replaced by its section component as that section is built. **[P]** The navbar and footer belong to the root layout (`src/app/layout.tsx`), outside `<main>`.

## 10. Accessibility

Target: **[P]** WCAG 2.2 Level AA. The requirements below are the checks used for acceptance.

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a skip-to-content link as the first focus stop. The skip link and the `main` landmark are done (T15), and so are the `header` and the `nav` labelled "Main" (T16). The mobile menu is a disclosure button operated by Enter, Space and Escape (T17). The `footer` comes with the footer task.
- One `h1` per page, with headings in order.
- Every interactive element is reachable by keyboard and shows the focus ring.
- Navigation does not track the active section (O3, resolved), so `aria-current` is not used for scroll position.
- Text contrast of at least 4.5:1 and interactive boundaries of at least 3:1.
- Touch targets of at least 44px.
- Meaningful images have alt text. Decorative images have an empty `alt`.
- Form fields have visible labels, programmatic error messages and an announced success message.
- The page works at 320px width and at 200% zoom.
- Motion respects `prefers-reduced-motion`.
- `lang="en"` on the `html` element (already set).

## 11. Content rules that constrain the design

- **[A]** No invented content. Anything missing is a clearly labeled placeholder.
- **[A]** Skills are shown as names grouped in categories, with no proficiency levels, ratings or bars.
- **[A]** The three spoken languages go inside the About section.
- **[A]** Projects show: description, technologies, key features, GitHub repository link, live demo link and project image.
- **[A]** Experience entries show: title, organization, employment type, dates, location and work mode.
- **[A]** The professional role is written exactly as "Full-Stack AI Developer" (hyphenated) wherever it appears, including the site title and the Hero (O9, resolved). The site title in `src/app/layout.tsx` is still unhyphenated and will be corrected in a separate code commit.
- **[A]** The Education section includes a certifications and training group (O6, resolved). A completed program with a certificate (Evangadi Tech) is listed as a certification. Training without a certificate (ALX) is listed as training and is never described as a certification.
- **[P]** Any other item is labeled a certification only if the owner confirms that a certificate exists. Otherwise it is labeled training.
- **[A]** Placeholders are stored as `null` with a `TODO(content)` comment (the `Pending<T>` type in `src/types/common.ts`). A property that does not apply to an entry is left out instead. The final QA task searches for pending values before release.

## 12. Data model (summary)

**[A]** The types are implemented in `src/types` in task T07 (`665456d`): one file per area, plus `common.ts` and an `index.ts` so they can be imported from `@/types`. **[A]** The static data modules in `src/data` are implemented in task T08 (`cfd2d73`) and task T09 (`4595aff`).

- `profile`: name, role, location, summary, about text, languages, links and email.
- `navigation`: label and section id.
- `skills`: categories, each with a list of skill names.
- `projects`: slug, title, description, technologies, features, repository URL, live URL, image and alt text.
- `experience`: title, organization, employment type, start, end, location, work mode and highlights.
- `education`: institution, qualification, dates or expected graduation, coursework and notes.
- `certifications`: title, issuer, kind (certificate or training), dates and an optional verification URL.

How the types express the rules above:

- Fields whose content is still unresolved are `Pending<T>`, which means `T` or `null`. Fields that may not apply (for example a project with no live demo) are optional and left out.
- A project `image` is one object holding `src` and `alt`, so alt text is required whenever an image is present.
- Dates use `DateRange` (`"2026"` or `"2026-10"`, with an end of `"present"` for ongoing). Experience, education and certifications use a `period`.
- Skills have no level field. `EmploymentType` is currently only `"Internship"`, and `WorkMode` is `"Hybrid"`, `"On-site"` or `"Remote"`.

Current state of the data modules (`src/data`):

- `navigation.ts` is complete: About, Skills, Projects, Experience, Education and Contact, in that order. The Hero has no link, because the brand links to the top.
- `profile.ts` holds only the name, the role (with the exact wording from O9) and the location. The summary, about text, languages, links and email are pending (`null` or empty).
- `skills.ts`, `projects.ts`, `experience.ts`, `education.ts` and `certifications.ts` export empty typed arrays.
- Every empty collection and every pending profile field carries a `TODO(content)` comment. The real content is added in later content tasks, after the owner approves it.

## 13. File structure

```
docs/                       this specification
src/app/                    layout.tsx, page.tsx, globals.css, favicon.ico
src/components/layout/      Container, Section, Navbar, MobileMenu, Footer, SkipLink
src/components/sections/    one file per page section
src/components/ui/          Button, Tag, Card, form fields
src/data/                   static content modules
src/types/                  shared TypeScript types
src/lib/                    small helpers
public/                     images, icons, documents
```

## 14. Implementation status (2026-12-18)

| Area | Status |
|---|---|
| Color tokens and base styles | Committed (`9b486a9`). The unused `card` token was removed in T04 (`1fb6fe5`). |
| Site metadata, smooth-scroll attribute, body font | Committed (`b47a8cf`) |
| Type scale (`text-h1`, `text-h2`, `text-h3`, `text-label`, body size) | Done in T05 (`a2b4443`). Used so far by Section (`text-h2`, `text-label`) and Tag (`text-label`). No component uses `text-h1` or `text-h3` yet. |
| Layout, spacing and radius foundations | Done in T06 (`68c5c41`). Used so far by Container (`page-container`), Section (`section-spacing`), Button and SkipLink (`rounded-button`), Card (`card-padding`, `rounded-card`), Tag (`rounded-tag`) and the form fields (`rounded-field`). No component uses `grid-12` yet. The alternating section backgrounds are applied by the Section component through its `tone` prop (T11, `d99eb70`). |
| Types (`src/types`) | Done in T07 (`665456d`) |
| Data modules (`src/data`) | Structure done in T08 (`cfd2d73`: navigation and empty collections) and T09 (`4595aff`: profile identity). The content itself is still pending. |
| Layout primitives (`src/components/layout`) | Container done in T10 (`7583645`). Section done in T11 (`d99eb70`). SkipLink done in T15 (`38ff47d`). Navbar done in T16 (`3251064`) and MobileMenu in T17 (`7550b52`), see section 8. Container and Section are rendered by the page shell, still without any content. |
| UI components (`src/components/ui`) | Button done in T12 (`408f79a`). Tag and Card done in T13 (`e536eff`). TextField and TextArea done in T14 (`a092e67`). No section uses them yet, so they cannot be checked visually until the sections are built. |
| Navbar checks (T16) | Checked in headless Chrome at 320, 767, 768, 1024 and 1440px, 89 checks: sticky 64px bar, the links switch at exactly 768px, real clicks on all six links, the brand click and a repeated click on the same link all land correctly (section 80px from the top, below the bar), Tab order is skip link, brand, then the six links with a 2px focus ring inside the bar, and the console has no warnings. |
| Mobile menu checks (T17) | Checked in headless Chrome at 320, 375, 767, 768 and 1024px and in a 320x300px viewport, 47 checks: the button shows below 768px and the inline links from 768px, `aria-expanded` and `aria-controls` are correct and the closed panel is not exposed, mouse and keyboard-only opening, Tab through the six links with a 2px focus ring, Escape from a link, from the button and from the page body returns focus to the button, selecting a section by mouse or keyboard closes the menu and lands it 80px below the bar, the brand closes the menu, the panel scrolls on a short screen with the last link's focus ring fully visible, reduced motion, the not-found page, and a clean console. |
| Other components (footer), sections | Not started |
| `src/app/page.tsx` | Page shell done in T15 (`38ff47d`), see section 9. The starter page and all of its `dark:` classes are gone. The page has no heading yet, so its single `h1` arrives with the Hero. Checked in headless Chrome at 320, 768, 1024 and 1440px: the skip link is the first Tab stop, nothing overflows horizontally and the console has no warnings. The starter SVGs in `public/` are no longer used. Removing them is a later task and needs the owner's approval. |

## 15. Out of scope

Dark mode, gradients, 3D effects, particles, skill bars, testimonials, a database, a blog and vague headline counters.

## 16. Open decisions

| ID | Decision | Blocks |
|---|---|---|
| O1 | Hosting provider and contact form delivery (mailto, third-party endpoint, or a Server Action with an email provider). No external service, API key or Server Action is to be implemented until approved. | Contact form, site URL metadata, image handling, `next.config.ts` flags |
| O2 | Source of the favicon and any social-sharing image. | Favicon, Open Graph metadata |
| O7 | How the copyright year is produced under `cacheComponents` (`"use cache"` function, client component or static value). | Footer |
| O10 | Display order and any featured project among the five projects. | Projects section |
| O11 | Whether the Hero shows a profile photo (needs an image and alt text from the owner). | Hero layout |
| O12 | Spacing between items in non-grid lists such as Experience and Education. This is the part of the original O8 that is still undecided. Items in a grid use the 24px grid gap (O5). To be proposed in the Experience task. | Experience and Education sections |
| O13 | Style of a disabled button or form field. It is not specified, so a disabled button or field currently looks the same as an enabled one. To be proposed when the contact form needs it. | Contact form (T27) |

### Resolved decisions

Decision IDs are not renumbered, so earlier references stay valid.

| ID | Decision (approved 2026-12-17) | Effect |
|---|---|---|
| O3 | Active-section navigation highlighting is outside the current scope. | The optional task T18 is dropped. The navbar has no scroll tracking (sections 8 and 10). |
| O4 | Tablet uses the mobile typography sizes until the 1024px desktop breakpoint. | The type size changes once, at 1024px (section 4). Implemented in T05. |
| O5 | Side padding sits outside the 1152px content width. The grid gap is 24px. The tag radius is 6px. | The container is up to 1216px wide at desktop (1152px content plus 2 x 32px padding). Implemented in T06 (section 6). |
| O6 | The Evangadi Tech certificate is listed under Education as a certification. ALX is listed as training, not as a certification. | The Education section has a certifications and training group (sections 9 and 11). |
| O8 | Inside a section, the gap between the label and the heading is 8px, the gap between the heading and the content is 32px, and the label color is `muted` (#475569). | Applied by the Section component (section 7). Implemented in T11. Spacing between non-grid list items was split out as O12. |
| O9 | The professional role is written exactly as "Full-Stack AI Developer". | Applies to the site title and the Hero (section 11). Not yet applied to `layout.tsx`. |
