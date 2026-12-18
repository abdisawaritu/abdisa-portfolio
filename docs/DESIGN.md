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
- **[P]** No decorative animation. Short color transitions only (150ms or less). One exception, approved by the owner on 2026-12-18 (O14): the fade between the rotating phrases of the Hero introduction, which must follow the rules in section 9.

## 2. Technology and constraints

| Item | Decision | Status |
|---|---|---|
| Framework | Next.js 16 App Router (16.5.3 installed) | [A] |
| UI library | React 19 (19.3.1 installed) | [A] |
| Language | TypeScript (strict mode) | [A] |
| Styling | Tailwind CSS 4 (4.3.3 installed), loaded through `@tailwindcss/turbopack` in `next.config.ts` | [A] |
| Data | Static TypeScript modules in `src/data`; no database | [A] |
| Fonts | Geist Sans and Geist Mono via `next/font/google` | [A] |
| Hosting | Vercel (chosen by the owner, 2026-12-18, O1) | [A] |
| Contact form delivery | A Formspree form endpoint called from the browser. Its address is read from `NEXT_PUBLIC_FORMSPREE_ENDPOINT` and kept out of Git (section 9, Contact). No Server Action, no API key | [A] |
| Next.js config | `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts` | existing config |

Framework constraints (verified in the bundled docs at `node_modules/next/dist/docs/`):

- Next.js 16 differs from older versions. Read the relevant bundled guide before writing framework code (see `AGENTS.md`).
- With `cacheComponents` on, `new Date()` in a Server Component causes a prerender error unless it is inside a `"use cache"` function or behind a Suspense boundary. This affects the footer copyright year, which is read in a `"use cache"` function (O7, resolved in T25).
- `cacheComponents`, `partialPrefetching` and Server Actions are not supported with `output: 'export'`. A static-hosting choice would require changing `next.config.ts`. Hosting is Vercel (O1, resolved), so this does not apply.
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

**[A]** Spacing inside sections: the gap between the label and the heading is 8px, and the gap between the heading and the content is 32px (O8, resolved). Items in a `grid-12` grid use the 24px grid gap. Spacing between items in non-grid lists such as Experience and Education is a 1px `line` rule with 32px above and 32px below it, and no rule above the first item (O12, resolved).

## 7. Components

Reusable components live in `src/components/ui` and `src/components/layout`.

| Component | Specification | Status |
|---|---|---|
| Button, primary | `accent` background, white text, hover `accent-hover`, pressed `accent-pressed`, 8px radius, 44px minimum height, with a transparent 1px border so both variants have the same size | [A] |
| Button, secondary | `foreground` text with a 1px `field` border (4.76:1 on white, 4.55:1 on `surface`). On hover the text and border turn `accent`, and when pressed `accent-pressed`. No fill. | [A] |
| Button, both variants | Geist Sans at the body size, weight 500, 24px side padding, 8px vertical padding (so wrapped text keeps its spacing) and a 150ms color transition (none for visitors who prefer reduced motion). It renders a link (`<a>`) when given an `href`, and otherwise a `<button>` that defaults to `type="button"`. Implemented in `src/components/ui/Button.tsx` (T12, `408f79a`). | [A] |
| Tag | `accent-soft` background, `accent` text, Geist Mono 14px (the `text-label` style), 6px radius, 8px side and 4px top and bottom padding. It is an `inline-block` `<span>`, so tags sit side by side. Implemented in `src/components/ui/Tag.tsx` (T13, `e536eff`). | [A] |
| Card | `background` fill, 1px `line` border, 8px radius, 24px padding, no shadow. It is a plain `<div>` with no heading or link of its own, and the content decides the semantics. Implemented in `src/components/ui/Card.tsx` (T13, `e536eff`). | [A] |
| Link | `accent` color, underlined on hover and focus. First used by the email address in the Contact section (T26), as a 44px touch target. | [P] |
| Form field | Visible label above the field, 1px `field` border, 8px radius, `error` text linked by `aria-describedby`, `success` text announced to assistive technology, placeholders never replace labels | [A] colors and radius, [P] behavior |
| Form field, label and control | The label is Geist Sans at the body size, weight 500, `foreground`, with an 8px gap above the field. A required field also shows "(required)" in `muted` after the label. That text is hidden from screen readers because the native `required` attribute already announces it. The control has a `background` fill, a 16px side and 8px vertical padding, a 44px minimum height and a `field` border, with `foreground` typed text and a `field` placeholder (4.76:1 on white). | [A] |
| Form field, error and behavior | While a field has an error its border turns `error`, the message appears below it in `error` text at the body size with an 8px gap, and the control gets `aria-invalid` and an `aria-describedby` that points at the message (a caller's own `aria-describedby` is kept). `label` is a required prop, and `TextField` accepts only the types `text`, `email`, `tel` and `url`. `TextArea` shows 5 rows by default and can be resized vertically. An extra `className` goes on the wrapper around the label, control and error. The components hold no state and no submission logic, so they are Server Components that work inside a client form. The announced `success` text belongs to the form, not to a single field (the contact form announces it, T27). Implemented in `src/components/ui/TextField.tsx`, `TextArea.tsx` and the shared `FieldParts.tsx` (T14, `a092e67`). | [P] |
| Disabled and busy style (O13) | A control is inactive when it has the `disabled` attribute or `aria-disabled="true"` (the `inactive` variant in `globals.css`). A primary Button becomes white text on `field` (4.76:1) with a "not allowed" cursor, and its hover and pressed colors no longer apply. A secondary Button gets `field` text and a `line` border. A read-only or disabled field is filled with `surface` instead of `background` (its `field` border is 4.55:1 on `surface`), and a disabled field also gets `muted` text and the cursor. A busy button uses `aria-disabled`, not `disabled`, so keyboard focus stays on it. Implemented in `Button.tsx`, `FieldParts.tsx` and `globals.css` (T27, `b0f4442`). Proposed by T27 and waiting for the owner's confirmation (O13). | [P] |
| Page container | Centered, 1152px content width, with 16px, 24px and 32px side padding outside it. Implemented in `src/components/layout/Container.tsx` (T10, `7583645`). | [A] |
| Section wrapper | `id`, `aria-labelledby` pointing at the H2, a Geist Mono 14px label in `muted` above an H2, section spacing and a required `tone` (white `background` or light `surface`). Label-to-heading gap 8px, heading-to-content gap 32px. Implemented in `src/components/layout/Section.tsx` (T11, `d99eb70`). A section without a heading (the Hero) can pass its own `aria-labelledby`. The H2 has `wrap-anywhere`, so a long word breaks at a very large text size instead of running past the page edge (found in T23 with "experience" at 200% text size at 320px). | [A] |
| Skip link | The first focus stop on every page, with the text "Skip to main content" that jumps to `<main id="main">`. It sits just above the top edge of the viewport, out of sight but reachable by keyboard and screen reader. On focus it moves 16px into view at the top left and looks like the primary Button: white text on `accent`, 8px radius, weight 500, 44px minimum height, plus the global focus ring. `z-50` keeps it above the sticky navbar. There is no animation. Implemented in `src/components/layout/SkipLink.tsx` and rendered first in the body by `src/app/layout.tsx` (T15, `38ff47d`). | [A] |
| Navbar | The sticky site header with the brand and the section links. The details are in section 8. Implemented in `src/components/layout/Navbar.tsx` (T16, `3251064`) and rendered by `src/app/layout.tsx` right after the skip link. | [A] |
| Mobile menu | The navigation for screens below 768px, in `src/components/layout/MobileMenu.tsx` (T17, `7550b52`), rendered by the Navbar. It is a disclosure button and a panel with the same six links. The behavior and look are in section 8. It was the first client component (`RotatingText` is the second). The links reach it as plain `{ label, href }` data from the server-rendered Navbar, and no third-party library is used. | [A] button look, [P] behavior and panel |
| Rotating text | Phrases that take turns on one line with a 500ms opacity fade, a pause and play button, and a stacked static display for visitors who prefer reduced motion. It is a client component in `src/components/ui/RotatingText.tsx` (T19, `a18c0f0`) and is used by the Hero. The behavior is in section 9. | [A] behavior, [P] details |
| Social links | A list of icon links to the owner's profiles, in `src/components/ui/SocialLinkList.tsx` with its glyphs in `SocialIcons.tsx` (T19, `a18c0f0`). Each link is a 44px target with a 24px single-color glyph and opens in a new tab. The Hero uses it, the footer uses it with `tone="footer"` (T25: `footer-text` glyphs that turn white on hover, because `accent` is never used on the footer), and the Contact section (T26) uses it in the default tone. The details are in section 9. | [A] icons and links, [P] details |
| Timeline entry | One dated entry: a Geist Mono 14px `muted` period label in columns 1 to 3 and the details in columns 4 to 12 from 768px, stacked (8px apart) below 768px. Each date is a `<time>` element, a screen reader hears "to" between the two dates, and an ongoing end shows "Present". `wrap-anywhere` on the details keeps a long word inside the page. An entry whose dates are pending (`null`) shows no label, and its details keep columns 4 to 12 from 768px. Implemented in `src/components/ui/TimelineEntry.tsx` (T23) with the period text in `src/components/ui/PeriodText.tsx` (T24) and the date formatter in `src/lib/period.ts`, and used by the Experience and Education sections. | [P] |
| Footer | The site footer in `src/components/layout/Footer.tsx` (T25), rendered by the root layout after the page. `footer` fill, `footer-text` text, a labelled `nav`, the social icons and the copyright. The details are in section 9. | [A] colors, [P] layout and behavior |
| Focus ring | 2px solid `accent`, 2px offset on `:focus-visible` (already in `globals.css`). On the footer it uses `footer-focus`. | [A] |
| Icons | Inline SVG only, no icon library | [P] |
| Motion | Smooth scrolling only when `prefers-reduced-motion` allows it (already in `globals.css`). The one exception is the fade between the Hero's rotating phrases (section 9, O14), which also stops for visitors who prefer reduced motion. | [A] |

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
| Hero | `hero` | `background` | Text in columns 1 to 8 and the owner's photo in columns 9 to 12, from 768px. Below 768px it is one full-width column. Details below the table. | [A] section, photo and responsive layout, [P] other details |
| About | `about` | `surface` | Text in columns 1 to 8 from 768px, then the languages as cards. Details below the table. | [A] section, text and languages, [P] layout details |
| Skills | `skills` | `background` | Category cards containing tags, in one, two or three columns. No levels or bars. Details below the table. | [A] section, [P] layout details |
| Projects | `projects` | `surface` | Cards: one column below 1024px and two columns from 1024px. Details below the table. | [A] section, order and content rules, [P] layout details |
| Experience | `experience` | `background` | List with a Geist Mono date label in columns 1 to 3 and details in columns 4 to 12. Built in T23. | [A] section, [P] layout |
| Education | `education` | `surface` | Same pattern as Experience, plus a certifications and training group (see section 11). Built in T24. | [A] section and certifications group, [P] layout |
| Contact | `contact` | `background` | Intro and details in columns 1 to 5 (T26), form in columns 6 to 12 (T27). | [A] section and form delivery (O1), [P] layout and form behavior |
| Footer | none | `footer` | `footer-text` on `footer`, copyright and the same links as the navbar, plus the social links. Built in T25. | [A] section, [P] details |

**[A]** Page shell (T15, `38ff47d`): `src/app/page.tsx` renders `<main id="main">` with seven empty `Section` wrappers in the order Hero, About, Skills, Projects, Experience, Education and Contact. Their ids and backgrounds follow the table above, alternating `background` and `surface` and starting with `background`. The wrappers have no headings and no text of their own, and each one is replaced by its section component as that section is built. **[P]** The navbar and footer belong to the root layout (`src/app/layout.tsx`), outside `<main>`.

### Hero

**[A] Implemented and tested (T19).** The structure is in `3204f36` and the content, rotating introduction, social icons and photo are in `a18c0f0`. `src/components/sections/Hero.tsx` is a Server Component that renders `Section id="hero"` on `background`, labelled by its H1 through `aria-labelledby`. It takes the name, summary and profile links from `src/data/profile.ts` and the phrases, buttons and photo from `src/data/hero.ts`. From top to bottom it shows:

1. The H1, the profile name. It is the page's only H1.
2. The rotating introduction.
3. The summary paragraph (`profile.summary`, written by the owner), at the body size in `foreground`.
4. The primary Button "View Projects" (a link to `#projects`) and the secondary Button "Contact Me" (a link to `#contact`).
5. The social icons.
6. The owner's photo.

The summary, each button and the photo are rendered only when they have content (`null` hides them), so an empty paragraph or an unlabeled button can never appear.

**[A] Layout and spacing (approved 2026-12-18, O14).**

- From 768px the text sits in columns 1 to 8 (`md:grid-12` with `md:col-span-8`) and the photo in columns 9 to 12 (`md:col-span-4`), centered vertically against the text. Below 768px everything is one full-width column and the photo sits under the text, so reading order and Tab order follow the visual order. The grid starts at 768px because its eleven 24px gaps (in `rem`) are wider than the 320px content area once the visitor enlarges the text size to 150%.
- The gaps are 8px from the H1 to the rotating line, 24px from the line to the summary, 32px from the summary to the buttons and 16px between the two buttons (they wrap onto a second row when they do not fit). The owner called these four values "O12". O12 in section 16 is about spacing in non-grid lists such as Experience and Education, so these gaps are recorded as O14, and O12 was decided separately in the Experience task (T23).
- **[P]** The social icons sit 32px below the buttons, and below 768px the photo sits 32px below the icons.

**[A] Rotating introduction (approved 2026-12-18, O17).** It replaces the static role line, in the same place and style: Heading 3 in `muted` (20px, 24px from 1024px, weight 600). It shows these three phrases in order, over and over: "I am a Software Engineer", "I am a Computer Engineer" and "I am a Full-Stack AI Developer" (the role keeps the O9 wording). Each phrase stays about 3.5 seconds and changes with a 500ms fade of opacity and no movement. The text area keeps a fixed size, so nothing shifts. A pause and play button controls it. For visitors who prefer reduced motion all three phrases are shown stacked on separate lines without animation, and the button is hidden. It is the one exception to the no-decorative-animation principle (section 1).

**[P] How the rotating introduction is built (implemented and tested).**

- It is the client component `src/components/ui/RotatingText.tsx`, driven by a `setInterval` of 3500ms. All phrases sit in one grid cell, so the line is as tall as the longest phrase (two lines at 320px). The active phrase has full opacity and the others none.
- The animated display is hidden from assistive technology. A visually hidden list holds all three phrases, so they are read once and a change is never announced (there is no live region).
- The pause button is an icon button with a 44px target, labelled "Pause rotating text" and, while paused, "Play rotating text". It uses `muted` with `accent` on hover and has no `aria-pressed`, because its label changes instead. A `-my-2.5` stops its 44px height from making the line taller, so the 8px and 24px gaps stay exact. The button is required by WCAG 2.2.2 (Level A), which covers text that changes by itself for more than 5 seconds beside other content.
- Reduced motion is applied in CSS (`motion-reduce:` classes: the phrases un-stack, have full opacity and no transition, and the button is `display: none`), so there is no flash of the rotating layout before the page is interactive. The timer also stops, and it follows a change of the preference while the page is open.

**[A] Social icons (approved 2026-12-18, O15).** GitHub, LinkedIn, Telegram and X, in that order, linking to the profiles the owner confirmed. The URLs are stored in `profile.links` and are not copied here. External profiles open in a new tab safely, each icon has an accessible label, a visible keyboard focus state and a hover state, and the icons are single-color glyphs in the design system's colors.

**[P] How the social icons are built (implemented and tested).**

- `src/components/ui/SocialLinkList.tsx` renders a list labelled "Social media". A network is shown only when its URL is provided, and nothing is rendered when none is. The glyphs are in `src/components/ui/SocialIcons.tsx`: inline SVG copied from Bootstrap Icons (MIT license, with its notice kept in the file), so no package was added (section 7, Icons).
- Each link is a 44px square target around a 24px glyph, with 8px between links. A `-ml-2.5` lines the first glyph up with the text's left edge. The glyphs are `foreground` and turn `accent` on hover (150ms, none for visitors who prefer reduced motion), plus the global focus ring.
- Each link has `target="_blank"` and `rel="noopener noreferrer"`. Its accessible name says it opens in a new tab: "GitHub (opens in a new tab)", "LinkedIn (opens in a new tab)", "Telegram (opens in a new tab)" and "X, formerly Twitter (opens in a new tab)". The glyph is hidden from assistive technology and the link has no visible text.
- The owner gave the LinkedIn URL without `https://`, and the Telegram and X profiles as handles. They are stored as full `https://` URLs. The GitHub and Telegram pages were loaded and exist. LinkedIn and X cannot be checked automatically (LinkedIn refuses automated requests and X answers every handle), so the owner should open those two once.

**[A] Photo (approved 2026-12-18, O11 and O16).** The owner's professional photo is shown in columns 9 to 12 with the alt text "Portrait of Abdisa Waritu" (approved). It is not cropped, distorted or otherwise altered. No placeholder or generated photo is used.

**[P] How the photo is built (implemented and tested).**

- The file is `public/images/profile/abdisa-waritu.png`, a 1199 x 1312px PNG of 2.0 MB. The owner named a `.jpg` path but supplied a PNG, which is used as supplied and was not converted. The file is committed unchanged, and it is also served unchanged at its own URL.
- It is shown with `next/image` using the file's real size from `src/data/hero.ts`, so the aspect ratio is kept and nothing shifts while it loads. `ImageAsset` now has required `width` and `height` for this. It has the `rounded-card` radius, no border and no drop effects, and below 768px it is at most 20rem wide and left-aligned.
- It is above the fold, so it loads eagerly with `fetchPriority="high"` (`priority` is deprecated in Next.js 16). Next.js serves it as WebP (about 9 KB at 384px, quality 75).
- `sizes` is the fixed value `368px`, the widest the photo ever is. A viewport-based `sizes` made the browser pick a different image size than the preload link around 800px, which downloaded two sizes and logged a console warning. The fixed value costs a few KB of extra download on tablets.
- The image optimizer needs a Node server, such as `next start` or Vercel. A static export (`output: 'export'`, see O1) would need the images set to `unoptimized`.

### About

**[A] Implemented and tested (T20, `93a07f9`).** `src/components/sections/About.tsx` is a Server Component that renders `Section id="about"` on `surface`, labelled by its own H2. It takes `about` and `languages` from `src/data/profile.ts`. The text and the three languages were written and approved by the owner on 2026-12-18 (O18). They are stored only in `profile.ts` and are not copied here. From top to bottom it shows:

1. The label "About" and the H2 "About me".
2. The owner's text, one paragraph per string in `profile.about` (three paragraphs).
3. The H3 "Languages" and the three languages, each in a card.

**[P] How the About section is built (implemented and tested).**

- From 768px a `md:grid-12` wrapper holds one `md:col-span-8` child, so the text and the cards sit in columns 1 to 8 (the same pattern as the Hero). Below 768px it is one full-width column. The four columns on the right stay empty on purpose, and nothing is added there. The text is about 85 characters per line at 1280px and 60 at 768px.
- The label "About" and the H2 "About me" are proposed wording, because the Section component needs both. The three spacing values are also proposed: 24px between paragraphs (`space-y-6`), 48px from the last paragraph to the H3 and 16px from the H3 to the cards. The cards are in a grid, so they use the approved 24px grid gap, which keeps this section independent of O12.
- The languages are a description list (`<dl>`). Each one is a `Card` (white fill, 1px `line` border, 8px radius, 24px padding, flat) with the language as the term (weight 500, `foreground`) and the level as the definition (`muted`, 4px below the name). The cards are stacked in one column below 1024px and sit in three equal columns from 1024px. Three columns from 768px were tried first and were too narrow: the text column is only about 470px wide at 768px, so each card was about 140px and the word "Professional" overflowed its card (found in browser testing). `grid-cols-1` (a track that may shrink) and `break-words` keep a long word inside its card at a large text size.
- The paragraphs and the languages group are each rendered only when `profile.about` or `profile.languages` has content, and no placeholder text is shown.
- The section is a named region ("About me"), and the heading order is H1, H2, H3. It has no interactive element, so it adds no Tab stop, and nothing in it is animated.

### Skills

**[A] Implemented and tested (T21, `55382fe`).** `src/components/sections/Skills.tsx` is a Server Component that renders `Section id="skills"` on `background`, labelled by its own H2, and takes the groups from `src/data/skills.ts`. It shows the label "Skills", the H2 "Technical skills" and one card per category. Each card has the category as an H3 and its skills as tags. Skills are names only, with no levels, ratings, percentages, bars or icons (section 11).

**[A] Skill content (T21, updated in T30).** The four groups, in this order, are Frontend, Backend, Databases, and Testing, Integrations & Tools. The categories and skill names are the ones in the Skills section of the owner's résumé, in its own wording, plus six skills the owner asked to include, which are not in that list: TypeScript and Next.js (in Frontend), NestJS, Prisma and LLM integration (in Backend), and WordPress (in Testing, Integrations & Tools). T21 had five groups, with LLM integration alone in an "AI Integration" group; T30 moved it into Backend, as the owner decided on 2026-12-18. The skill names live only in `src/data/skills.ts` and are not copied here. Nothing else was added. The open points are in O20.

**[P] How the Skills section is built (implemented and tested).**

- The cards are a grid with the approved 24px gap: one column below 768px, two columns from 768px and three from 1024px. That is the same geometry as spans of 6 and 4 of the 12-column grid. The cards are left-aligned, so a last row with fewer cards leaves the right side empty, and cards in a row have the same height. A plain grid is used because its tracks can shrink, so the section never widens the page.
- A card is a `Card` (white fill, 1px `line` border, 8px radius, 24px padding, flat) holding the category as an H3 (`text-h3`) and, 16px below it, a wrapping row of `Tag`s with 8px between them. On the white section the card is set off by its border. The H2 comes from the Section, so the heading order is H1, H2, H3.
- Each tag list is a `<ul>` named by its H3 (`aria-labelledby`), so a screen reader announces "Frontend, list, 8 items". The cards themselves are the items of an outer list. Tags are not links or buttons, so the section adds no Tab stop. Nothing in it is animated.
- The label "Skills", the H2 "Technical skills" and the spacing (16px under the H3, 8px between tags) are proposed.
- `wrap-anywhere` on the card lets a tag break inside a very long word at a very large text size. At the default size no tag is broken (checked at every tested width).
- Nothing is shown below the heading while `skills` is empty.

### Projects

**[A] Implemented and tested (T22, `6fc744a`).** `src/components/sections/Projects.tsx` is a Server Component that renders `Section id="projects"` on `surface`, labelled by its own H2, and takes the projects from `src/data/projects.ts`. It shows the label "Projects", the H2 "My projects" and one `ProjectCard` per project. `src/components/ui/ProjectCard.tsx` is the reusable card.

**[A] Order and content (T22).** The order is Forum, A-EMS, DEMS, Netflix clone, ChatGPT clone (O10, resolved), and all cards are the same size, with no featured style. The Forum, A-EMS and DEMS projects use only the owner's own wording from the Projects section of the résumé, shortened where a verb was dropped and split into a description, technologies and key features (O21). The only links are the two the owner gave for the Forum project. The Netflix and ChatGPT clones have no content yet, and a project without a description shows the labeled placeholder "Details coming soon." (O21). Nothing was invented. Links and images that were not provided are stored as `null` with a `TODO(content)` comment and are not shown. The wording and URLs live only in `src/data/projects.ts` and are not copied here. The open points are in O22.

**[P] How the Projects section is built (implemented and tested).**

- The cards are a list in a grid with the approved 24px gap: one column below 1024px and two columns from 1024px (the tablet follows the mobile layout, as it does for the type sizes in O4). On desktop each card is 6 of the 12 columns, and a last card alone in its row stays on the left. A plain grid is used because its tracks can shrink, so the section never widens the page.
- A card is a `Card` (white fill, 1px `line` border, 8px radius, 24px padding, flat) in a flex column that fills its list item, so cards in a row have the same height. From top to bottom it shows the image, the title as an H3, the description, the technologies as `Tag`s, the key features as a bulleted list and the links. Every part except the title appears only when it has content. The order follows the project rules in section 11, apart from the title.
- Spacing (proposed): 24px under the image, 16px between the other parts, 8px between tags, 4px between feature items, and at least 24px above the links. The label "Projects", the H2 "My projects" and the placeholder wording are proposed.
- The links are the Button component: "Live demo" (primary) first, then "GitHub" (secondary), in a row that is pushed to the bottom of the card, so the buttons of cards in a row line up. They are external, so they open in a new tab with `rel="noopener noreferrer"`. The visible text is short, and the accessible name adds the project and says it opens in a new tab ("Live demo of ..., opens in a new tab"), and it starts with the visible text.
- The image is `next/image` with the file's real width and height, so it keeps its aspect ratio (it is never cropped) and the page does not shift while it loads. It has the 8px radius, loads lazily because the cards are below the fold, and its `sizes` follow the card's content width (the content width minus 50px, half of it from 1024px, up to 514px). Cards with images of different proportions will have different heights, so screenshots with one proportion, such as 16:9, will line up best.
- Both lists are named for assistive technology ("Technologies" and "Key features"), the cards are the items of an outer list, and `wrap-anywhere` keeps a long word inside a card at a very large text size, as in Skills. The only focusable elements are the links.
- Nothing is shown below the heading while there are no projects.

### Experience

**[A] Implemented and tested (T23).** `src/components/sections/Experience.tsx` is a Server Component that renders `Section id="experience"` on `background`, labelled by its own H2, and takes the entries from `src/data/experience.ts`. It shows the label "Experience", the H2 "Work experience" and one `TimelineEntry` (section 7) per role, newest first. The label and the H2 are proposed wording, because the Section component needs both.

**[A] Content (T23).** The owner confirmed two internships, shown in this order. "Full Stack Engineer" at Weder Strategies (Internship, from Oct 2026 and still going on, Bole, Addis Ababa, Ethiopia, Hybrid) and "Software Development Intern" at ALTA Computec PLC (Internship, Oct 2026 to Nov 2026, On-site). The titles and organization names follow the owner's message, not the résumé (O23). The highlights use the owner's own wording from the Experience section of the résumé and nothing was added. The names of the two client websites and the ALTA bullet about working remotely are left out (O23). The ALTA location is not known, so it is stored as `null` with a `TODO(content)` comment and is not shown. The wording lives only in `src/data/experience.ts` and is not copied here.

**[A] Spacing between entries (T23, O12 resolved).** A 1px `line` rule separates the entries, with 32px above it and 32px below it, and there is no rule above the first entry. Education reuses the same spacing.

**[P] How the Experience section is built (implemented and tested).**

- The entries are an ordered list (`<ol>`). From 768px each entry is a `md:grid-12` row with the period in columns 1 to 3 and the details in columns 4 to 12, aligned on the baseline of the first line, so the period lines up with the title. Below 768px the period sits 8px above the details. The grid starts at 768px for the same reason as in the Hero.
- The period is Geist Mono 14px in `muted`. Each date is a `<time>` element with a `dateTime` value, a visual en dash is hidden from screen readers and replaced by a screen-reader-only "to", and an ongoing role ends with "Present". The month names are fixed in `src/lib/period.ts`, so the text does not depend on a locale.
- The details, from top to bottom, are the title as an H3 (under the section's H2), the organization (weight 500, 8px below), one `muted` line with the employment type, the location and the work mode separated by a hidden middle dot (4px below), and the highlights as a bulleted list (16px below, 8px between items). A part with no content is left out, and if the title is pending the organization becomes the H3.
- `wrap-anywhere` on the details keeps a long word inside the page at a very large text size. The same fix was added to the Section H2 (section 7), because "experience" at 200% text size was wider than the 320px screen.
- Nothing is shown below the heading while there are no entries.

### Education

**[A] Implemented and tested (T24).** `src/components/sections/Education.tsx` is a Server Component that renders `Section id="education"` on `surface`, labelled by its own H2, and takes the entries from `src/data/education.ts` and the credentials from `src/data/certifications.ts`. It shows the label "Education", the H2 "Education and certifications", the education entries and the group "Certifications and training". The label and the H2 are proposed wording, because the Section component needs both.

**[A] Content (T24).** Only details the owner confirmed are shown (O24). There are three education entries, newest first: the Bachelor of Science in Electrical and Computer Engineering (Computer Engineering Stream) at Addis Ababa University, with the owner's dates (the end is the expected graduation, so it is marked "In progress") and the nine relevant courses; the Bachelor of Science in Computer Science at CPU Business and Technology College, 2024 to 2028 and in progress (T33: it first had only the owner's own wording, and the degree type, the dates and the status were added from the owner's previous website on the owner's instruction, although the résumé disagrees with it about the degree and the college's name); and the high school, with its name, city and years, which come from the previous website and which the owner approved. The group has the Evangadi Tech certificate (a certificate, as the owner holds it, O6) and the ALX AI Career Essentials course, which is shown as training and never described as a certification. No dates or verification links are shown for the credentials. Nothing was invented, and every pending detail is stored as `null` with a `TODO(content)` comment. The wording lives only in `src/data/education.ts` and `src/data/certifications.ts` and is not copied here.

**[A] Spacing between entries (O12).** The same as Experience: a 1px `line` rule with 32px above and 32px below it, and no rule above the first entry.

**[P] How the Education section is built (implemented and tested).**

- The entries are an ordered list of `TimelineEntry` rows (section 7): the period in columns 1 to 3 and the details in columns 4 to 12 from 768px, stacked below 768px. An entry with pending dates shows no period label and no gap, and from 768px its details keep columns 4 to 12, so the left column is empty. The period of an entry in progress is shown as "2023 – 2027", and the meta line says "In progress" and "Expected graduation 2027".
- The details, from top to bottom, are the qualification as an H3 (under the section's H2), the institution (weight 500, 8px below), one `muted` line (the status, the expected graduation, the city, separated by a hidden middle dot, 4px below) and, when there are courses, the label "Relevant coursework" (weight 500, 16px below) with the courses as `Tag`s in a list named "Relevant coursework" (8px between tags, wrapping). A part with no content is left out.
- The group "Certifications and training" is an H3 48px under the last entry (the same pattern as the Languages in About), with a grid of flat `Card`s and the approved 24px gap: one column below 768px and two from 768px, equal heights in a row. A card shows the title (weight 500), then one `muted` line with the issuer and the kind ("Certificate" or "Training"), then the period only when there is one (mono 14px, `muted`; checked with a temporary test date that was removed). The cards are not headings and not links.
- The optional verification link of a certificate is not rendered yet, because no certificate has one. It is added when the owner provides a link.
- `wrap-anywhere` on the details and on the cards keeps a long word inside the page at a very large text size.
- Nothing is shown below the heading while there is no content.

### Contact

**[A] Implemented and tested (T26).** `src/components/sections/Contact.tsx` is a Server Component that renders `Section id="contact"` on `background`, labelled by its own H2, and takes the email, the location, the profile links and the résumé address from `src/data/profile.ts`. It shows the label "Contact", the H2 "Get in touch" and the contact details. The label and the H2 are proposed wording, because the Section component needs both. The contact form (T27, below) is in columns 6 to 12.

**[A] Content (T26).** Only confirmed information is shown (O25). The intro is one neutral sentence that points to the details and claims nothing about the owner (for example, nothing about availability for work): "You can reach me by email or through any of my profiles below." The email is the address of the owner's Git commits, which the owner approved for public display (2026-12-18). The location is the one already on the site. The profiles are the four the owner confirmed (O15). The address lives only in `src/data/profile.ts` and is not copied here. The résumé button was added in T28 (see below and O25), and no phone number or other detail was added.

**[P] How the Contact section is built (implemented and tested).**

- From 768px the details sit in columns 1 to 5 (`md:grid-12` with a `md:col-span-5` child, the same pattern as About), one full-width column below. `wrap-anywhere` lets the email break at a very large text size.
- A description list holds the entries in this order: Email, Location, Profiles. A term is weight 500 and its value is 4px below. The gaps are 32px from the intro to the list and 24px between entries. An entry is shown only when it has content, and the intro changes with what is available.
- The email is a `mailto:` link in the Link style (section 7): `accent` (6.7:1 on white), underlined on hover and focus, opening in the same tab. Its box is 44px tall for the touch target, pulled in by 8px above and below (`-my-2`) so the text sits 4px under its term like the location.
- The location is `muted`. The profiles reuse `SocialLinkList` in its default tone: 44px targets, 24px glyphs, `accent` on hover, opening in a new tab.
- The résumé (T28) is a secondary Button (section 7) under the list, 32px below it, shown only when `profile.resumeUrl` has an address. It reads "View résumé" and opens the PDF in a new tab (`rel="noopener noreferrer"`). Its accessible name is "View résumé, PDF (opens in a new tab)", which starts with the visible text. It is not added to the Hero, whose two buttons are fixed (O14).
- The details add six tab stops (the email, the four icons, then the résumé button), between the Education section and the footer. The form (T27) adds four more after them: Name, Email, Message and Send message.
- Because this section is short, the page ends soon after it. The navbar, mobile menu, Hero and footer "Contact" links still land it 80px below the bar in the tested viewports.

**[P] Contact form (T27, implemented and tested).** `src/components/sections/ContactForm.tsx` is a Client Component (it needs state for the errors and the sending status) that `Contact.tsx` renders in columns 6 to 12 (`md:col-span-7`, next to the details' `md:col-span-5`) from 768px, and 48px below the details under 768px. It reuses `TextField`, `TextArea` and `Button` and adds no dependency. What the visitor types is never stored on this site.

**[A] Delivery and hosting (O1, resolved 2026-12-18).** The browser sends the message with `fetch` (a POST of form data with an `Accept: application/json` header) to a Formspree form endpoint that the owner creates. Hosting is Vercel. There is no Server Action, no API key and no server code for the form. The endpoint address is public by design, because the browser has to call it, so its variable has the `NEXT_PUBLIC_` prefix: `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. It is never written in the code and never committed: it lives in the Git-ignored `.env.local` for local runs (`.gitignore` excludes `.env*`) and in the Vercel project settings for deployed builds. Next.js writes `NEXT_PUBLIC_` values into the JavaScript at build time, so the variable must be set before `next build`, and changing it needs a new build. Formspree's own settings (where notifications go, spam filtering, allowed domains) are managed in the owner's Formspree account.

**[P] Fields and validation.** Name, Email and Message, all required, each with a visible label and the "(required)" text from the field components, and `autocomplete` of `name` and `email` on the first two. The form has `noValidate`, so the messages below replace the browser's own pop-ups, which differ from browser to browser; `required` and `type="email"` stay for assistive technology and the phone keyboard. Values are trimmed before they are checked and sent. The rules and messages are in `src/lib/contactForm.ts` (no dependency):

- Name: not empty after trimming and at most 100 characters. "Enter your name." and "Use 100 characters or fewer for your name."
- Email: not empty, at most 254 characters, and in the shape something@something.something with no spaces. "Enter your email address." and "Enter a valid email address, such as name@example.com." The check is deliberately simple, because Formspree checks the address again.
- Message: not empty after trimming and at most 5,000 characters. "Enter a message." and "Use 5,000 characters or fewer for your message."

**[P] Behavior.**

- A field with no error is not checked while the visitor types. On "Send message" every field is checked. If any has an error, nothing is sent, each error shows under its field (section 7) and focus moves to the first invalid field. The errors are rendered before the focus moves, so a screen reader reads the field together with its error. A field that shows an error is checked again as it is edited, and its error goes away once the value is valid.
- Sending: the button reads "Sending…" and is `aria-disabled` (not `disabled`, so keyboard focus stays on it) with the disabled style (section 7, O13), the fields are read-only, the form has `aria-busy`, and "Sending your message…" shows in `muted` under the button. A second click or Enter is ignored. A request with no answer after 15 seconds counts as a failure.
- Success: "Thank you. Your message was sent." in `success` text (5.02:1 on white), announced through `role="status"`. The fields are emptied. The message goes away when the visitor starts typing again.
- Failure (an error answer, no network, a timeout, or no endpoint configured): "Your message could not be sent. Please try again, or email me at" followed by the email as a `mailto:` link, in `error` text (6.47:1 on white), announced through `role="alert"`. The visitor's text stays in the fields, and the message goes away when a field is edited. Without a public email it ends "Please try again later." No message claims anything about when the owner will reply.
- Spam trap: a text field named `_gotcha` (Formspree's own name for it) that is never displayed, so it is also out of the tab order and hidden from screen readers. If it has a value the form shows the success message and sends nothing.
- Before the page's JavaScript has loaded, `method="post"` and `action` (the endpoint, left out when none is configured) make a very quick submit a normal POST instead of a GET that would put the message in the address bar.
- Spacing: 24px between the fields (the gap between the details' entries), 24px from the message to the button, and 16px from the button to a status or failure message. The spam trap sits outside the spaced group, because its hidden box would otherwise still leave a margin under the last field.

**[P] Configuration required (owner action, O26).** (1) Create a form in a Formspree account and copy its endpoint address. (2) For local runs, put it in `.env.local` as `NEXT_PUBLIC_FORMSPREE_ENDPOINT=<the endpoint address>`. (3) Add the same variable in the Vercel project settings for the environments that should send, before the build. (4) Send one real message and check that it arrives. Until then every submit shows the failure message.

### Footer

**[A] Implemented and tested (T25).** `src/components/layout/Footer.tsx` is a Server Component rendered by the root layout (`src/app/layout.tsx`) after the page, so it is outside `<main>` and appears on every route, including the not-found page. It is the page's `contentinfo` landmark. It uses the approved colors: `footer` fill and `footer-text` text (12.02:1), with 48px of padding above and below.

**[A] Content (T25).** Only confirmed information is shown: the same six section links as the navbar, read from `src/data/navigation.ts`; the four social links the owner confirmed (O15), read from `src/data/profile.ts`; and the copyright line "© {year} Abdisa Waritu", which is the year and the site name and nothing more (the owner chose to leave out "All rights reserved"). Nothing was added to the data. A social icon is shown only when its URL exists, as in the Hero.

**[A] The copyright year (O7, resolved).** The year is read in a function with `"use cache"` and `cacheLife("days")`, the fix in the bundled Next.js docs for `cacheComponents` (`node_modules/next/dist/docs/messages/blocking-prerender-current-time.md`). The page stays prerendered, the year is in the first HTML and no client JavaScript is involved. A running server shows the new year within about a day of New Year. The cache lifetime also sets the lifetime of the prerendered page: the build output lists the routes with "Revalidate 1d, Expire 1w". A host that only serves static files (O1) would need a rebuild in January.

**[P] How the Footer is built (implemented and tested).**

- A `<nav aria-label="Footer">` holds the six links, so the page has two navigation landmarks, "Main" and "Footer" (section 8). The links are plain anchors with `/#id` hrefs, like the navbar, so they also work from the not-found page.
- A link is body size, weight 500, `footer-text`, with 12px of side padding and a 44px minimum height. On hover it turns white and is underlined (4px offset), with the 150ms color transition (none for visitors who prefer reduced motion). `accent` is never used on the footer.
- The social icons reuse `SocialLinkList` with `tone="footer"` (section 7): 44px targets, 24px glyphs in `footer-text`, white on hover, opening in a new tab.
- The focus ring on every footer link and icon is the 2px `footer-focus` ring with a 2px offset (9.90:1). The rest of the page keeps the `accent` ring.
- Below 1024px everything is stacked: the links (wrapping), then the icons 16px below, then the copyright 32px below. From 1024px the links are on the left and the icons on the right of one row, vertically centered, and the copyright is on its own row below. The row starts at 1024px and not at 768px, because the six links and four icons do not fit side by side in the 720px content width of a tablet (found in browser testing). The icons never wrap (`shrink-0`), so the links are the part that wraps.
- Negative margins line the first link's text and the first or last icon's glyph up with the edges of the page content, like the navbar and the Hero.
- The footer has no headings and adds ten tab stops: the six links, then the four icons, last on the page.

## 10. Accessibility

Target: **[P]** WCAG 2.2 Level AA. The requirements below are the checks used for acceptance.

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a skip-to-content link as the first focus stop. The skip link and the `main` landmark are done (T15), and so are the `header` and the `nav` labelled "Main" (T16). The mobile menu is a disclosure button operated by Enter, Space and Escape (T17). The `footer` landmark (`contentinfo`) with its own `nav` labelled "Footer" is done (T25).
- One `h1` per page, with headings in order.
- Every interactive element is reachable by keyboard and shows the focus ring.
- Navigation does not track the active section (O3, resolved), so `aria-current` is not used for scroll position.
- Text contrast of at least 4.5:1 and interactive boundaries of at least 3:1.
- Touch targets of at least 44px.
- Meaningful images have alt text. Decorative images have an empty `alt`.
- Form fields have visible labels, programmatic error messages and an announced success message.
- The page works at 320px width and at 200% zoom.
- Motion respects `prefers-reduced-motion`.
- **[P]** Text that updates by itself for more than 5 seconds beside other content can be paused (WCAG 2.2.2). Done for the Hero's rotating introduction (T19, section 9).
- `lang="en"` on the `html` element (already set).

## 11. Content rules that constrain the design

- **[A]** No invented content. Anything missing is a clearly labeled placeholder.
- **[A]** Skills are shown as names grouped in categories, with no proficiency levels, ratings or bars.
- **[A]** The three spoken languages go inside the About section.
- **[A]** Projects show: description, technologies, key features, GitHub repository link, live demo link and project image.
- **[A]** Experience entries show: title, organization, employment type, dates, location and work mode.
- **[A]** The professional role is written exactly as "Full-Stack AI Developer" (hyphenated) wherever it appears, including the site title, the meta description and the Hero (O9, resolved). The site title and meta description in `src/app/layout.tsx` use it too (`a231669`).
- **[A]** The Education section includes a certifications and training group (O6, resolved). A completed program with a certificate (Evangadi Tech) is listed as a certification. Training without a certificate (ALX) is listed as training and is never described as a certification.
- **[P]** Any other item is labeled a certification only if the owner confirms that a certificate exists. Otherwise it is labeled training.
- **[A]** Placeholders are stored as `null` with a `TODO(content)` comment (the `Pending<T>` type in `src/types/common.ts`). A property that does not apply to an entry is left out instead. The final QA task searches for pending values before release.

## 12. Data model (summary)

**[A]** The types are implemented in `src/types` in task T07 (`665456d`): one file per area, plus `common.ts` and an `index.ts` so they can be imported from `@/types`. **[A]** The static data modules in `src/data` are implemented in task T08 (`cfd2d73`) and task T09 (`4595aff`).

- `profile`: name, role, location, summary, about text, languages, links (GitHub, LinkedIn, Telegram and X), email and the résumé address.
- `hero`: the rotating phrases, the primary and secondary buttons and the photo (`src/data/hero.ts`). The name, summary and links come from `profile`.
- `navigation`: label and section id.
- `skills`: categories, each with a list of skill names.
- `projects`: slug, title, description, technologies, features, repository URL, live URL, image and alt text.
- `experience`: title, organization, employment type, start, end, location, work mode and highlights.
- `education`: institution, qualification, dates or expected graduation, status, an optional location, coursework and notes.
- `certifications`: title, issuer, kind (certificate or training), dates and an optional verification URL.

How the types express the rules above:

- Fields whose content is still unresolved are `Pending<T>`, which means `T` or `null`. Fields that may not apply (for example a project with no live demo) are optional and left out.
- An image (`ImageAsset`, used by the Hero photo and the project `image`) is one object holding `src`, `alt`, `width` and `height`, so alt text and the real pixel size are required whenever an image is present.
- Dates use `DateRange` (`"2026"` or `"2026-10"`, with an end of `"present"` for ongoing). Experience, education and certifications use a `period`.
- Skills have no level field. `EmploymentType` is currently only `"Internship"`, and `WorkMode` is `"Hybrid"`, `"On-site"` or `"Remote"`.

Current state of the data modules (`src/data`):

- `navigation.ts` is complete: About, Skills, Projects, Experience, Education and Contact, in that order. The Hero has no link, because the brand links to the top.
- `profile.ts` holds the name, the role (with the exact wording from O9), the location, the summary and the four profile links (T19, `a18c0f0`). The about text (three paragraphs) and the three languages were added in T20 (`93a07f9`). The email was set in T26 (see O25). T28 (`192257b`) updated the summary (O19) and added `resumeUrl`.
- `hero.ts` is complete (T19, `a18c0f0`): the three phrases, the two buttons and the photo.
- `skills.ts` holds four groups, with no level field (T21, `55382fe`, updated in T30, `76df3f4`, see O20).
- `projects.ts` holds the five projects in display order (T22, `6fc744a`, see O10, O21 and O22).
- `experience.ts` holds the two internships, newest first (T23, see O12 and O23).
- `education.ts` holds three entries and `certifications.ts` two credentials (T24, see O6 and O24). The CPU entry was completed in T33 (`93e4a30`).
- Every empty collection and every pending profile field carries a `TODO(content)` comment. The real content is added in later content tasks, after the owner approves it.

## 13. File structure

```
docs/                       this specification
src/app/                    layout.tsx, page.tsx, globals.css, favicon.ico
src/components/layout/      Container, Section, Navbar, MobileMenu, Footer, SkipLink
src/components/sections/    one file per page section, plus ContactForm
src/components/ui/          Button, Tag, Card, ProjectCard, TimelineEntry, PeriodText, form fields, RotatingText, SocialLinkList, SocialIcons
src/data/                   static content modules
src/types/                  shared TypeScript types
src/lib/                    small helpers (period.ts formats dates, contactForm.ts validates the contact form)
public/                     images, icons, documents
```

## 14. Implementation status (2026-12-18)

| Area | Status |
|---|---|
| Color tokens and base styles | Committed (`9b486a9`). The unused `card` token was removed in T04 (`1fb6fe5`). |
| Site metadata, smooth-scroll attribute, body font | Committed (`b47a8cf`) |
| Type scale (`text-h1`, `text-h2`, `text-h3`, `text-label`, body size) | Done in T05 (`a2b4443`). Used so far by Section (`text-h2`, `text-label`), Tag (`text-label`) and the Hero (`text-h1`, `text-h3`, T19). |
| Layout, spacing and radius foundations | Done in T06 (`68c5c41`). Used so far by Container (`page-container`), Section (`section-spacing`), Button and SkipLink (`rounded-button`), Card (`card-padding`, `rounded-card`), Tag (`rounded-tag`) and the form fields (`rounded-field`). The Hero uses `grid-12` from 768px as `md:grid-12` (T19). The alternating section backgrounds are applied by the Section component through its `tone` prop (T11, `d99eb70`). |
| Types (`src/types`) | Done in T07 (`665456d`). T19 (`a18c0f0`) added `HeroContent` and `HeroAction`, `telegram` and `x` in `SocialLinks`, and `width` and `height` in `ImageAsset`. |
| Data modules (`src/data`) | Structure done in T08 (`cfd2d73`: navigation and empty collections) and T09 (`4595aff`: profile identity). T19 (`a18c0f0`) added `hero.ts` and the profile summary and links. T20 (`93a07f9`) added the about text and the languages. T21 (`55382fe`) added the skill groups. T22 (`6fc744a`) added the projects. T23 (`6600aa5`) added the two experience entries. T24 (`b4f7516`) added the education entries and the certifications. T26 (`62f30d3`) set the public email. T28 (`192257b`) updated the summary and added the résumé address. The rest of the content is still pending. |
| Layout primitives (`src/components/layout`) | Container done in T10 (`7583645`). Section done in T11 (`d99eb70`). SkipLink done in T15 (`38ff47d`). Navbar done in T16 (`3251064`) and MobileMenu in T17 (`7550b52`), see section 8. Container and Section are rendered by the page shell, still without any content. |
| UI components (`src/components/ui`) | Button done in T12 (`408f79a`). Tag and Card done in T13 (`e536eff`). TextField and TextArea done in T14 (`a092e67`). RotatingText, SocialLinkList and SocialIcons done in T19 (`a18c0f0`). The Hero uses Button (T19) with the owner's labels, and it was also checked in the browser with temporary test content in `3204f36`. Card is used by the About languages (T20, `93a07f9`) and Card and Tag by the Skills section (T21, `55382fe`), and they were checked there. ProjectCard (T22, `6fc744a`) uses Card, Tag and Button and was checked in the Projects section. TimelineEntry (T23, `6600aa5`) is used by the Experience section and was checked there. In T24 (`b4f7516`) it learned to show pending dates, its period text moved into PeriodText, and Education also uses it together with Tag and Card. TextField and TextArea are used by the contact form (T27, `b0f4442`) and were checked there, together with the disabled style of Button and of read-only fields (O13). |
| Navbar checks (T16) | Checked in headless Chrome at 320, 767, 768, 1024 and 1440px, 89 checks: sticky 64px bar, the links switch at exactly 768px, real clicks on all six links, the brand click and a repeated click on the same link all land correctly (section 80px from the top, below the bar), Tab order is skip link, brand, then the six links with a 2px focus ring inside the bar, and the console has no warnings. |
| Mobile menu checks (T17) | Checked in headless Chrome at 320, 375, 767, 768 and 1024px and in a 320x300px viewport, 47 checks: the button shows below 768px and the inline links from 768px, `aria-expanded` and `aria-controls` are correct and the closed panel is not exposed, mouse and keyboard-only opening, Tab through the six links with a 2px focus ring, Escape from a link, from the button and from the page body returns focus to the button, selecting a section by mouse or keyboard closes the menu and lands it 80px below the bar, the brand closes the menu, the panel scrolls on a short screen with the last link's focus ring fully visible, reduced motion, the not-found page, and a clean console. |
| Hero section (T19) | Done. The structure is in `3204f36` and the content, rotating introduction, summary, buttons, social icons and photo are in `a18c0f0`, see section 9. |
| Hero checks (T19, structure) | Checked in `3204f36` in headless Chrome at 320, 767, 768, 1024 and 1440px plus a 640px 200% zoom case, 198 checks, using temporary test routes (deleted, never committed) for the summary and button states: one `h1`; type sizes, weights and colors; the 8, 24, 32 and 16px gaps; the text column equals columns 1 to 8 from 768px and the full width below; the section is labelled by the H1; the summary and each button appear only with content; long button labels wrap; no horizontal overflow at the default size, at 150% text size at 320px and at 200% zoom; Tab order and focus rings; hover states; reduced motion; a clean console. |
| Hero checks (T19, final) | Checked in `a18c0f0` in headless Chrome against the production build (`next start`), 298 checks in two scripts. Layout and content (247) at 320, 375, 767, 768, 1024, 1280 and 1440px, plus a 640px 200% zoom case and 150% text size at 320px: all the gaps, the columns (text 1 to 8, photo 9 to 12, centered), the photo below the text on mobile, the photo's rendered and delivered aspect ratio, no cropping, no layout shift (score 0), the delivered image format and size at 1x and 2x, the original file served unchanged, the exact summary, phrases, buttons and four URLs, every social link's attributes and name, a real click on each opening one new tab at the right URL while the page stays put, the accessibility tree (each phrase exposed once, one heading, named links and buttons), the Tab order (skip link, brand, navigation, pause, both buttons, four icons) with a 2px focus ring on every stop, Enter and click on both buttons, and hover states. Rotation and reduced motion (51): the phrases change in order every 3.50 seconds (3494 to 3507 ms) with a fade of about 450 to 495 ms, exactly one phrase is fully visible between changes, nothing in the layout changes at all while it rotates, pause and play by mouse, Space and Enter with focus kept on the button, no change for 9 seconds while paused, rotation resumes after about 3.5 seconds, and with reduced motion all three phrases are stacked from the first paint, the button is hidden, nothing rotates and the Tab order has no pause stop, including when the preference is switched while the page is open. The console had no warnings, errors or failed requests. Testing notes: in headless Chrome, clear the device-metrics override after a 2x emulation step, or the next 1x loads keep choosing the 2x image and log a false preload warning. Observed limit: forcing only the text size to 200%, with no zoom, overflows the navbar at 320, 768 and 1024px, because its breakpoints follow the viewport width. |
| About section (T20) | Done in `93a07f9`, see section 9. |
| About checks (T20) | Checked in `93a07f9` in headless Chrome against the production build (`next start`), 263 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order, the section labelled by its H2, one H1 and the heading order H1, H2, H3; the label, H2 and H3 sizes and weights; the surface background and the 64, 80 and 96px section padding; the 8px label gap and 32px heading gap; the text column equal to columns 1 to 8 from 768px and the full width below; the exact approved paragraphs and the exact language names and levels; the 24px, 48px and 16px gaps; the card fill, border, radius, padding and no elevation; text contrast of at least 4.5:1; one column of cards below 1024px and three equal columns from 1024px, each card aligned to the text column; no horizontal overflow and no clipped text; the accessibility tree (a named region, headings in order, three terms and three definitions, each paragraph exposed once); no focusable element in the section and no new Tab stop; the About link in the navbar at 1280px and in the mobile menu at 375px both land the section 80px below the bar and the menu closes; nothing animated, also with reduced motion; layout shift 0; a clean console and no failed requests. The first run found two real defects, fixed before the commit (see section 9): the cards overflowed at 768px and a long word overflowed at 200% text size at 320px. Observed limit, as for the Hero: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Skills section (T21) | Done in `55382fe`, see section 9. |
| Skills update (T30) | Done in `76df3f4`, see section 9 and O20. |
| Skills update checks (T30) | Checked in `76df3f4` in headless Chrome against the production build (`next start`), 125 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: exactly four cards in the intended order with the exact category names and every skill in order, and no "AI Integration" group; one column below 768px, two from 768px (two rows) and three from 1024px (a row of three and one card), the 24px gaps, equal card heights in a row, card width equal to the column width, the card style, 16px from the H3 to the tags, every tag inside its card and on one line, each tag list labelled by its H3, no links or buttons in the section, no overflow; the heading count (23 in all: 1 H1, 6 H2 and 16 H3, one H3 fewer than before); the four named lists in the accessibility tree; 150% and 200% text size at 320px and 200% zoom (640px, one column). Findings: no page defect; one test-script expectation was wrong (640px is below the 768px breakpoint, so one column). From 1024px the fourth card sits alone in a second row, which is the approved left-aligned grid. |
| Skills checks (T21) | Checked in `55382fe` in headless Chrome against the production build (`next start`), 256 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order, the section labelled by its H2 and the heading order (H1, H2, H3, then H2 and five H3); the label and heading styles, the white `background` between two `surface` sections, the section padding and the 8px and 32px gaps; one, two and three columns with a 24px gap, each card exactly 6 or 4 of the 12 columns wide, left-aligned rows, equal heights in a row and the data order; the card fill, border, radius and padding with no elevation; the H3 styles; each tag list named by its category; the exact skills in the exact order; the tag font, colors, radius and padding, 8px between tags and contrast of at least 4.5:1; tags that are not interactive; no percentage, bar, meter or icon; no placeholder text; no horizontal overflow and tags inside their cards; the accessibility tree (a named region, heading levels, five named lists, each skill exposed once); no focusable element and no new Tab stop; the Skills link in the navbar at 1280px and in the mobile menu at 375px both land the section 80px below the bar; nothing animated, also with reduced motion; layout shift 0; a clean console and no failed requests. The first run found one real defect, fixed before the commit: at 200% text size at 320px the tags overflowed their cards by up to 43px, because a word cannot shrink below its own width and `break-words` does not lower that minimum. The cards now use `wrap-anywhere`. The same observed limit as for the Hero and About applies to the navbar: forcing only the text size to 200% overflows it at 320px (T16 and T17). |
| Projects section (T22) | Done in `6fc744a`, see section 9. |
| Projects checks (T22) | Checked in `6fc744a` in headless Chrome against the production build (`next start`), 248 checks on the real page, none failed, plus 69 checks of the image path with a temporary test route and two generated test pictures that were deleted and never committed. Real page, at 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, then five H3 titles); the label, heading and background (a `surface` section between two white ones), the section padding and the 8px and 32px gaps; one column below 1024px and two from 1024px with a 24px gap, each card exactly 12 or 6 columns wide, rows of 2, 2 and 1 in the O10 order, a lone last card on the left and equal heights in a row; the card fill, border, radius, padding and flat look; the exact descriptions, tags and feature lists; the placeholder shown exactly twice and no other placeholder text; the two Forum links with the owner's URLs, `target` and `rel`, the full accessible names that start with the visible text, the primary and secondary button looks, 44px heights and 16px between them; no link row on the other cards; Tab order (the two links, after the Hero icons, and nothing else in Projects) with a 2px accent focus ring; hover states; a real click on each link opens exactly one new tab at the right URL while the page stays; the navbar, mobile menu and Hero "View Projects" links land the section 80px below the bar; the accessibility tree (a named region, headings, three lists named "Technologies" and three named "Key features", each text exposed once); no horizontal overflow; nothing animated apart from the buttons' color change, which stops with reduced motion; layout shift 0; a clean console and no failed requests. Image path (temporary fixture, 6 widths and 200% text): alt text, lazy loading, width and height attributes, `sizes` and `srcset`; the image fills the card's content width and keeps its exact aspect ratio (never cropped); 8px radius; 24px to the title; the optimizer candidate is large enough for the displayed size and not wasteful; links aligned at the bottom across cards of different heights; zero layout shift. Findings: only test-script bugs (the browser's accessibility list is breadth-first, and a resized image rounds its ratio). No page defect was found. Observed limit, as for the Hero, About and Skills: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Experience section (T23) | Done in `6600aa5`, see section 9. |
| Experience checks (T23) | Checked in `6600aa5` in headless Chrome against the production build (`next start`), 274 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, then two H3 titles); the label, the H2 and the background (a white section between two `surface` ones), the section padding and the 8px and 32px gaps; the ordered list; the O12 spacing (no rule above the first entry, a 1px `line` rule above the second, 32px on each side of it); the grid (period in columns 1 to 3, details in columns 4 to 12, baseline aligned) and, below 768px, the period 8px above the details; the `<time>` values, the hidden dash and the screen-reader-only "to"; the title, organization, muted line and highlight styles and gaps; the exact texts, with no client names, no "Remote" and no placeholder text shown; no focusable element and no animation inside the section; layout shift 0; the other sections unchanged; the accessibility tree; Tab order; the navbar, mobile menu and Hero links landing the section 80px below the bar; reduced motion. Findings: one real defect, fixed before the commit. At 200% text size at 320px the single word "experience" in the shared Section H2 (56px) was 296px wide inside a 241px column and made the page 23px wider than the screen. A first guess (long words in the details) did not fix it, a debug run found the H2, and `wrap-anywhere` was added to the H2 (the same fix is in the details). After the fix the earlier scripts for About, Skills and Projects were run again: every layout, spacing and overflow check passed, and the only failures were old page-wide expectations (the number of H2 and H3 headings, the heading list, the three empty sections, and the tags that the Projects cards repeat) that the new sections change on purpose. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Education section (T24) | Done in `b4f7516`, see section 9. |
| Education update (T33) | Done in `93e4a30`, see section 9 and O24. |
| Education update checks (T33) | Checked in `93e4a30` in headless Chrome against the production build (`next start`), 94 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: the three entries in order with the exact qualification names; the CPU institution line (weight 500, `foreground`) and the status line "In progress · Expected graduation 2028" in `muted`; the period label "2024 – 2028" with the two `<time>` values and the screen-reader-only "to", in the same Geist Mono 14px `muted` style as the other entries; no coursework tags and no wording from the résumé version ("B.A.", "Information"); the Addis Ababa University and high school entries unchanged; the O12 spacing; the label in columns 1 to 3 and the details from column 4 from 768px and aligned to the heading's baseline exactly like the university entry, and stacked 8px apart below 768px; no overflow; no links or buttons; the heading count; the heading in the accessibility tree; 150% and 200% text size at 320px and 200% zoom (640px). Findings: no page defect; two test-script mistakes (an arbitrary baseline tolerance, replaced by a comparison with the university entry). |
| Education checks (T24) | Checked in `b4f7516` in headless Chrome against the production build (`next start`), 324 checks on the real page, none failed, plus 6 checks of the credential period with a temporary test date that was removed and never committed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, three H3 entries, the H3 group); the label, the H2 and the background (a `surface` section between two white ones), the section padding and the 8px and 32px gaps; the ordered list; the O12 spacing (no rule above the first entry, a rule with 32px on each side between the others); the grid (period in columns 1 to 3, details in columns 4 to 12, baseline aligned, and for the entry without dates no label and the details still in columns 4 to 12; below 768px the label 8px above the details); the exact `<time>` values, the hidden dash and the screen-reader-only "to"; the title, institution, meta line and coursework styles and gaps; the nine courses as Tags (colors, mono 14px, 6px radius, 4.5:1) inside the details column; the group (48px below the last entry, one column below 768px and two from 768px, 24px gap, equal heights, flat Cards with the exact texts); that ALX never appears with the words certificate or certification and that no CPU degree type, date, or unconfirmed credential is shown; no focusable element and no animation inside the section; layout shift 0; the other sections unchanged; the accessibility tree (named region, heading levels, the course list named "Relevant coursework", each course exposed once, dates and "to" exposed); Tab order; the navbar and mobile menu links landing the section 80px below the bar; reduced motion. The credential period (mono 14px, `muted`, 4px under the meta line, `<time>` values, "Present" for an ongoing end) was checked at 375 and 1280px. TimelineEntry is shared, so the Experience checks (T23) were run again: 260 of 274 pass, and the 14 that fail are old expectations that the new section changes on purpose (the heading list that ended after the job titles, and "Education is still empty", at 7 widths each). Findings: no page defect. Harness notes: the browser served a stale page after a rebuild once, and `innerText` includes the screen-reader-only "to". Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Footer (T25) | Done in `76faf36`, see section 9. |
| Footer checks (T25) | Checked in `76faf36` in headless Chrome against the production build (`next start`), 143 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: one `<footer>`, a direct child of `<body>` right after `<main>`; the fill, text color and contrast, 48px padding, footer at the end of the page; the nav labelled "Footer" with the six links in the navbar's order and the `/#id` hrefs; link style, 44px targets, no underline at rest, the 150ms transition; the four social links in order with the owner's URLs, `target` and `rel`, 44px targets, 24px glyphs hidden from assistive technology, `footer-text` color; the exact copyright text with no "All rights reserved"; the year already present in the raw server HTML; stacked layout below 1024px (16px and 32px gaps) and one row from 1024px (links left, icons right, centered), with the first link's text, the first icon's glyph and the last icon's glyph lined up with the content edges; no horizontal overflow; exactly ten tab stops, last on the page, in order, each with the 2px `footer-focus` ring (the rest of the page keeps the `accent` ring); hover states (white, underline) and the return to rest; the Hero icons unchanged; footer links landing a section 80px below the bar, including from the 404 page back to the home page; a real click on the GitHub icon opening exactly one new tab at the right URL while the page stays; the accessibility tree (one `contentinfo`, navigations "Main" and "Footer", full link names, the copyright as text); the footer at the end of the 404 page; reduced motion (no transition on any footer link); the rest of the page unchanged; layout shift 0; a clean console and no failed requests. Findings: one real defect, fixed before the commit. At 768px the six links and four icons did not fit in one row, so the last icon wrapped onto a second row and "Contact" wrapped too. The row now starts at 1024px and the icons cannot wrap. The other failures were test-script mistakes (a miscounted heading total, a truncated name, a 404 page that is a full screen tall, a click outside the viewport, and a color read in the middle of its 150ms transition). Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17), not the footer. |
| Contact details (T26) | Done in `62f30d3`, see section 9. |
| Contact checks (T26) | Checked in `62f30d3` in headless Chrome against the production build (`next start`), 160 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the heading order (H2 last, after the Education group, 24 headings in all); the label, the H2, the white background after the `surface` Education section with the footer right after it, the section padding and the 8px and 32px gaps; the grid (details in columns 1 to 5 from 768px with columns 6 to 12 empty, one full-width column below); the exact intro and no availability claims; the description list (Email, Location, Profiles in order, weight 500 terms, 32px, 24px and 4px gaps); the email as a single `mailto:` link to the approved address in the same tab, `accent` at 4.5:1 or better, no underline at rest, 44px target, text 4px under its term; the exact location in `muted`; the four icons in order with the owner's URLs, new tab, `rel`, 44px targets and 24px glyphs in the default tone; alignment with the content's left edge; no form, input or button; no placeholder text, no résumé link and no phone number; no overflow; nothing animated at rest; layout shift 0; the other sections and the footer unchanged; the address and the intro already in the raw server HTML; Tab order (the five new stops, then the footer's ten) with the 2px `accent` ring and the email underlined on focus; hover (email underlined, icons `accent`); the navbar, mobile menu, Hero and footer links landing the section 80px below the bar; the accessibility tree (named region, level 2 heading, the email exposed once, each profile link name three times, the terms Email, Location and Profiles); reduced motion. Findings: no page defect. One visual polish before the commit: the email's 44px box left 8px of extra space above its text compared with the location, so the box was pulled in with `-my-2`. One test-script mistake: a footer link was clicked before it was scrolled into view. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Contact form (T27) | Done in `b0f4442`, see section 9. It sends to a Formspree endpoint that the owner still has to create (O26), so a real send is untested. |
| Contact form checks (T27) | Checked in `b0f4442` in headless Chrome against the production build (`next start`), with a local stand-in server in place of Formspree (never committed, and not Formspree itself). Layout and structure, 131 checks: at 320, 375, 767, 768, 1024, 1280 and 1440px no overflow; details in columns 1 to 5 and the form in columns 6 to 12 from 768px, one column with the form 48px below the details under 768px; three fields in order, 44px minimum heights, 24px gaps; the form landmark named "Send me a message", labels, `required`, `autocomplete`, `noValidate`, `method` and `action`; the spam trap not displayed, not focusable, not in the accessibility tree; Tab order and the 2px ring; heading count unchanged. Behavior, 78 checks: empty submit (three errors, `aria-invalid`, `aria-describedby`, focus on the first field, nothing sent); errors cleared and re-checked while typing; invalid and edge values (bad addresses, spaces only, 101 and 5,001 characters) and the valid limits (100 and 5,000); a slow valid send (button text, `aria-disabled` without `disabled`, `aria-busy`, read-only fields, status text, no hover color change, a second click and Enter ignored, one request only); the request (POST, `Accept: application/json`, form data, trimmed values, no spam-trap value); success (text, color, fields emptied, focus kept); a 500 answer, then a retry that works; a 422 answer; the filled spam trap (success shown, nothing sent); no network, then back online; a request with no answer failing after 15 seconds; keyboard use (Tab, typing, Space on the button, Enter in a field, Enter in the message adding a line); the disabled style on the form button and on copies of the secondary and native `disabled` buttons made in the browser; 150% and 200% text size at 320px and 200% zoom; a clean console apart from the expected failed requests. Not configured (build without the variable), 6 checks: no `action`, a failure message that points to the email, text kept, no request, no navigation. A 6-check regression of the Hero and project buttons (rest and hover colors) after the shared Button change. 221 checks in all, none failed. The layout script was repeated on the final unconfigured build and passed 130 of 131, the one difference being the expected `action`. Findings: one defect before the commit (the spam trap was the last child of the spaced group, so the message field kept a 24px margin and the button sat 48px away; the trap moved out of the group). Harness mistakes: a leftover browser tab retrying a development-server connection, and a selector that started the Tab test one link early. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the page at 320px because of the navbar's Menu button and the Hero's pause button (T16, T17, T19); the Contact section itself fits. Not tested: a real Formspree send, real screen-reader speech (the live regions were checked in the page, not heard), Safari and Firefox. |
| Profile details (T28) | Done in `192257b`, see sections 9 and 12 and O19 and O25. |
| Profile details checks (T28) | Checked in `192257b` in headless Chrome against the production build (`next start`), 115 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: the Hero summary is the approved text and the old text is gone, keeps its body-size `foreground` style, stays inside the content area and clear of the photo and the buttons, and nothing overflows; the résumé button exists once and has the secondary style (`field` border, `foreground` text, 8px radius, 44px), the PDF address, a new tab, `rel`, the full accessible name, 32px under the list and a place inside the details column, and the form is still in columns 6 to 12 (or 48px below on narrow screens). At 1280px: the tab order (email, four icons, résumé, the three fields, Send message), the 2px `accent` ring on the button, the hover colors, the accessibility tree (one résumé link with its full name), and a click that opens the PDF in a new tab. At 150% and 200% text size at 320px and at 200% zoom (640px): no overflow. The PDF address answers with HTTP 200 and a one-page PDF. Findings: no page defect; two test-script mistakes (from 768px the details column stretches to the form's height, and two expected strings were cut at the wrong length). Not tested: how each browser's PDF viewer shows the file. |
| Other components, other sections | Not started |
| `src/app/page.tsx` | Page shell done in T15 (`38ff47d`), see section 9. The starter page and all of its `dark:` classes are gone. The Hero (T19) later added the page's single `h1`. Checked in headless Chrome at 320, 768, 1024 and 1440px: the skip link is the first Tab stop, nothing overflows horizontally and the console has no warnings. The starter SVGs in `public/` are no longer used. Removing them is a later task and needs the owner's approval. |

## 15. Out of scope

Dark mode, gradients, 3D effects, particles, skill bars, testimonials, a database, a blog and vague headline counters.

## 16. Open decisions

| ID | Decision | Blocks |
|---|---|---|
| O2 | Source of the favicon and any social-sharing image. | Favicon, Open Graph metadata |
| O13 | Style of a disabled button or form field. T27 proposed one (section 7, "Disabled and busy style"): white text on `field` for a primary button, `field` text and a `line` border for a secondary one, a `surface` fill for a read-only field, and a "not allowed" cursor. The owner has not confirmed it. Confirm it or ask for another look. | Disabled and busy controls |
| O20 | Confirm the Skills content. NestJS, Prisma, WordPress and LLM integration were placed as the owner decided in T30 (2026-12-18), so the earlier points (a) and (b) are closed. Still open: (c) Chapa, Stripe, PayPal, Vercel and Render are shown because the résumé lists them; (d) the heading text "Skills" and "Technical skills" is proposed. | Skills content (`src/data/skills.ts`) |
| O22 | Finish the project details. (a) The Forum repository address the owner gave returns 404 for visitors (the repository is private, renamed or mistyped), so the "GitHub" button on that card does not work yet. The owner keeps the address and will make the repository public or correct it. (b) The A-EMS and DEMS projects have no GitHub link or live demo, and no project has an image, so those parts are not shown. (c) The Netflix and ChatGPT clones show the placeholder until the owner sends their description, technologies, key features, links and image. (d) Project screenshots should share one proportion, such as 16:9, so cards in a row line up. (e) NestJS and Prisma appear in the A-EMS technologies but not in the Skills list (see O20). | Projects content (`src/data/projects.ts`), final QA |
| O23 | Confirm the Experience content. (a) The city of the ALTA internship is missing, so its location is a labeled placeholder that is not shown. (b) The résumé also lists a role on the Dinkenesh project, without dates. It was not added, because the owner listed two internships. (c) The names of the two client websites built at Weder Strategies are not shown until the owner confirms they may be public. (d) The résumé says the ALTA internship was remote, while the owner's content plan says on-site. On-site (the owner's) is shown, and the résumé bullet about collaborating remotely is left out. (e) Both internships start in October 2026, as the owner gave them, so the periods overlap in that month. (f) The titles and names follow the owner's message, not the résumé ("Full Stack Engineer" against "Full Stack Developer Intern", "ALTA Computec PLC" against "Alta Compu Tech"). | Experience content, final QA |
| O24 | Confirm the Education and certifications content. (a) Closed in T33 (`93e4a30`): the CPU entry shows a Bachelor of Science in Computer Science at "CPU Business and Technology College", 2024 to 2028, in progress with an expected graduation of 2028. These are the values on the owner's previous website, which the owner told us to use on 2026-12-18. The résumé still says a B.A. at "CPU Business and Information Technology College" with no dates, so the résumé linked from the Contact section (O25) disagrees with the site. (b) The Evangadi Tech certificate shows the program title from the résumé and the issuer "Evangadi Tech Academy" (the owner's wording), with no dates, because the previous website said the program was still going on while the owner says it is completed. Add the dates and, if there is one, a verification link (not rendered yet). (c) ALX AI Career Essentials is shown as training with no year, because the year is on the previous website only. (d) The résumé also lists two other certificates (a data science and AI one from GCI World, and a programming one from Udacity and Five Million Ethiopian Coders). They are not shown, because the owner did not select them. (e) The high school details come from the previous website only, and the owner approved showing them. (f) The stream wording of the university degree comes from the previous website. See also O19. | Education content, final QA |
| O25 | Confirm the Contact content. (a) The résumé button (T28, `192257b`) links to the owner's résumé PDF on the previous website, as the owner directed on 2026-12-18. The address is `profile.resumeUrl`, and the file is linked, not copied into this repository. It is an older version that differs from the site: it calls the CPU degree a B.A. at "Business and Information Technology College", shows the ALTA internship as remote, says the owner "holds degrees", has no Weder Strategies entry and uses a longer full name (see O23 and O24). It also depends on the previous website staying online. Replace it with a current PDF (in `public/documents/` or at a new address) when one exists. (b) The email shown is the address of the owner's Git commits, which the owner approved for public display. It is in the page HTML and in the public repository, so spam crawlers can read it. (c) The contact form (T27) exists but sends nothing until the Formspree form is set up (O26). Until then it shows the failure message, which points to the email. | Contact content, final QA |
| O26 | Formspree setup, an owner action that follows from O1. Create a Formspree form, put its endpoint address in `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` (local runs) and in the Vercel project settings (before the build), then send one real message and check that it arrives. The form was only tested against a local stand-in, so a real send is untested. Nothing secret is involved, but the address is not committed. | Contact form in production, final QA |
| O27 | The public address of the site (the Vercel address or a custom domain) is not known yet, so a base URL for the metadata and an absolute address for any social-sharing image cannot be set. See O2. | Site URL metadata (T34) |

### Resolved decisions

Decision IDs are not renumbered, so earlier references stay valid.

| ID | Decision (approved 2026-12-17) | Effect |
|---|---|---|
| O3 | Active-section navigation highlighting is outside the current scope. | The optional task T18 is dropped. The navbar has no scroll tracking (sections 8 and 10). |
| O4 | Tablet uses the mobile typography sizes until the 1024px desktop breakpoint. | The type size changes once, at 1024px (section 4). Implemented in T05. |
| O5 | Side padding sits outside the 1152px content width. The grid gap is 24px. The tag radius is 6px. | The container is up to 1216px wide at desktop (1152px content plus 2 x 32px padding). Implemented in T06 (section 6). |
| O6 | The Evangadi Tech certificate is listed under Education as a certification. ALX is listed as training, not as a certification. | The Education section has a certifications and training group (sections 9 and 11). Applied in T24 (`b4f7516`). |
| O7 | The copyright year is produced by a function with `"use cache"` and `cacheLife("days")`, and the copyright line is "© {year} Abdisa Waritu" with no other wording (approved 2026-12-18). | Applied by the Footer (T25, `76faf36`, section 9). A static-only host (O1) would need a rebuild in January. |
| O8 | Inside a section, the gap between the label and the heading is 8px, the gap between the heading and the content is 32px, and the label color is `muted` (#475569). | Applied by the Section component (section 7). Implemented in T11. Spacing between non-grid list items was split out as O12. |
| O9 | The professional role is written exactly as "Full-Stack AI Developer". | Applies to the site title, the meta description and the Hero (section 11). Applied in the Hero (`profile.role` and the third rotating phrase, T19) and in the title and meta description in `layout.tsx` (`a231669`). |
| O10 | The projects are shown in this order: AI-Powered Forum Management System, Agentic Event Management System (A-EMS), Dinkenesh Event Management System, AI-Integrated Netflix Clone, ChatGPT Clone. All cards are the same size, with no featured project (approved 2026-12-18). | The order of `src/data/projects.ts` (T22, `6fc744a`, section 9). |
| O11 | The Hero shows the owner's professional photo, in columns 9 to 12 (approved 2026-12-18). | Implemented in T19 (`a18c0f0`), see O16 and section 9. |
| O12 | Between items in a non-grid list such as Experience and Education, a 1px `line` rule with 32px above it and 32px below it, and no rule above the first item (approved 2026-12-18, chosen by the owner in T23). | Applied by the Experience section (T23, `6600aa5`, section 9) and reused by Education. |
| O14 | The Hero's responsive layout (`md:grid-12`, full width below 768px), its four gaps (8px, 24px, 32px and 16px), its final content, the group of four social icons and the rotating introduction, as an exception to the no-decorative-animation principle (approved 2026-12-18). | Implemented in T19 (`3204f36` and `a18c0f0`). Details in section 9. |
| O15 | The owner's profile URLs for GitHub, LinkedIn, Telegram and X were provided and confirmed (2026-12-18). Only these four links are shown, and none is invented or copied from the owner's previous portfolio. | Stored in `profile.links`. The GitHub and Telegram pages were loaded and exist. LinkedIn and X cannot be checked automatically, so the owner should open those two links once. |
| O16 | The photo is `public/images/profile/abdisa-waritu.png` with the alt text "Portrait of Abdisa Waritu" (approved 2026-12-18). The owner named a `.jpg` path but supplied a PNG, and it is used as supplied, without conversion. It is not cropped or altered. | Implemented in T19 (`a18c0f0`). The 2.0 MB original is committed and served unchanged, and visitors normally receive the small WebP version that Next.js makes. |
| O17 | The rotating introduction replaces the static role line. It shows three phrases for about 3.5 seconds each with a 500ms opacity fade and no movement, a fixed text size, and a pause and play button. For visitors who prefer reduced motion all three phrases are stacked without animation and the button is hidden (approved 2026-12-18). | Implemented in T19 (`a18c0f0`). Details in section 9. |
| O18 | The About text (three paragraphs) and the three spoken languages, English (Professional Working Proficiency), Amharic (Native) and Afaan Oromo (Native), were written and approved by the owner (2026-12-18). | Stored in `profile.about` and `profile.languages` and shown by the About section (T20, `93a07f9`, section 9). The wording is not copied into this document. |
| O21 | The owner approved using the wording of the résumé for the Forum, A-EMS and DEMS projects, and showing a card with a labeled placeholder ("Details coming soon.") for a project that has no description yet, as in the Netflix and ChatGPT clones (2026-12-18). The only GitHub link shown is the Forum one, kept as the owner gave it. | Applied in `src/data/projects.ts` and `ProjectCard` (T22, `6fc744a`, section 9). The "Details coming soon." placeholders are removed by adding the content, and the final QA task searches for them. |
| O1 | Contact form delivery: a Formspree form endpoint called from the browser, with its address in `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (in `.env.local` and the Vercel project settings, never committed). Hosting: Vercel. Fields: name, email and message, with a hidden spam trap and nothing stored on the site (approved 2026-12-18; the owner chose this over a Server Action with an email provider, and no API key is involved). | Applied by the contact form (T27, `b0f4442`, section 9). The owner still has to create the Formspree form (O26). On Vercel the image optimizer is available and no `next.config.ts` change follows from this decision. The site address for the metadata is O27. |
| O19 | The Hero summary uses the same description as the About text: "Electrical and Computer Engineering student at Addis Ababa University", followed by the focus the Hero already described (approved 2026-12-18). | Applied in `profile.summary` (T28, `192257b`). The full wording is not copied here. |
