# Portfolio Design Specification

Single source of truth for the design and architecture of this personal developer portfolio.
Last updated: 2026-12-19.

## How to read this document

Every decision carries a status tag:

- **[A] Approved**: decided by the project owner. Do not change without the owner's approval.
- **[P] Proposed**: needed to implement, but derived or suggested and not yet explicitly approved. Implementation may follow it, and the owner can still change it.
- **[O] Open**: unresolved. Do not implement until the owner decides. See section 16.

Personal content (biography, project descriptions, dates, links) is not stored here. This document covers design and structure, plus the owner's decisions about how content is labeled (for example, certifications versus training).

## 1. Principles

- **[A]** Minimal, professional, responsive and accessible, in a light and a dark theme (the owner asked for the dark theme on 2026-12-19).
- **[A]** Not allowed: gradients, 3D effects, particles, skill bars, testimonials, a database, a blog. Only the Hero, About, Skills, Projects, Feature, Education and Contact sections and the footer have gradients: the owner's design reference for About uses them (O28), the owner asked for Skills, Projects and Feature in the same style (O29, O30, O31), for a gradient divider or top border on the footer (O33), for Contact to follow their design reference (O34), for gradient accents in Education (O35), and for soft blue gradients in the Hero (O36).
- **[A]** No vague headline counters, except the four numbers the owner asked for in the About section on 2026-12-19 (O28).
- **[A]** The section list and structure in section 9 are fixed.
- **[P]** No decorative animation. Short color transitions only (150ms or less). Three exceptions: the typing of the roles in the Hero introduction, approved by the owner on 2026-12-18 (O14) and changed on 2026-12-19 (O17), which must follow the rules in section 9, and the hover effect of the cards in "My Journey in Numbers", Skills, Projects, Feature, Contact and Education, which the owner asked for (O28 to O31, O34, O35). The Hero's entrance (parts rising into place, the photo fading in, once, in under a second), the lift of its buttons and social icons under the pointer and the small movement of its scroll hint were asked for on 2026-12-20 (O36). Under the pointer a feature card also has a light that runs around its border (O31). The third is the footer's effects under the pointer, which the owner asked for on 2026-12-19 (O33): a line that grows under a quick link in 300ms, and buttons that glow and rise.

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
| Site address | Never written in the code. `SITE_URL` (a full address, set by the owner) if present, otherwise Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, otherwise none. Without an address the canonical link and the absolute Open Graph address are left out (section 11, O27) | [A] |
| Next.js config | `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts` | existing config |
| Security headers | Set in `next.config.ts` for every route: `nosniff`, a referrer policy, `X-Frame-Options: DENY`, a permissions policy and a narrow Content-Security-Policy. `X-Powered-By` is off (2026-12-19) | [P] |
| Tests and CI | `node:test` checks in `test/` (Node.js 22.18 or newer, no test library) and a GitHub Actions workflow that runs lint, the type check, the tests and the build (2026-12-19) | [P] |
| Lint | ESLint 10, because ESLint 9 reached end of life in August 2026. Some plugins of `eslint-config-next` still declare 9 at most, so npm reports peer conflicts, but their rules run (checked 2026-12-19) | [P] |

Framework constraints (verified in the bundled docs at `node_modules/next/dist/docs/`):

- Next.js 16 differs from older versions. Read the relevant bundled guide before writing framework code (see `AGENTS.md`).
- With `cacheComponents` on, `new Date()` in a Server Component causes a prerender error unless it is inside a `"use cache"` function or behind a Suspense boundary. This affects the footer copyright year, which is read in a `"use cache"` function (O7, resolved in T25).
- `cacheComponents`, `partialPrefetching` and Server Actions are not supported with `output: 'export'`. A static-hosting choice would require changing `next.config.ts`. Hosting is Vercel (O1, resolved), so this does not apply.
- Tailwind through `@tailwindcss/turbopack` applies to Turbopack builds only. A `--webpack` build would need `@tailwindcss/postcss` and a `postcss.config.mjs`.

## 3. Colors

All colors are **[A]**. They are defined as Tailwind theme tokens in `src/app/globals.css`, so each name below is also a Tailwind utility suffix (for example `bg-surface`, `text-muted`).

| Token | Light | Dark | Purpose | Contrast (light, dark) |
|---|---|---|---|---|
| `background` | `#FFFFFF` | `#0F172A` | Primary background | n/a |
| `surface` | `#F8FAFC` | `#0B1120` | Secondary background | n/a |
| `foreground` | `#0F172A` | `#E2E8F0` | Primary text | 17.85:1, 14.48:1 on `background` |
| `muted` | `#475569` | `#94A3B8` | Secondary text | 7.58:1, 6.96:1 on `background`; 7.24:1, 7.34:1 on `surface` |
| `accent` | `#1D4ED8` | `#60A5FA` | Primary blue (links, primary buttons, focus ring) | 6.70:1, 7.02:1 on `background` |
| `accent-hover` | `#1E40AF` | `#93C5FD` | Hover state | 8.72:1, 10.44:1 with `on-accent` text |
| `accent-pressed` | `#1E3A8A` | `#BFDBFE` | Pressed state | 10.36:1, 13.25:1 with `on-accent` text |
| `on-accent` | `#FFFFFF` | `#0B1120` | Text on an `accent` fill | 6.70:1, 7.41:1 on `accent` |
| `accent-soft` | `#EFF6FF` | `#172554` | Tag background | `accent` text 6.16:1, 5.78:1 |
| `electric` | `#005CE6` | `#009DFA` | About, Skills, Projects and Feature sections only: highlighted words, icons, borders, buttons, the photo's frame and the glow | 5.72:1, 6.12:1 on `background`; 5.46:1, 6.46:1 on `surface` |
| `contact` | `#C8102E` | `#FF5A5F` | The red of the Contact section: highlighted words, icons, borders and focus (O34). Education uses it only for two small accents, the thin line on the top edge of its cards and the clock of "Ongoing" (O37) | 5.88:1, 5.85:1 on `background` |
| `contact-fill` | `#DC2626` | `#DC2626` | The "Send Message" button; darker while hovered (`#B91C1C`) or busy (`#991B1B`) | white text 4.83:1 |
| `line` | `#E2E8F0` | `#1E293B` | Borders | 1.23:1, 1.22:1 (decorative only) |
| `field` | `#64748B` | `#7C8AA0` | Form field color | 4.76:1, 5.10:1 on `background` |
| `error` | `#B91C1C` | `#F87171` | Error | 6.47:1, 6.45:1 on `background` |
| `success` | `#15803D` | `#4ADE80` | Success | 5.02:1, 10.25:1 on `background` |
| `footer` | `#0F172A` | `#060A14` | Footer background (dark in both themes) | n/a |
| `footer-text` | `#CBD5E1` | `#CBD5E1` | Footer text | 12.02:1, 13.33:1 on `footer` |
| `footer-muted` | `#94A3B8` | `#94A3B8` | The footer's tagline and copyright line | 6.96:1, 7.72:1 on `footer` |
| `footer-electric` | `#009DFA` | `#009DFA` | Footer accents: the title, headings, lines, frames, hover and glow (O33) | 6.12:1, 6.79:1 on `footer` |
| `footer-focus` | `#93C5FD` | `#93C5FD` | Focus ring on the footer | 9.90:1, 10.97:1 on `footer` |

Contrast ratios were calculated with the WCAG relative-luminance formula.

Rules:

- **[A]** `footer-focus` is kept. The light theme's `accent` on `footer` is only 2.66:1, which is below the 3:1 needed for focus indicators.
- **[A]** The `card` token (`#FFFFFF`) is not part of the spec and was removed from `globals.css` in task T04 (`1fb6fe5`). Cards use `background`.
- **[P]** Never use `accent` for text or links on `footer`. Footer links use `footer-text`.
- **[P]** `line` is decorative only. A boundary that identifies an interactive control must use a color with at least 3:1 contrast (for example `field`).
- **[P]** `field` is used for form field borders and placeholder text. Typed text uses `foreground`.
- **[P]** Primary buttons use `on-accent` text on `accent`. Tags use `accent` text on `accent-soft`.
- **[A]** Two themes, light and dark (owner request, 2026-12-19). The site opens in the dark theme, whatever the system prefers (owner request, 2026-12-20, O39; until then it followed the system's preference), until the visitor presses the theme button in the navbar. The choice is saved in `localStorage` (`theme`) and applied before the first paint by a small script in `<head>` (`src/lib/theme.ts`), so the other theme never flashes. Without JavaScript the page stays dark and the button is hidden.
- **[P]** A token that differs between the themes is defined once as `light-dark(light, dark)` in `globals.css`, and `color-scheme` on `<html>` picks the side: `dark` by default, `light` once chosen. The page's `color-scheme` meta tag says `dark` too, so the canvas is dark before the styles arrive. The build's CSS compiler turns this into a fallback with plain variables, so browsers without `light-dark()` work too. `dark:` is a custom variant for the few things that are not colors (the logo files and the theme button's icon); it is on unless the light theme is chosen.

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
| Radius for the cards of the About, Skills, Projects and Feature sections | 16px | [P] |
| Card shadows | None, except the blue glow of a statistic, skill, project or feature card under the pointer, the lasting one of the highlighted feature card (O28 to O31), the red glow of a Contact card under the pointer (O34), and the blue glow of an Education card under the pointer, like a feature card (O35, O37) | [A] |
| Section backgrounds | Alternating `background` and `surface` | [A] |
| Grid gap | 24px | [A] |
| Tag radius | 6px | [A] |
| Tag padding | 8px at the sides, 4px at the top and bottom | [A] |
| Container alignment | Centered in the viewport, with text left-aligned inside | [P] |
| Side padding relative to the 1152px width | Padding sits outside the 1152px (outer width up to 1216px at desktop) | [A] |
| First section background | `background`, then alternating | [P] |
| Borders | 1px `line` | [P] |

**[A]** Implemented in `globals.css` as the utilities `page-container`, `section-spacing`, `card-padding` and `grid-12`, and the radius tokens `rounded-card`, `rounded-button`, `rounded-field`, `rounded-tag` and, since 2026-12-19, `rounded-panel`. Values are in `rem`. Task T06 (`68c5c41`).

**[A]** Spacing inside sections: the gap between the label and the heading is 8px, and the gap between the heading and the content is 32px (O8, resolved). Items in a `grid-12` grid use the 24px grid gap. Spacing between items in non-grid lists such as Education is a 1px `line` rule with 32px above and 32px below it, and no rule above the first item (O12, resolved).

## 7. Components

Reusable components live in `src/components/ui` and `src/components/layout`.

| Component | Specification | Status |
|---|---|---|
| Button, primary | `accent` background, `on-accent` text, hover `accent-hover`, pressed `accent-pressed`, 8px radius, 44px minimum height, with a transparent 1px border so both variants have the same size | [A] |
| Button, secondary | `foreground` text with a 1px `field` border (4.76:1 on white, 4.55:1 on `surface`). On hover the text and border turn `accent`, and when pressed `accent-pressed`. No fill. | [A] |
| Button, both variants | Geist Sans at the body size, weight 500, 24px side padding, 8px vertical padding (so wrapped text keeps its spacing) and a 150ms color transition (none for visitors who prefer reduced motion). It renders a link (`<a>`) when given an `href`, and otherwise a `<button>` that defaults to `type="button"`. Implemented in `src/components/ui/Button.tsx` (T12, `408f79a`). | [A] |
| Tag | `accent-soft` background, `accent` text, Geist Mono 14px (the `text-label` style), 6px radius, 8px side and 4px top and bottom padding. It is an `inline-block` `<span>`, so tags sit side by side. Implemented in `src/components/ui/Tag.tsx` (T13, `e536eff`). | [A] |
| Resume card | An entry in the Education section, in the style of the Feature section's cards (O37): the shared blue card (`electricCardClasses` in `ElectricParts.tsx`: `background` fill, a 1px `electric` border at 25%, 16px radius, a brighter border and a blue glow under the pointer) with the same soft blue tint fading out downwards, and a thin red line along the top edge. 8px, 16px or 20px padding by the width of its column in rem. It rises 4px under the pointer while its list item stays still. In `src/components/ui/ResumeParts.tsx` with the column heading (a round `electric` badge and an H3), the "Ongoing" badge (normal text with a small red clock) and "Completed" badge (green, on a page-colored fill so it is 5:1 on the tint), the quiet badge and the icon facts; its icons are in `ResumeIcons.tsx`. Used by `EducationCard`, `CredentialCard`, `LanguageCard` and `ExperienceCard`. Dates are `<time>` elements from `PeriodText.tsx` and `src/lib/period.ts`. It replaced the flat Card and the Timeline entry (O35). | [P] |
| Certificate viewer | The "View Certificate" button of a credential card and the viewer it opens (O38), in `src/components/ui/CertificateViewer.tsx`, a Client Component with no dependency. The viewer is a native modal `<dialog>` rendered into `<body>` only after the button is pressed, so no certificate is requested before that. The browser keeps the focus inside it, closes it with Esc and returns the focus to the button; it also closes with the X, with "Close" and with a click outside the panel (a press that starts inside does not close it). The dialog fills the screen and scrolls by itself, so the page behind does not move. The panel has the `background` fill and the blue card border; it holds a header ("Certificate", the program and the institution, the issue date, a 44px close button), the picture and the buttons "Open original in a new tab" (the unchanged file), "Verify online" (only with a `verificationUrl`) and "Close". From 62rem the whole certificate fits on the screen: as wide as the panel, no taller than the screen leaves room for, and at least 44rem wide (a very short screen scrolls). Below 62rem it is 56rem wide in a region that scrolls sideways, with a hint, and the original can be zoomed in the browser. Where the panel is narrower than 16rem the close button sits above the title. | [P] |
| Profile card | The owner's card in the About section: the photo in a round frame, the name, the title and the "Contact Me" Button, over a decorative wave. Implemented in `src/components/ui/ProfileCard.tsx`. The details are in section 9. | [A] content, [P] details |
| Statistic card | A number in the H2 style under a 24px icon in a round badge, with a 14px `muted` label, in a centered `<li>`: `background` fill, a 1px `electric` border at 25%, 16px radius. Under the pointer it reacts like a skill card. Implemented in `src/components/ui/StatCard.tsx`, with three icons drawn for it and the GitHub glyph of the social links. | [P] |
| Skill card | A category of skills in the Skills section: a 24px icon in a round badge beside the H3, one sentence in `muted`, a thin blue line and the skills as badges. `background` fill with a light from the top, a 1px `electric` border at 25%, 16px radius and 24px padding. Under the pointer it rises 4px, its border gets brighter, it glows and the round badge fills with `electric`, in 200ms (reduced motion: the colors only, at once). Implemented in `src/components/ui/SkillCard.tsx`. The parts it shares with the "Always Learning" panel are in `SkillParts.tsx`, and the frame and the hover effect, which the statistic and project cards use too, in `ElectricParts.tsx`, with the round badge. | [A] look (O29), [P] details |
| Skill badge | A 20px `electric` icon and a name in Geist Sans 14px, weight 500, `foreground`. `electric` fill at 5%, a 1px `electric` border at 20%, 6px radius, 10px side and 6px top and bottom padding. The border and the fill get brighter under the pointer. The box is in `ElectricParts.tsx`: a project card has its technologies in it, without an icon and with 4px top and bottom padding. | [P] |
| Project card | A project in the Projects section: a 16:9 picture across the top, then, with 24px padding, the title as an H3, one sentence in `muted`, the technologies as badges, and the buttons "Code" (secondary, with the GitHub glyph and a `surface` fill) and "Live Demo" (primary, with a box that an arrow leaves). `background` fill, a 1px `electric` border at 25% and 16px radius. Under the pointer it reacts like a skill card, and the picture grows by 5% inside its frame in 500ms. A button under the pointer also glows, and its icon moves a little (reduced motion: the colors and the glow only, at once). Implemented in `src/components/ui/ProjectCard.tsx`. | [A] content and look (O30), [P] details |
| Feature card | An icon in a round badge, a title as an H3 and one or two sentences in `muted`, centered, with 24px side and 32px top and bottom padding. `background` fill with a light from the top, a 1px `electric` border at 25% and 16px radius. Under the pointer it reacts like a skill card, and a light runs around its border (not for reduced motion). The main specialization has a label on its top edge, a tint, a ring and a glow. Implemented in `src/components/ui/FeatureCard.tsx`. | [A] content (O31), [P] details |
| Link | `accent` color, underlined on hover and focus. Used by the phone number and the email address in the Contact section, whose whole card is the target (O34). | [P] |
| Form field | Visible label above the field, 1px `field` border, 8px radius, `error` text linked by `aria-describedby`, `success` text announced to assistive technology, placeholders never replace labels | [A] colors and radius, [P] behavior |
| Form field, label and control | The label is Geist Sans at the body size, weight 500, `foreground`, with a small icon and an 8px gap above the field. A required field also shows a red asterisk, hidden from screen readers because the native `required` attribute already announces it. The control has a `background` fill, a 16px side and 8px vertical padding, a 48px minimum height and a `field` border, with `foreground` typed text and a `field` placeholder (4.76:1 on white, 5.10:1 in the dark theme). Under the pointer the border turns `accent`, and with focus it also glows. `SelectField.tsx` gives a native list the same look. | [A] |
| Form field, error and behavior | While a field has an error its border turns `error`, the message appears below it in small `error` text with a warning icon and an 8px gap, and the control gets `aria-invalid` and an `aria-describedby` that points at the message (a caller's own `aria-describedby` is kept). `label` is a required prop, and `TextField` accepts only the types `text`, `email`, `tel` and `url`. `TextArea` shows 5 rows by default and can be resized vertically. An extra `className` goes on the wrapper around the label, control and error. The components hold no state and no submission logic, so they are Server Components that work inside a client form. The announced `success` text belongs to the form, not to a single field (the contact form announces it, T27). Implemented in `src/components/ui/TextField.tsx`, `TextArea.tsx` and the shared `FieldParts.tsx` (T14, `a092e67`). | [P] |
| Disabled and busy style (O13) | A control is inactive when it has the `disabled` attribute or `aria-disabled="true"` (the `inactive` variant in `globals.css`). A primary Button becomes `on-accent` text on `field` (4.76:1, 5.38:1 in the dark theme) with a "not allowed" cursor, and its hover and pressed colors no longer apply. A secondary Button gets `field` text and a `line` border. A read-only or disabled field is filled with `surface` instead of `background` (its `field` border is 4.55:1 on `surface`), and a disabled field also gets `muted` text and the cursor. A busy button uses `aria-disabled`, not `disabled`, so keyboard focus stays on it. Implemented in `Button.tsx`, `FieldParts.tsx` and `globals.css` (T27, `b0f4442`). Proposed by T27 and waiting for the owner's confirmation (O13). | [P] |
| Page container | Centered, 1152px content width, with 16px, 24px and 32px side padding outside it. Implemented in `src/components/layout/Container.tsx` (T10, `7583645`). | [A] |
| Section wrapper | `id`, `aria-labelledby` pointing at the H2, a Geist Mono 14px label in `muted` above an H2, section spacing and a required `tone` (white `background` or light `surface`). Label-to-heading gap 8px, heading-to-content gap 32px. Implemented in `src/components/layout/Section.tsx` (T11, `d99eb70`). A section without a heading (the Hero) can pass its own `aria-labelledby`. The H2 has `wrap-anywhere`, so a long word breaks at a very large text size instead of running past the page edge (found in T23 with "experience" at 200% text size at 320px). | [A] |
| Skip link | The first focus stop on every page, with the text "Skip to main content" that jumps to `<main id="main">`. It sits just above the top edge of the viewport, out of sight but reachable by keyboard and screen reader. It is moved up by its height plus 4px, so no sliver of it shows at a large text size. On focus it moves 16px into view at the top left and looks like the primary Button: `on-accent` text on `accent`, 8px radius, weight 500, 44px minimum height, plus the global focus ring. `z-50` keeps it above the sticky navbar. There is no animation. Implemented in `src/components/layout/SkipLink.tsx` and rendered first in the body by `src/app/layout.tsx` (T15, `38ff47d`). | [A] |
| Navbar | The sticky site header with the logo and name, the section links and the theme button. The details are in section 8. Implemented in `src/components/layout/Navbar.tsx` (T16, `3251064`) and rendered by `src/app/layout.tsx` right after the skip link. | [A] |
| Mobile menu | The navigation for when the section links do not fit (below 800px at the default text size), in `src/components/layout/MobileMenu.tsx` (T17, `7550b52`), rendered by the Navbar. It is a disclosure button and a panel with the same links. The behavior and look are in section 8. It was the first client component. The links reach it as plain `{ label, href }` data from the server-rendered Navbar, and no third-party library is used. | [A] button look, [P] behavior and panel |
| Logo | The mark from the owner's brand sheet (supplied 2026-12-19), cut out with a transparent background and not redrawn: `public/images/logo/mark-on-light.png` (navy and blue) and `mark-on-dark.png` (bright blue and white), both 144 x 96px and served as they are. Shown at 48 x 32px, or 42 x 28px below 768px, with an empty `alt`. Only the mark is used; the sheet's lettering is not. | [A] artwork, [P] sizes |
| Theme button | `src/components/layout/ThemeToggle.tsx`, a client component: a 44px icon button that shows a moon in the light theme and a sun in the dark one, named "Switch to dark theme" or "Switch to light theme". Icon and name are switched in CSS, so they are right from the first paint. It is hidden without JavaScript. | [A] button, [P] details |
| Typed text | A line that types its phrases one after another and deletes them again, with the timing of the previous portfolio, and a still sentence for visitors who prefer reduced motion. It has no controls. It is a client component in `src/components/ui/TypingText.tsx`, used by the Hero, with the timing in `src/lib/typing.ts`. It replaced the fading `RotatingText` on 2026-12-19. The behavior is in section 9. | [A] behavior, [P] details |
| Social links | A list of icon links to the owner's profiles, in `src/components/ui/SocialLinkList.tsx` with its glyphs in `SocialIcons.tsx` (T19, `a18c0f0`). Each link is a 44px target with a single-color glyph, 24px or, in the footer's round frames, 20px, and opens in a new tab. The Hero uses it, the footer uses it with `tone="footer"` (T25, redesigned in O33: `footer-text` glyphs that turn `footer-electric` with a glow, because `accent` is never used on the footer). The Contact section used it until 2026-12-19 (O34). The details are in section 9. | [A] icons and links, [P] details |
| Footer | The site footer in `src/components/layout/Footer.tsx` (T25, redesigned in O33), rendered by the root layout after the page: the brand, a labelled `nav` of quick links, the social icons, and the copyright with a "Back to top" link. The details are in section 9. | [A] colors, [P] layout and behavior |
| Focus ring | 2px solid `accent`, 2px offset on `:focus-visible` (already in `globals.css`). On the footer it uses `footer-focus`. | [A] |
| Icons | SVG only, no icon library. Icons are inline, except the 49 of the Skills section. Those are in one file, `public/images/skills/icons.svg`, which the browser loads once, so the page's HTML does not carry them (section 9). The six of the Feature section and the arrow of its button are copied from Lucide into `FeatureIcons.tsx`, with the license notices. | [P] |
| Motion | Smooth scrolling only when `prefers-reduced-motion` allows it (already in `globals.css`). Four exceptions: the typed line in the Hero (section 9, O17), the Hero's entrance, button lift and scroll hint (O36), and the movement of a statistic, skill, project, feature or contact card under the pointer, with the running light of a feature card (O28 to O31), and the footer's line, lift and arrow (O33). None of them runs for visitors who prefer reduced motion. | [A] |

## 8. Navigation

- **[A]** Sticky navbar, 64px high. Implemented in T16 (`3251064`) as a `<header>` with `position: sticky` at the top, 64px tall including its border, and `z-40` (the skip link, `z-50`, stays above it).
- **[A]** Accessible mobile navigation using a disclosure button. Implemented in T17 (`7550b52`) as the `MobileMenu` client component, rendered by the Navbar when the section links do not fit (below 800px at the default text size).
- **[P]** The bar has an opaque `background` and a 1px `line` bottom border, with no transparency, blur or drop effects. Implemented.
- **[A]** The brand sits on the left: the logo mark and the name (`profile.name`), as one link to Home (`/#hero`). The name is in Geist Sans at the body size, weight 600, `foreground`; the professional title is not part of the brand. The images are decorative, so the name is the link's accessible name. When the header is narrower than 20rem (enlarged text on a phone) the name is kept for screen readers only. The link is at least 44px in both directions and has no hover style.
- **[A]** Section links are Home, About, Skills, Projects, Feature, Education and Contact, in that order, read from `src/data/navigation.ts` ("Home" added and "Experience" replaced by "Feature" at the owner's request, 2026-12-19). Each is body size, weight 500 and `foreground`, turns `accent` on hover (the same hover as the secondary Button, 150ms, none for visitors who prefer reduced motion), and has no underline. Each has 8px of side padding (12px from 1024px) and a 44px minimum height for the touch target. The theme button follows them, and a negative margin lines its icon up with the right edge of the page content. When the menu button shows instead, the theme button sits before it.
- **[A]** Responsive behavior: the links show inline when they fit, which at the default text size is from 800px (the `nav-fits:` variant in `globals.css`: a header at least 50rem wide from 768px, and at least 59rem from 1024px, where the links are larger and further apart). Otherwise the mobile menu button takes their place. Until 2026-12-19 they showed from 768px; with "Home", the logo and the theme button they no longer fit there. An enlarged text size moves the point up.
- **[P]** Landmarks: the bar is a `<header>` and the links sit in a `<nav aria-label="Main">` list, so the footer can have its own labelled `nav`. The mobile menu is a second `<nav aria-label="Main">`. Only one of the two is displayed at any width, because the other is `display: none`, so assistive technology sees a single "Main" navigation.
- **[A]** The brand and the section links are plain `<a>` anchors, not `next/link`, with hrefs of the form `/#<sectionId>` built by one typed `sectionHref` helper. Reason: a router link to the URL the visitor is already on does nothing, so clicking "Projects", scrolling away and clicking "Projects" again did not scroll (found in browser testing at 768px and 1024px). A plain anchor always scrolls. The `/` prefix keeps the links working from other routes, such as the not-found page, which uses the same layout. The Next.js lint rule `@next/next/no-html-link-for-pages` rejects a literal `/#...` href, so the hrefs go through the helper, and the rule is not suppressed.
- **[A]** Mobile menu button (chosen by the owner): an inline SVG hamburger icon that turns into an X while the menu is open, next to the visible word "Menu". The word is the button's accessible name, and the icon is hidden from assistive technology. It uses the navbar link style (weight 500, `foreground`, `accent` on hover, the 150ms color transition and none for visitors who prefer reduced motion), 12px of side padding and a 44px minimum height. A negative right margin lines it up with the right edge of the page content, like the desktop links. Its padding, gap and icon are in px, so it fits beside the name at a doubled text size.
- **[P]** Mobile menu behavior (implemented and tested in T17): the button has `aria-expanded` and an `aria-controls` that points at the panel (its id comes from `useId`). While the menu is closed the panel is `hidden`, so its links cannot be reached by keyboard or screen reader. Enter and Space open the menu, and clicking the button again closes it. Escape closes it from anywhere on the page and returns focus to the button. Selecting any link in the bar closes it: the section links and the brand. Focus is not moved after a selection, so Tab continues after the section that was jumped to and Shift+Tab goes back to the Menu button. A repeated click on the same link still scrolls. Pressing outside the header, or moving focus outside it (for example Tab after the last link), closes it and leaves focus where it went (2026-12-19). Without JavaScript the button is hidden and a "Menu" link leads to the section links in the footer. No third-party library is used.
- **[P]** Mobile menu panel: a full-width drop-down that opens over the page just under the 64px bar and does not push the page down. It has an opaque `background`, 1px `line` borders at the top and bottom and the section links, each at least 44px high, aligned with the page content. Its height is limited to the space under the bar (`100dvh` minus 4rem) and it scrolls when that is too short, with `scroll-py-2` so a focused link keeps its full focus ring inside the panel.
- **[P]** Mobile menu limits, as tested: tapping blank space inside the bar or the panel does not close it. The open state is kept if the window is widened until the links show inline (the menu is then hidden) and narrowed again.
- **[P]** Anchor targets use `scroll-padding-top: 5rem` (already in `globals.css`) so headings are not hidden under the 64px bar. Checked in T16: every link puts its section at 80px from the top of the viewport, below the bar. The controls in the bar cancel it with `scroll-margin-top: -5rem`: otherwise every Tab into the bar scrolled the page up by about 400px (found and fixed on 2026-12-19).
- **[A]** The link of the section in view is marked in the navbar and the mobile menu (O32, 2026-12-19): `aria-current="location"`, blue and underlined. It is the last section that starts above a line 35% down the window, which is never above the place a link jumps to. At the end of the page it is the section of the address if its start is still on screen, and otherwise the last one. The arithmetic is in `src/lib/activeSection.ts`, with tests, and the measuring in `components/layout/useActiveSection.ts`. The footer and the not-found page mark nothing, and nothing is marked without JavaScript.

## 9. Page sections

**[A]** Sections, in order: 1. Navbar, 2. Hero, 3. About, 4. Skills, 5. Projects, 6. Feature, 7. Education, 8. Contact, 9. Footer. Testimonials are excluded.

| Section | Anchor id | Background | Layout on the 12-column grid | Status |
|---|---|---|---|---|
| Navbar | none | `background` | Full width bar, content inside the container | [A] section, [P] details |
| Hero | `hero` | `background` | A label, the heading, the typed roles, a short introduction, two buttons and the social icons in columns 1 to 8, and the owner's framed photo in columns 9 to 12, from 768px, with soft blue light behind them. Below 768px it is one full-width column. From 1024px it fills the screen under the header, with a scroll hint. Details below the table. | [A] section, photo and responsive layout, [P] other details |
| About | `about` | `surface` with a soft blue glow | From 1024px a profile card in columns 1 to 4 and the text and the numbers in columns 5 to 12. One column below. Details below the table. | [A] section, content and layout (O28), [P] details |
| Skills | `skills` | `background` with a soft blue glow | Six category cards with the skills as badges, in one, two or three columns, and the "Always Learning" panel below them. No levels or bars. Details below the table. | [A] section, content and look (O29), [P] details |
| Projects | `projects` | `surface` with a soft blue glow | A centered heading and text, then one card per project in one or two columns. Details below the table. | [A] section, projects, order and look (O30), [P] details |
| Feature | `feature` | `background` with a soft blue glow | A centered heading and text, six cards in one, two or three columns and an invitation to get in touch. Details below the table. | [A] section, content and highlight (O31), [P] details |
| Education | `education` | `background` with a soft blue glow, like Feature | A centered heading and text, then four parts in two columns from 1024px: the schools beside certifications and training, the languages beside work experience. One column below. Details below the table. | [A] content and layout (O35), [P] details |
| Contact | `contact` | `background` with a soft blue glow | A centered heading, three contact cards beside the message form, and a closing line. Red accent. | [A] section, form delivery (O1) and design (O34), [P] details |
| Footer | none | `footer` | The brand, the same links as the navbar, the social links, the copyright and "Back to top". Built in T25, redesigned in O33. | [A] section, [P] details |

**[A]** Page shell (T15, `38ff47d`): `src/app/page.tsx` renders `<main id="main">` with seven empty `Section` wrappers in the order Hero, About, Skills, Projects, Experience, Education and Contact. Their ids and backgrounds follow the table above, alternating `background` and `surface` and starting with `background`. The wrappers have no headings and no text of their own, and each one is replaced by its section component as that section is built. **[P]** The navbar and footer belong to the root layout (`src/app/layout.tsx`), outside `<main>`.

### Hero

**[A] Implemented and tested (T19).** The structure is in `3204f36` and the content, rotating introduction, social icons and photo are in `a18c0f0`. `src/components/sections/Hero.tsx` is a Server Component that renders `Section id="hero"` on `background`, labelled by its H1 through `aria-labelledby`. It takes the name, the profile links and the CV address from `src/data/profile.ts` and the greeting, roles, buttons and photo from `src/data/hero.ts`. From top to bottom it shows:

1. A label with the specialization, "Full Stack & AI Development" (O36).
2. The H1, "Hello, I am" and the profile name on a line of its own. It is the page's only H1.
3. The typed line of roles.
4. A short introduction (O36).
5. The primary Button "View Projects" (a link to `#projects`) and, beside it, the secondary Button "Download My CV" (the owner moved it from below on 2026-12-19).
6. A "Let's Talk" heading and the social icons.
7. The owner's photo, framed.
8. From 1024px, a "Scroll" hint at the bottom that leads to About.

The buttons and the photo are rendered only when they have content, so an unlabeled button can never appear. "Download My CV" appears once `profile.resumeUrl` has an address, and saves the file as "Abdisa-Waritu-CV.pdf" (a browser does that only for a file on this site). The CV is `public/documents/abdisa-waritu-cv.pdf`, published unchanged at the owner's request on 2026-12-19 (O25). The summary paragraph and the "Contact Me" button were removed at the owner's request on 2026-12-19, and a short introduction was added again on 2026-12-20 (O36).

**[A] Layout and spacing (approved 2026-12-18, O14).**

- From 768px the text sits in columns 1 to 8 (`md:grid-12` with `md:col-span-8`) and the photo in columns 9 to 12 (`md:col-span-4`), centered vertically against the text. Below 768px everything is one full-width column and the photo sits under the text, so reading order and Tab order follow the visual order. The grid starts at 768px because its eleven 24px gaps (in `rem`) are wider than the 320px content area once the visitor enlarges the text size to 150%.
- The gaps are 8px from the H1 to the typed line, 32px from the line to the buttons and 16px between the two buttons. So that they stay on one row down to 320px, their side padding is 16px below 640px and 8px below 360px, where the gap is 8px too. They wrap onto a second row only when they cannot fit, as with enlarged text. There was also a 24px gap above the summary. The owner called these four values "O12". O12 in section 16 is about spacing in non-grid lists such as Experience and Education, so these gaps are recorded as O14, and O12 was decided separately in the Experience task (T23).
- **[P]** The "Let's Talk" heading, which the owner asked for on 2026-12-19, is an H2 in the label style of the section headings (Geist Mono 14px `muted`). It sits 32px below the buttons with the social icons 4px under it, and below 768px the photo sits 32px below the icons.

**[A] Typed introduction (the owner's request of 2026-12-19, O17; the roles and look changed on 2026-12-20, O36).** It replaced the fading phrases of 2026-12-18 and works like the role line of the previous portfolio (abdisawaritu.com): "I'm a", then these roles in order, over and over: "Full Stack AI Developer" (the main identity, shown first), "Software Engineer" and "Computer Engineer". Each role is typed one character at a time, stays about two seconds, is deleted and makes way for the next. The role is bold `accent` with a soft underline, followed by a 2px cursor that fades in and out once a second while the whole role is shown and is steady while typing. The line is `muted` and semibold with tight letter spacing: 20px, 24px from 640px and 30px from 1024px. There is no pause button, because the owner asked for it to be removed. For visitors who prefer reduced motion, and without JavaScript, nothing moves and one sentence lists the three roles.

**[P] How the typed introduction is built (implemented and tested).**

- It is the client component `src/components/ui/TypingText.tsx`. The steps and their timing are a pure function in `src/lib/typing.ts`, tested in `test/typing.test.mjs`, with the Typed.js settings of the previous portfolio: 100ms a character to type and 50ms to delete, each plus up to half as much at random, and a 2000ms hold.
- Invisible copies of every full line sit in the same grid cell, so the line is as tall as the longest one and nothing below it moves while typing.
- The letters still to be typed are in the line too, invisible, and the cursor is a 2px bar that takes no width (with a word joiner between the typed and the untyped letters). So a word is typed where it will stay: it never starts on one line and jumps to the next, and no word is split for lack of room that the whole role has. Checked at 320px with text at 150% and 200%.
- The animation is hidden from assistive technology. A visually hidden sentence with all three roles is read once, and a change is never announced (there is no live region).
- Reduced motion and no JavaScript are handled in CSS (`motion-reduce:` and `noscript:` classes show the sentence and hide the animation), so there is no flash. The timer also stops, and it follows a change of the preference while the page is open.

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


**[A] Enhancement of 2026-12-20 (O36).** The owner asked for a more polished Hero that keeps its two columns, heading, photo, buttons and social links. What changed:

- **Label.** A small pill above the heading: a dot and "Full Stack & AI Development" in the label style, `accent` on `accent-soft` (6.16:1 and 5.78:1), all caps.
- **Heading.** The same words, with tighter letter spacing and the name on its own line.
- **Introduction.** One sentence under the typed line, in `muted`, at most 36rem wide: "I build full-stack web applications and AI-powered features, turning ideas into practical digital solutions for real-world problems." (the owner's own About wording, shortened).
- **Buttons.** The same two buttons with 8px between label and icon: an arrow after "View Projects", which moves right under the pointer, and a download icon before "Download My CV", which moves down. Both rise 2px under the pointer, and the primary one has a soft blue shadow that grows. The icons are left out below 640px so the buttons stay on one row down to 320px.
- **Social icons.** The same four glyphs in 44px square frames with a `line` border, 12px apart. Under the pointer a frame rises 2px, turns `accent` with a soft fill and glows. The footer's round frames are unchanged. The accessible names are unchanged.
- **Photo.** The same file, in a card with a 1px `accent` border at 25%, 24px radius, 8px of inner padding, a soft shadow and a faint blue glow behind it. The picture has 16px radius. Below 768px the card is centered. `sizes`, `loading` and `fetchPriority` are unchanged.
- **Background.** Two soft radial blue lights, at the top left and behind the photo (`hero-glow` in `globals.css`), in both themes. Text over them is at least 5.78:1, measured from pixels because axe cannot check text on a gradient.
- **Height.** From 1024px the section is as tall as the screen under the header, up to 54rem, with its content centered. A "Scroll" link with a chevron at the bottom leads to About; it is hidden below 1024px and does not touch the content.
- **Entrance.** Each part rises 12px and fades in over 0.6s, one after another (60ms apart, the photo from 150ms and 0.8s), all done within 0.95s. They start just above zero opacity, so the browser counts them from the first frame, and they do not keep their last frame. The scroll hint's chevron moves 4px every 1.8s. None of this runs for visitors who prefer reduced motion, who also get no lift under the pointer.
- **Typed roles.** Now "Full Stack AI Developer", "Software Engineer" and "Computer Engineer" (see above).
- **Narrow screens.** Where the screen is narrower than 12rem (a phone with text at 170% or more) the label loses its dot and some padding, so its longest word is not broken.
- **No new dependency.** Three icons were copied from Lucide into `src/components/ui/HeroIcons.tsx`, with its notice.
- **Layout shift.** Nothing on the page moves while the roles are typed. The browser's layout-shift metric does count the moving cursor, about 0.0003 per typed character (the same as the previous version), and the worst five seconds score about 0.014, well under the 0.1 limit.

### About

**[A] Implemented and tested (T20, `93a07f9`; redesigned on 2026-12-19, O28).** `src/components/sections/About.tsx` is a Server Component that renders `Section id="about"` on `surface`, labelled by its own H2. The name and the text come from `src/data/profile.ts`, the title and the numbers from `src/data/about.ts`, and the photo is the Hero's (`src/data/hero.ts`). The text is not copied here. It shows:

1. The H2 "About Me", under a short blue bar.
2. The profile card: the photo in a circle, the name, the title and the Button "Contact Me" (a link to `#contact`). There are no social or CV links in this section.
3. The owner's text, one paragraph per string in `profile.about` (three paragraphs).
4. The H3 "My Journey in Numbers" and four statistic cards.

**[P] How the About section is built (implemented and tested).**

- From 1024px a `lg:grid-12` wrapper puts the card in columns 1 to 4, and the content in columns 5 to 12, both as tall as the taller one, with the statistics level with the card's lower edge, which has 24px more space at its left. Below 1024px it is one column in the order above. The heading is first in the code at every width, so a screen reader hears it before the card. From 768px to 1023px the photo sits beside the name inside the card.
- `electric` (section 3) is the color of "Me", "Numbers", the title, the icons and the decoration. Inside the card `accent` is set to `electric`, so the button and its focus ring match the frame.
- The glow (`electric-glow` in `globals.css`) comes from the left and right edges and fades out before the section's top and bottom. Its width is a share of the section's, so on a phone it stays at the edges. Text over it has at least 4.5:1 contrast in both themes, measured from the pixels, because axe cannot check text on a gradient.
- The photo is the Hero's file, cropped with `object-cover` from the top. It has the Hero's `sizes`, so the browser reuses the copy it already has and downloads nothing more.
- The statistics are a list in four columns, two or one, chosen by a container query in `rem`, so enlarged text gets fewer columns. The icons are hidden from assistive technology.
- The card's photo, the text and the numbers are each rendered only when they have content.
- The section is a named region ("About Me") with one Tab stop, the button. The only movement is a statistic card that rises under the pointer, as in the Skills section.

### Skills

**[A] Implemented and tested (T21, `55382fe`; redesigned on 2026-12-19, O29).** `src/components/sections/Skills.tsx` is a Server Component that renders `Section id="skills"` on `background`, labelled by its own H2, in the style of the About section. The categories, their sentences, the skills and the panel's text come from `src/data/skills.ts`. It shows:

1. The H2 "Technical Skills", under a short blue bar.
2. Six cards in the owner's order: Frontend Development, Backend Development, Database & Data Management, AI & Integrations, Testing & Quality Assurance, and Development Tools & Deployment. Each has an icon, the category as an H3, one sentence and its skills as badges with an icon.
3. The "Always Learning" panel: an icon, an H3 and one sentence.

**[A] Skill content (2026-12-19).** The 42 skills are the list the owner sent with the request. They include everything from the earlier four groups, and there are no levels, ratings, percentages or bars (section 11). One skill moved: the owner's list has Chapa under testing, but it is a payment service, so it is beside Stripe and PayPal. The open points are in O20.

**[P] How the Skills section is built (implemented and tested).**

- The cards are in one, two or three columns with the approved 24px gap, chosen by a container query in `rem`, so enlarged text gets fewer columns. At the default text size there are two columns from 736px and three from 1208px: in a narrower card "Development Tools & Deployment" would need three lines. Six cards fill every row.
- The name, the sentence and the badges of a card are rows of the outer grid (`subgrid`), so they line up across a row of cards. A browser without `subgrid` shows the same cards without that alignment.
- Under the pointer a card rises and glows (section 7). The list item around it stays still, so the card cannot slip away from a pointer at its bottom edge. The effect needs a pointer that can hover, so a tap on a phone does not leave a card raised. Visitors who prefer reduced motion get the new colors at once and no movement.
- The icons are symbols in `public/images/skills/icons.svg`, drawn in the text color with `<use>`. The 34 brand icons come from Simple Icons (CC0 1.0). Each is a trademark of its owner and only names the technology. MySQL shows only the dolphin of its logo, because the lettering cannot be read at this size. The other 15 were drawn for this site. Chapa has a payment card, because Simple Icons has no icon for it.
- The icons are hidden from assistive technology, because the name is always beside them. If the file does not load, the names still show. A test checks that every icon named in the data is in the file.
- Each list of badges is a `<ul>` named by its H3 (`aria-labelledby`), so a screen reader announces "Frontend Development, list, 8 items". The badges are not links or buttons, so the section adds no Tab stop.
- `wrap-anywhere` keeps a long word inside its card at a very large text size, and the H3 moves below its icon when less than 10rem is left beside it.
- No cards are shown while `skills` is empty.

### Projects

**[A] Implemented and tested (T22, `6fc744a`; redesigned on 2026-12-19, O30).** `src/components/sections/Projects.tsx` is a Server Component that renders `Section id="projects"` on `surface`, labelled by its own H2, in the style of the About and Skills sections. The projects and the line below the heading come from `src/data/projects.ts`. It shows:

1. The H2 "Featured Projects", under a short blue bar, with one sentence below it. All three are centered, as in the owner's reference.
2. Five cards of the same size, in the owner's order: AI-Powered Forum Management System, Dinkinesh Event Management System, Apple Store Clone, ChatGPT Clone and Netflix Clone.

**[A] Content (2026-12-19).** A card has a picture, a title, one short sentence, the technologies, a "Code" button and, only when there is an address, a "Live Demo" button. Feature lists, notes and the Weder Strategies project were removed at the owner's request. The addresses live only in `src/data/projects.ts`: the owner's where they gave one, and otherwise those of O22. The open points are in O22.

**[A] Pictures.** The Forum and Dinkinesh show the real home page of their live demo, and the Apple clone the screenshot of the previous portfolio, unchanged. The ChatGPT and Netflix clones show free stock photos from Unsplash by their address, as the owner asked, until there are screenshots. Their alt text says what the photo shows, so it does not pass for the project.

**[P] How the Projects section is built (implemented and tested).**

- The cards are in one or two columns with the approved 24px gap, chosen by a container query in `rem`, so enlarged text gets one column. At the default text size there are two columns from 736px. A last card that is alone in its row is centered.
- The five parts of a card are rows of the outer grid (`subgrid`), so they line up across a row of cards. A browser without `subgrid` shows the same cards without that alignment.
- A sentence has at most 70 characters, which a test checks. So it fits on two lines from 360px, and no text is ever cut off. At the full content width it takes one line.
- Every picture is cropped to 16:9 from the top with `object-cover`, so all have the same size. The frame keeps its place while the picture loads, so nothing moves, and it is a plain blue panel if the picture fails.
- A local picture goes through `next/image` with a `sizes` that follows the card. A picture from another site is loaded by the visitor's browser directly from there (`unoptimized`), with the width, height and format its host offers. Through the image service of Next.js, some of these loads failed on the owner's connection (Node gives up on a connection after 0.25 seconds and Next.js on a picture after 7). So `next.config.ts` needs no list of hosts, and any https address works.
- The buttons have the same width and are side by side while both can be 8.25rem wide (a phone from 360px), and a lone button fills the row. Their side padding is 12px instead of 24px for that. They open in a new tab with `rel="noopener noreferrer"`. The accessible name starts with the visible text, names the project and says that a new tab opens.
- Inside the cards `accent` is set to `electric`, so the buttons and their focus ring match the frame.
- Under the pointer a card rises, glows and enlarges its picture (section 7). As in Skills, the list item around it stays still, a tap on a phone leaves nothing raised, and visitors who prefer reduced motion get the new colors at once and no movement.
- The list of technologies is named "Technologies" for assistive technology. The only focusable elements are the buttons.
- No cards are shown while there are no projects.

### Feature

**[A] Implemented on 2026-12-19 (O31), in place of the Experience section.** `src/components/sections/Features.tsx` is a Server Component that renders `Section id="feature"` on `background` with a soft blue glow, labelled by its own H2. The wording lives in `src/data/features.ts`. It shows:

1. The label "Feature", a short blue bar, the H2 "What Can I Do" and one line of text, all centered.
2. Six cards in this order: AI-Powered Full Stack Applications, Frontend Development, Backend Development, Database Management, REST API Development and Java Desktop Applications. "Web Application Development" and "Problem Solving" of the previous portfolio were left out at the owner's request.
3. The invitation "Have a project in mind? Let's work together." and the button "Contact Me", which leads to the Contact section.

**[A] Content.** The line below the heading, the titles and the descriptions are those of the previous portfolio; two descriptions got a missing final period. The AI card is the main specialization: it is marked "Primary specialization" and highlighted. All cards have the same size.

**[P] How it is built.**

- The cards are in one, two or three columns with the 24px gap, chosen by a container query in `rem`: two from 736px and three from 976px at the default text size. In two or three columns all have the same height, and enlarged text gets fewer columns.
- A title is at most 10em wide, so every title takes two lines at the default text size and the descriptions in a row start at the same height.
- Under the pointer a card rises and glows like a skill card. A blue light also runs around its border (a conic gradient masked to the border, `border-beam` in `globals.css`), a light shows in its top corner and its icon turns a little. Visitors who prefer reduced motion get the new colors only.
- The icons are from Lucide 1.94.0, copied into `FeatureIcons.tsx` with the license notices, so no dependency was added.

### Education

**[A] Built in T24, redesigned on 2026-12-20 (O35).** `src/components/sections/Education.tsx` is a Server Component that renders `section id="education"`, labelled by its H2. It is a short résumé, after the owner's design references: the label "Education", the H2 "My Resume" with "Resume" in red, one line of text (the owner's wording from the previous portfolio, with its typos fixed), and four parts, each an H3 with its cards.

| Part | Data | A card shows |
| --- | --- | --- |
| Academic Background | `education.ts` | Dates, "Ongoing" or "Completed", the degree (H4), the school, the expected graduation or the city, and the relevant courses |
| Certifications & Professional Training | `certifications.ts` | At the top left a credential button: "View Certificate" (opens the viewer) when the entry has a picture of its certificate, the "View Credential" link when it has only a `verificationUrl`, and otherwise a disabled "Credential coming soon"; the program (H4), the institution, the issue date when the certificate has one, a description (one sentence, or three short lines as a list) or "Description coming soon.", "Certificate" or "Training", and "Completed" once confirmed |
| Languages | `profile.languages` | The language (H4) and its level in a badge. Moved here from About |
| Professional Experience | `experience.ts` | Dates or "Dates coming soon", "Ongoing" or "Completed" (from the end date), "Internship" for the internships, the role (H4), the organization, the place and work mode, the first highlight, and the others under "More about this role" |

**[A] Content (O35).** Only confirmed details are shown, and nothing is invented. The two internships are the entries of the earlier Experience section, unchanged (O23); the owner confirmed that ALTA was on site, and had the Dinkenesh role added with the résumé's wording. The CPU entry uses the college's official name and never "B.A.". The owner confirmed that all three programs are completed, and will provide their credentials and descriptions; the dates of the programs and of the Dinkenesh role are not known either. Each missing item shows a labeled placeholder or nothing. The wording lives only in `src/data` and is not copied here.

**[P] How the Education section is built (implemented and tested).**

- From 1024px the four parts are a two-column grid, so the two parts of a row start level; each card is as tall as its content. Below that they are one column in the order of the table, where the language cards sit three in a row if the column is at least 42rem wide and the training cards, whose button needs more room, at 52rem.
- **Look (O37).** The frame and the heading are the Feature section's: the `background` color with the `electric-glow` light, the label in `electric`, the short gradient bar, the H2 with its last word in `electric`, and the line of text in `muted`. The section sets `accent` to `electric` (as the project cards do), so links, buttons and focus rings are blue. Text is `foreground` and `muted`; the school, institution and organization lines are `electric`. Red is a small accent only: the thin line on the top edge of each card and the clock of "Ongoing". The course tags use the badge of the skill and project cards.
- The schools are an ordered list with a round marker beside each card, joined by a blue line, where the column is at least 20rem wide.
- "More about this role" is a native `<details>`: it needs no script, opens with Enter or Space, and its target is 44px tall.
- The credential button is the site's Button: the blue primary link, opening in a new tab, or the disabled `secondary` button with its text in `muted`. All of them name the program and the institution to a screen reader. Without JavaScript "View Certificate" is a link to the original file.
- Where a column is narrow in rem (a small screen with enlarged text) the cards have 8px padding, badges and facts have no icon, and words are hyphenated. At 320px with text at 200% a few long capitalised words can still split; nothing runs off the page.
- A part with no content is left out.

### Contact

**[A] Built in T26 and T27, redesigned on 2026-12-19 (O34).** `src/components/sections/Contact.tsx` is a Server Component on `background`, with the soft blue light of the sections above it, labelled by its own H2. It follows the owner's design reference, in both themes, and its accent is red: the section sets `--color-accent` to `contact`, so its highlighted words, links, field borders and focus rings are red. The rest of the site stays blue.

**[A] Content (O34).** In order: "Get in touch", the H2 "Let's Work Together" and one line of invitation, centered; three cards, "Address", "Call Me" and "Email Me"; the form under "Send Me a Message"; and the line "I'm always open to new opportunities". The wording and the subject choices are in `src/data/contact.ts`. The address, phone number and email come from `src/data/profile.ts`, and each is shown only when it has content. The owner had the social links and the "View résumé" button (T28) taken off this section on 2026-12-19; the Hero keeps both. The phone number is the one on the owner's reference and previous website.

**[P] How the Contact section is built (implemented and tested).**

- Below 768px there is one column, the cards above the form. From 768px the cards take 5 of the 12 columns and the form 7, and from 1024px 4 and 8. Side by side, the three cards share the height of the form.
- A card (`ContactCard`) has a `surface` fill, a thin blue border, a red left edge and a round red icon badge. From 768px a faint large copy of the icon sits in its lower corner. Under the pointer it rises 4px, glows and fills its badge; with reduced motion it only changes color. The phone and email cards are links over their whole area (`tel:` and `mailto:`). Where a card is narrower than 14rem (a small screen with enlarged text) the badge sits above the text.
- The icons are copied from Lucide into `ContactIcons.tsx` with their licence notice, so there is no icon library.
- Tab order: the phone, the email, the five fields and "Send Message".

**[P] Contact form (T27, redesigned in O34).** `src/components/sections/ContactForm.tsx` is a Client Component that adds no dependency. It uses `TextField`, `SelectField`, `TextArea` and the "contact" Button. What the visitor types is never stored on this site.

**[A] Delivery and hosting (O1, resolved 2026-12-18).** The browser sends the message with `fetch` (a POST of form data with an `Accept: application/json` header) to a Formspree form endpoint that the owner creates. Hosting is Vercel. There is no Server Action, no API key and no server code for the form. The endpoint address is public by design, because the browser has to call it, so its variable has the `NEXT_PUBLIC_` prefix: `NEXT_PUBLIC_FORMSPREE_ENDPOINT`. It is never written in the code and never committed: it lives in the Git-ignored `.env.local` for local runs (`.gitignore` excludes `.env*`) and in the Vercel project settings for deployed builds. Next.js writes `NEXT_PUBLIC_` values into the JavaScript at build time, so the variable must be set before `next build`, and changing it needs a new build. Formspree's own settings (where notifications go, spam filtering, allowed domains) are managed in the owner's Formspree account.

**[A] Only Formspree (the owner, 2026-12-20).** The form sends to the endpoint and nowhere else, and never opens the visitor's email app by itself. While the variable is not set, a send fails with the failure message below, which offers the email address, and the build log says why. (For a day, after O34, it opened the email app instead.)

**[P] Fields and validation.** First Name and Last Name side by side (where the form is at least 22rem wide), then Email Address, Subject (a list) and Message, all required, each with a visible label, an icon and a red asterisk that screen readers skip in favor of `required`. `autocomplete` is `given-name`, `family-name` and `email`. The form has `noValidate`, so its own messages replace the browser's pop-ups. Values are trimmed before they are checked and sent. The rules are in `src/lib/contactForm.ts`:

- First and last name: not empty, at most 50 characters each.
- Email: not empty, at most 254 characters, and in the shape something@something.something with no spaces.
- Subject: one of the choices has to be picked.
- Message: not empty, at most 5,000 characters.

**[P] Behavior.**

- A field with no error is not checked while the visitor types. On "Send Message" every field is checked. If any has an error, nothing is sent or opened, each error shows under its field with a warning icon, and focus moves to the first invalid field. An error is checked again as its field is edited.
- With an endpoint, the fields are sent as `firstName`, `lastName`, `email`, `subject` and `message`. Formspree uses `email` as the reply address and `subject` as the notification's subject.
- Sending: the button shows a turning ring and "Sending…" and is `aria-disabled` (not `disabled`, so focus stays on it), the fields cannot be edited and the form has `aria-busy`. A second press is ignored. No answer within 15 seconds counts as a failure.
- Success: "Thank you. Your message was sent." (`role="status"`), and the fields are emptied.
- Failure: "Your message could not be sent. Please try again, or email me at" and the address (`role="alert"`). The visitor's text stays.
- A result message goes away when a field is edited.
- Spam trap: a hidden field named `_gotcha`. If it has a value the form shows the success message and sends nothing.

**[P] Configuration required (owner action, O26).** (1) Create a form in a Formspree account and copy its endpoint address. (2) For local runs, put it in `.env.local` as `NEXT_PUBLIC_FORMSPREE_ENDPOINT=<the endpoint address>`. (3) Add the same variable in the Vercel project settings for the environments that should send, before the build. (4) Send one real message and check that it arrives. The owner created the form and it was set up for local runs on 2026-12-20; the Vercel settings still need the variable.

### Footer

**[A] Built in T25 and redesigned on 2026-12-19 (O33).** `src/components/layout/Footer.tsx` is a Server Component rendered by the root layout (`src/app/layout.tsx`) after the page, so it is outside `<main>` and appears on every route, including the not-found page. It is the page's `contentinfo` landmark. It stays dark in both themes: `footer` fill, `footer-text` text (12.02:1), `footer-muted` for the quieter text and `footer-electric` for the accents, with a 1px gradient line along the top and a faint blue light from the top left. It has 48px of padding above and below, and 64px from 768px.

**[A] Content (O33).** Only confirmed information is shown, in three parts:

- The brand: the logo mark, the name, "Full Stack AI Developer" (`about.role`) and the owner's tagline, "Building modern applications and intelligent digital solutions." (`src/data/footer.ts`).
- "Quick links", the same sections as the navbar, read from `src/data/navigation.ts`, and under "Connect" the four social links the owner confirmed (O15), read from `src/data/profile.ts`. A social icon is shown only when its URL exists, and "Connect" only when at least one does.
- The bottom line: "© {year} Abdisa Waritu. All rights reserved." and a "Back to top" link. The owner had left "All rights reserved" out in T25 and asked for it in the redesign.

**[A] The copyright year (O7, resolved).** The year is read in a function with `"use cache"` and `cacheLife("days")`, the fix in the bundled Next.js docs for `cacheComponents` (`node_modules/next/dist/docs/messages/blocking-prerender-current-time.md`). The page stays prerendered, the year is in the first HTML and no client JavaScript is involved. A running server shows the new year within about a day of New Year. The cache lifetime also sets the lifetime of the prerendered page: the build output lists the routes with "Revalidate 1d, Expire 1w". A host that only serves static files (O1) would need a rebuild in January.

**[P] How the Footer is built (implemented and tested).**

- A `<nav aria-label="Footer">` holds the quick links under an H2, so the page has two navigation landmarks, "Main" and "Footer" (section 8). "Connect" is a second H2. The links are plain anchors with `/#id` hrefs, like the navbar, so they also work from the not-found page. The nav's id, `footer-nav`, is where the mobile menu's link leads without JavaScript.
- A quick link is body size, weight 500, `footer-text`, at least 44px high and wide. Under the pointer it turns white, and a 2px `footer-electric` line grows under its text from the left in 300ms. Keyboard focus draws the same line. `accent` is never used on the footer.
- The social icons reuse `SocialLinkList` with `tone="footer"` (section 7): round 44px targets with a 1px `footer-electric` frame at 30% and a 20px glyph, opening in a new tab. Under the pointer the frame and glyph turn `footer-electric`, the button glows and rises 2px.
- "Back to top" is a 44px pill with the same frame. Under the pointer it glows and rises, its text turns white and its arrow moves up. It leads to `#top`, the id of `<body>`, so it needs no script. The page scrolls there smoothly, or jumps for visitors who prefer reduced motion. With an element of that name the browser also takes the focus off the link, so the next Tab starts at the skip link again. Without it the focus stayed at the bottom, and the next Tab left the page (found in testing).
- For visitors who prefer reduced motion, colors change and the line appears at once, and nothing rises or moves. The effects need a pointer that can hover, so a tap on a phone leaves nothing raised.
- The focus ring on every footer link is the 2px `footer-focus` ring with a 2px offset (9.90:1). The rest of the page keeps the `accent` ring.
- Below 768px everything is one column: brand, quick links, icons and the bottom line, which stacks below 640px. From 768px the brand has a row of its own, with the links (7 of 12 columns) and the icons (5) side by side under it. From 1024px the brand (5), the links (4) and the icons (3) are side by side. The links are in two columns wherever their block is at least 18rem wide (a container query), read down each column: Home to Projects, then Feature to Contact.
- The footer adds twelve tab stops, last on the page: the seven links, the four icons, then "Back to top".

### Not-found page

**[A] Implemented and tested (T37, `2c94339`).** `src/app/not-found.tsx` is shown for any address that does not exist. It replaces the Next.js default, which turned black with white text for visitors whose system prefers a dark color scheme, whatever the site looked like, and had no `<main>`, so the skip link had no target. The owner approved a plain page on 2026-12-18: an H1 "404" and the line "This page could not be found." in `muted`, inside the page container with the section spacing, under the same browser title as before, "404: This page could not be found.". The page has no link or button of its own, because the navbar and footer from the root layout already lead back into the site. Next.js marks it `noindex`, and it has no canonical link (section 11).

## 10. Accessibility

Target: **[P]** WCAG 2.2 Level AA. The requirements below are the checks used for acceptance.

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and a skip-to-content link as the first focus stop. The skip link and the `main` landmark are done (T15), and so are the `header` and the `nav` labelled "Main" (T16). The mobile menu is a disclosure button operated by Enter, Space and Escape (T17). The `footer` landmark (`contentinfo`) with its own `nav` labelled "Footer" is done (T25).
- One `h1` per page, with headings in order.
- Every interactive element is reachable by keyboard and shows the focus ring.
- The link of the section in view has `aria-current="location"` and is underlined as well as blue, so it is not told apart by color alone (O32).
- Text contrast of at least 4.5:1 and interactive boundaries of at least 3:1, in both themes (section 3).
- Touch targets of at least 44px.
- Meaningful images have alt text. Decorative images have an empty `alt`.
- Form fields have visible labels, programmatic error messages and an announced success message.
- The page works at 320px width and at 200% zoom.
- Motion respects `prefers-reduced-motion`.
- **[P]** Text that updates by itself for more than 5 seconds beside other content can be paused (WCAG 2.2.2). Not met for the Hero's typed introduction: it has no pause button, at the owner's request (2026-12-19), so only visitors who ask their system for reduced motion can stop it (section 9).
- `lang="en"` on the `html` element (already set).

## 11. Content rules that constrain the design

- **[A]** No invented content. Anything missing is a clearly labeled placeholder.
- **[A]** Skills are shown as names with an icon, grouped in categories, with no proficiency levels, ratings or bars.
- **[A]** The three spoken languages are shown in the Education section (O35; until 2026-12-20 in About).
- **[A]** Projects show: a picture, the title, one short sentence, technologies, a GitHub link and, only when there is one, a live demo link. No feature lists or notes (O30).
- **[A]** Feature cards show an icon, a title and the previous portfolio's description, and nothing is claimed beyond it (O31).
- **[A]** The professional role is written exactly as "Full-Stack AI Developer" (hyphenated) wherever it appears, including the site title, the meta description and the Hero (O9, resolved). The site title and meta description in `src/app/layout.tsx` use it too (`a231669`).
- **[A]** The Education section includes a certifications and training group (O6, resolved). A completed program with a certificate (Evangadi Tech) is listed as a certification. Training without a certificate is listed as training and is never described as a certification. The three programs shown now are all completed certificates (O35).
- **[A]** A picture of a certificate is shown exactly as the owner supplied it: the file in `public/images/certificates/` is never edited, recompressed or redrawn. The page serves it through the image optimizer (WebP at its full size, 145 KB instead of 1.8 MB, with the small print still legible at 2x zoom) and links the unchanged file. No certificate number, verification address or qualification is ever made up (O38).
- **[A]** Metadata (T34, `05625fd`). The page title, the meta description and the Open Graph title, description, site name (the owner's name) and type "website" all come from `src/lib/site.ts`, so they agree, and they use the role wording from O9. The viewport tag is the one Next.js adds itself (`width=device-width, initial-scale=1`), with no zoom limit. The canonical link and the Open Graph address (`og:url`) are on the home page only (not on the 404 page) and appear only when the site's address is known. The address is read from `SITE_URL` (a full address such as `https://example.com`, set in `.env.local` and in the Vercel project settings) and otherwise from Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (set during Vercel builds, the shortest custom domain or the project's `vercel.app` address). It is never written in the code (O27). A `SITE_URL` that is not a full http(s) address is ignored with a build warning. Since 2026-12-19 there is a 1200x630 share image (`src/app/opengraph-image.jpg`, with its alt text), an "AW" monogram favicon and Apple icon (both proposals, O2), `robots.ts`, `sitemap.ts` and Person structured data on the home page, built from the same content as the page. The sitemap entry, the robots `Sitemap` line and the absolute addresses appear only when the site's address is known. Next.js adds the matching `twitter:` tags itself.
- **[P]** Any other item is labeled a certification only if the owner confirms that a certificate exists. Otherwise it is labeled training.
- **[A]** Placeholders are stored as `null` with a `TODO(content)` comment (the `Pending<T>` type in `src/types/common.ts`). A property that does not apply to an entry is left out instead. The final QA task searches for pending values before release.

## 12. Data model (summary)

**[A]** The types are implemented in `src/types` in task T07 (`665456d`): one file per area, plus `common.ts` and an `index.ts` so they can be imported from `@/types`. **[A]** The static data modules in `src/data` are implemented in task T08 (`cfd2d73`) and task T09 (`4595aff`).

- `profile`: name, role, location, about text, languages, links (GitHub, LinkedIn, Telegram and X), email and the CV address.
- `hero`: the specialization label, the greeting, the typed roles and their "I'm a", the introduction, the primary button, the CV button's label and file name, and the photo (`src/data/hero.ts`). The name, links and CV address come from `profile`.
- `about`: the title in the profile card, and the numbers with their label and icon (`src/data/about.ts`). The name, text and languages come from `profile`, and the photo from `hero`.
- `navigation`: label and section id.
- `skills`: categories, each with an icon, one sentence and its skills (a name and an icon), and the text of the "Always Learning" panel (`src/data/skills.ts`).
- `projects`: slug, title, description, technologies, repository URL, live URL, image and alt text, and the line below the section's heading (`src/data/projects.ts`).
- `features`: title, description, icon and whether it is the main specialization, the line below the heading and the invitation below the cards (`src/data/features.ts`).
- `education`: institution, qualification, dates or expected graduation, status, an optional location, coursework and notes.
- `certifications`: title, issuer, kind (certificate or training), dates, description (a sentence or a list of lines), an optional status, an optional issue date, an optional picture of the certificate and an optional verification URL.
- `experience`: title, organization, optional employment type, dates, location, work mode and highlights.
- `footerTagline`: the short introduction in the footer (`src/data/footer.ts`).
- `contact`: the Contact section's heading, card titles, form wording, subject choices and closing line (`src/data/contact.ts`).

How the types express the rules above:

- Fields whose content is still unresolved are `Pending<T>`, which means `T` or `null`. Fields that may not apply (for example the verification link of a training) are optional and left out.
- An image (`ImageAsset`, used by the Hero photo and the project `image`) is one object holding `src`, `alt`, `width` and `height`, so alt text and the real pixel size are required whenever an image is present. `src` is a path in `public/` or, for a project, an https address.
- Dates use `DateRange` (`"2026"` or `"2026-10"`, with an end of `"present"` for ongoing). Education and certifications use a `period`.
- Skills have no level field. `EmploymentType` is currently only `"Internship"`, and `WorkMode` is `"Hybrid"`, `"On-site"` or `"Remote"`.

Current state of the data modules (`src/data`):

- `navigation.ts` is complete: Home (the Hero), About, Skills, Projects, Feature, Education and Contact, in that order.
- `profile.ts` holds the name, the role (with the exact wording from O9), the location and the four profile links (T19, `a18c0f0`). The about text (three paragraphs) and the three languages were added in T20 (`93a07f9`). The email was set in T26 (see O25) and the phone number on 2026-12-19 (O34). T28 (`192257b`) added `resumeUrl`. The Hero summary was removed on 2026-12-19.
- `hero.ts` is complete (T19, `a18c0f0`): the specialization label, the greeting, the three typed roles, the introduction, the View Projects button, the CV button and the photo (extended on 2026-12-20, O36).
- `about.ts` holds the profile card's title and the four numbers (2026-12-19, O28).
- `skills.ts` holds six groups, with no level field, and the "Always Learning" text (2026-12-19, see O20 and O29).
- `projects.ts` holds the five projects in display order and the line below the heading (2026-12-19, see O22 and O30).
- `features.ts` holds the six features, the line below the heading and the invitation (2026-12-19, see O31).
- `footer.ts` holds the footer's tagline (2026-12-19, see O33).
- `contact.ts` holds the Contact section's wording (2026-12-19, see O34).
- `education.ts` holds three entries and the line below the section's heading, `certifications.ts` three programs and `experience.ts` three roles (O6, O24, O35).
- Every empty collection and every pending profile field carries a `TODO(content)` comment. The real content is added in later content tasks, after the owner approves it.

## 13. File structure

```
docs/                       this specification and the QA records
src/app/                    layout.tsx, page.tsx, not-found.tsx, robots.ts, sitemap.ts, globals.css,
                            favicon.ico, apple-icon.png, opengraph-image.jpg (with .alt.txt)
src/components/layout/      Container, Section, Navbar, NavLinks, useActiveSection, MobileMenu, ThemeToggle, Footer, SkipLink
src/components/sections/    one file per page section, plus ContactForm
src/components/ui/          Button, Tag, ProjectCard, ProfileCard, StatCard, SkillCard, SkillParts, ElectricParts, FeatureCard, FeatureIcons, ContactCard, ContactIcons, ResumeParts, ResumeIcons, EducationCard, CredentialCard, LanguageCard, ExperienceCard, PeriodText, form fields,
                            TypingText, SocialLinkList, SocialIcons
src/data/                   static content modules
src/types/                  shared TypeScript types
src/lib/                    small helpers (period.ts formats dates, contactForm.ts validates the contact form, site.ts holds the site metadata and finds the site address, theme.ts holds the theme's storage key and the script that applies a saved theme, activeSection.ts picks the section whose navbar link is marked)
public/                     images (photo, logo, project screenshots, certificates), documents
test/                       node:test checks
.github/workflows/          ci.yml
```

## 14. Implementation status (2026-12-19)

The records of the browser checks made for each task are in [`QA.md`](QA.md).

| Area | Status |
|---|---|
| Color tokens and base styles | Committed (`9b486a9`). The unused `card` token was removed in T04 (`1fb6fe5`). |
| Site metadata, smooth-scroll attribute, body font | Committed (`b47a8cf`). T34 (`05625fd`) added Open Graph and canonical metadata. |
| Assets (T35) | Done in `166ca47`: the five unused starter images (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) were deleted with the owner's approval (2026-12-18) after a search of the whole repository found no reference to them, and the production build was repeated afterwards. The default Next.js favicon (`src/app/favicon.ico`) was kept on purpose, so no favicon was invented (O2). `public/` now holds the profile photo and the `.gitkeep` files of the empty `documents`, `icons` and `images/projects` folders. |
| Metadata and Open Graph (T34) | Done in `05625fd`, see section 11 and O27. |
| Type scale (`text-h1`, `text-h2`, `text-h3`, `text-label`, body size) | Done in T05 (`a2b4443`). Used so far by Section (`text-h2`, `text-label`), Tag (`text-label`) and the Hero (`text-h1`, `text-h3`, T19). |
| Layout, spacing and radius foundations | Done in T06 (`68c5c41`). Used so far by Container (`page-container`), Section (`section-spacing`), Button and SkipLink (`rounded-button`), Card (`card-padding`, `rounded-card`), Tag (`rounded-tag`) and the form fields (`rounded-field`). The Hero uses `grid-12` from 768px as `md:grid-12` (T19). The alternating section backgrounds are applied by the Section component through its `tone` prop (T11, `d99eb70`). |
| Types (`src/types`) | Done in T07 (`665456d`). T19 (`a18c0f0`) added `HeroContent` and `HeroAction`, `telegram` and `x` in `SocialLinks`, and `width` and `height` in `ImageAsset`. |
| Data modules (`src/data`) | Structure done in T08 (`cfd2d73`: navigation and empty collections) and T09 (`4595aff`: profile identity). T19 (`a18c0f0`) added `hero.ts` and the profile summary and links. T20 (`93a07f9`) added the about text and the languages. T21 (`55382fe`) added the skill groups. T22 (`6fc744a`) added the projects. T23 (`6600aa5`) added the two experience entries. T24 (`b4f7516`) added the education entries and the certifications. T26 (`62f30d3`) set the public email. T28 (`192257b`) updated the summary and added the résumé address. The rest of the content is still pending. On 2026-12-19 the experience entries were replaced by `features.ts`. |
| Layout primitives (`src/components/layout`) | Container done in T10 (`7583645`). Section done in T11 (`d99eb70`). SkipLink done in T15 (`38ff47d`). Navbar done in T16 (`3251064`) and MobileMenu in T17 (`7550b52`), see section 8. Every page section uses Section, which uses Container. |
| UI components (`src/components/ui`) | Button done in T12 (`408f79a`). Tag and Card done in T13 (`e536eff`). TextField and TextArea done in T14 (`a092e67`). RotatingText, SocialLinkList and SocialIcons done in T19 (`a18c0f0`). The Hero uses Button (T19) with the owner's labels, and it was also checked in the browser with temporary test content in `3204f36`. Until 2026-12-19 Card was used by the About languages (T20, `93a07f9`), and Card and Tag by the Skills section (T21, `55382fe`), and they were checked there. ProjectCard (T22, `6fc744a`) uses Button, and until 2026-12-19 also Card and Tag, and was checked in the Projects section. TimelineEntry (T23, `6600aa5`) was made for the Experience section, which the Feature section replaced on 2026-12-19, and was checked there. In T24 (`b4f7516`) it learned to show pending dates, its period text moved into PeriodText, and Education also uses it together with Tag and Card. TextField and TextArea are used by the contact form (T27, `b0f4442`) and were checked there, together with the disabled style of Button and of read-only fields (O13). Card and TimelineEntry were removed on 2026-12-20, when the Education redesign left them unused (O35). |
| Hero section (T19) | Done. The structure is in `3204f36` and the content, rotating introduction, summary, buttons, social icons and photo are in `a18c0f0`, see section 9. |
| About section (T20) | Done in `93a07f9` and redesigned on 2026-12-19 after the owner's reference (O28), see section 9. |
| Skills section (T21) | Done in `55382fe` and redesigned on 2026-12-19 in the style of the About section (O29), see section 9. |
| Skills update (T30) | Done in `76df3f4`, see section 9 and O20. |
| Projects section (T22) | Done in `6fc744a` and redesigned on 2026-12-19 in the style of the About and Skills sections (O30), see section 9. |
| Experience section (T23) | Done in `6600aa5`, and replaced by the Feature section on 2026-12-19 (O31). |
| Feature section and marked link | Done on 2026-12-19, see sections 8 and 9, O31 and O32. |
| Education section (T24) | Done in `b4f7516`, see section 9. |
| Education update (T33) | Done in `93e4a30`, see section 9 and O24. |
| Education redesign (2026-12-20) | Done, see section 9 and O35. It restored the two internships, took the languages from About, and replaced the ALX entry. |
| Education restyle (2026-12-20) | Done, see section 9 and O37. The charcoal and red look became the Feature section's blue style, with red as a small accent. |
| GCI World certificate (2026-12-20) | Done, see sections 7 and 9 and O38. The GCI World entry has its certificate picture, its issue date and a description, and a "View Certificate" viewer. |
| Program descriptions (2026-12-21) | Done, see section 9 and O40. Evangadi and Udacity have three lines each. |
| Domain move preparation (2026-12-21) | Prepared, see O41 and docs/DEPLOYMENT.md. The domain is attached to the Vercel project; the DNS has not been changed. |
| Dark by default (2026-12-20) | Done, see section 3 and O39. A first visit opens dark whatever the system prefers; a saved choice of either theme still wins. |
| Hero enhancement (2026-12-20) | Done, see section 9 and O36. A label, a short introduction, three typed roles, a framed photo, refined buttons and social icons, soft blue light, entrance animations and a scroll hint. |
| Footer (T25) | Done in `76faf36`, redesigned on 2026-12-19 (O33), see section 9. |
| Contact details (T26) | Done in `62f30d3`, see section 9. |
| Contact form (T27) | Done in `b0f4442`, redesigned on 2026-12-19 (O34), see section 9. It sends to the owner's Formspree form (O26). A real test message of 2026-12-20 arrived in the owner's inbox. |
| Profile details (T28) | Done in `192257b`, see sections 9 and 12 and O19 and O25. |
| Not-found page (T37) | Done in `2c94339`, see section 9. |
| README (T36) | Done in `936eec7`: the starter text was replaced with the project's own description, setup, scripts, environment variables, contact form setup, content files, structure, deployment, accessibility and limitations. The claims were checked against the project files. |
| Review fixes (2026-12-19) | The issues found in an assessment of the first build were addressed (see QA.md, "Review fixes"). Still waiting for the owner: the items in section 16. |
| Logo, themes and Hero (2026-12-19) | The logo and name, the "Home" link, the light and dark themes and the Hero changes the owner asked for (sections 3, 8 and 9, and QA.md). The CV was added the same day (O25), the fading phrases became the previous portfolio's typed roles (O17), and the Hero's social icons got a "Let's Talk" heading. |
| `src/app/page.tsx` | Page shell done in T15 (`38ff47d`), see section 9. The starter page and all of its `dark:` classes are gone. The Hero (T19) later added the page's single `h1`. Checked in headless Chrome at 320, 768, 1024 and 1440px: the skip link is the first Tab stop, nothing overflows horizontally and the console has no warnings. The starter SVGs in `public/` were unused and were removed in T35 (`166ca47`). |

## 15. Out of scope

3D effects, particles, skill bars, testimonials, a database and a blog. Also gradients and headline counters, except where section 1 allows them.

## 16. Open decisions

| ID | Decision | Blocks |
|---|---|---|
| O2 | Confirm the branding. On 2026-12-19 the owner supplied a brand sheet, and its mark is now in the navbar. Still proposals: the "AW" monogram favicon and Apple icon, and the share image with the name, role, location and photo. The sheet's app icons could replace the monogram. The sheet also reads "Full Stack Application Developer", while the site uses "Full-Stack AI Developer" (O9). | Favicon, Open Graph image |
| O13 | Style of a disabled button or form field. T27 proposed one (section 7, "Disabled and busy style"): white text on `field` for a primary button, `field` text and a `line` border for a secondary one, a `surface` fill for a read-only field, and a "not allowed" cursor. The owner has not confirmed it. Confirm it or ask for another look. | Disabled and busy controls |
| O20 | Confirm the Skills wording. The owner's list of 2026-12-19 (O29) settled the earlier points (a) to (d). Still open: (e) the six category sentences and the "Always Learning" sentence were written for the redesign, from the owner's list and About text; (f) Chapa is beside Stripe and PayPal, not under testing as in the owner's list. | Skills content (`src/data/skills.ts`) |
| O22 | Finish the project details. (a) The Forum's "Code" button opens the public copy of its code in the Evangadi repository, an earlier version without the administration and moderation pages that the live demo has. The first address given returned 404; if the current code is published, point the button there. (b) The owner gave both Dinkinesh addresses, but they show different versions: the live demo calls itself "ShegerEvent", a name the public code never uses. If the demo's code is published, link to that. (c) The previous portfolio had no link for the Apple clone. Its button opens the folder of that page in the Evangadi repository, recognized by its text and picture. The `appleClone` repository is a group exercise whose main branch has one section of the page. Confirm the choice. (d) The ChatGPT and Netflix clones need a live demo, which the owner will add later, and a screenshot instead of a stock photo. (e) The sentences of the cards and the line below the heading were written for the redesign, from the owner's earlier texts and the projects' code: confirm them. | Projects content (`src/data/projects.ts`) |
| O23 | The Experience section was replaced on 2026-12-19 (O31), and on 2026-12-20 its two entries returned inside Education (O35). The owner then had the Dinkenesh Event Management System role added; its dates are still needed. The published CV words the internships differently ("Full Stack Developer Intern" for both, "Alta Compu Tech", ALTA remote; the owner confirmed on site). Confirm the Experience content. (a) The city of the ALTA internship is missing, so its location is a labeled placeholder that is not shown. (b) The résumé also lists a role on the Dinkenesh project, without dates. It was not added, because the owner listed two internships. (c) The names of the two client websites built at Weder Strategies are not shown on the page until the owner confirms they may be public (the published CV names them, O25). (d) The résumé says the ALTA internship was remote, while the owner's content plan says on-site. On-site (the owner's) is shown, and the résumé bullet about collaborating remotely is left out. (e) Both internships start in October 2026, as the owner gave them, so the periods overlap in that month. (f) The titles and names follow the owner's message, not the résumé ("Full Stack Engineer" against "Full Stack Developer Intern", "ALTA Computec PLC" against "Alta Compu Tech"). (g) Since 2026-12-19 the A-EMS validation counts and the supply chain research point are held back until Weder Strategies approves them. Both are still in the public Git history. (h) Confirm that Weder Strategies allows A-EMS to be named. Since 2026-12-19 it is no longer a project card, but the Experience section describes the work on it. | Experience content, final QA |
| O24 | Partly superseded by O35. Still open: the dates and credential links of the three programs (the descriptions are done, O40), and the dates of the Dinkenesh role. Resolved on 2026-12-20: GCI World and Udacity are completed, and the college is "CPU Business and Information Technology College". Earlier notes: (a) The CPU entry shows a Bachelor of Science in Computer Science, 2024 to 2028, in progress (T33, from the previous website, which the owner told us to use on 2026-12-18), at "CPU Business and Information Technology College" (the name corrected on 2026-12-19 from the résumé and the World Higher Education Database). The résumé says B.A.; confirm the degree type from your documents. (b) The Evangadi Tech certificate shows the program title from the résumé and the issuer "Evangadi Tech Academy" (the owner's wording), with no dates, because the previous website said the program was still going on while the owner says it is completed. Add the dates and, if there is one, a verification link (not rendered yet). (c) ALX AI Career Essentials is shown as training with no year, because the year is on the previous website only. (d) The résumé also lists two other certificates (a data science and AI one from GCI World, and a programming one from Udacity and Five Million Ethiopian Coders). They are not shown, because the owner did not select them. (e) The high school details come from the previous website only, and the owner approved showing them. (f) The stream wording of the university degree comes from the previous website. See also O19. | Education content, final QA |
| O25 | Confirm the Contact content. (a) Resolved on 2026-12-19: the owner approved publishing their CV unchanged. It is `public/documents/abdisa-waritu-cv.pdf`, linked by `profile.resumeUrl`, so the Hero's "Download My CV" is shown (the Contact section's "View résumé" was removed on the owner's request, O34). The page keeps its own wording where the CV differs from it (O23, O24). (b) The email shown is the address of the owner's Git commits, which the owner approved for public display. It is in the page HTML and in the public repository, so spam crawlers can read it. (c) The contact form is shown once the Formspree form is set up (O26). | Contact content |
| O26 | Formspree setup, an owner action that follows from O1. The owner created the form on 2026-12-20, and its address is in `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in the Git-ignored `.env.local`. The owner confirmed that the test message of 2026-12-20 arrived. Still to do: add the same variable in the Vercel project settings before the first build. The address is public by design, but it is not committed. | Contact form in production, final QA |
| O27 | The public address of the site is not known yet, so it is not written anywhere. T34 reads it from `SITE_URL` or from Vercel's production address (section 11), as the owner approved on 2026-12-18. Once the Vercel project exists, check the page source to see that the canonical link shows the expected address, and set `SITE_URL` if a custom domain should win. If abdisawaritu.com moves to this site, keep its `forum` record, and first point the MX record at a name that stays on the current server, because it points at the domain itself today. | Canonical and Open Graph address in production |

### Resolved decisions

Decision IDs are not renumbered, so earlier references stay valid.

| ID | Decision (approved 2026-12-17) | Effect |
|---|---|---|
| O3 | Active-section navigation highlighting is outside the current scope. | The optional task T18 was dropped. Superseded on 2026-12-19 by O32. |
| O4 | Tablet uses the mobile typography sizes until the 1024px desktop breakpoint. | The type size changes once, at 1024px (section 4). Implemented in T05. |
| O5 | Side padding sits outside the 1152px content width. The grid gap is 24px. The tag radius is 6px. | The container is up to 1216px wide at desktop (1152px content plus 2 x 32px padding). Implemented in T06 (section 6). |
| O6 | The Evangadi Tech certificate is listed under Education as a certification. ALX is listed as training, not as a certification. | The Education section has a certifications and training group (sections 9 and 11). Applied in T24 (`b4f7516`). |
| O7 | The copyright year is produced by a function with `"use cache"` and `cacheLife("days")`, and the copyright line is "© {year} Abdisa Waritu" with no other wording (approved 2026-12-18). On 2026-12-19 the owner asked for "All rights reserved." after it (O33). | Applied by the Footer (T25, `76faf36`, section 9). A static-only host (O1) would need a rebuild in January. |
| O8 | Inside a section, the gap between the label and the heading is 8px, the gap between the heading and the content is 32px, and the label color is `muted` (#475569). | Applied by the Section component (section 7). Implemented in T11. Spacing between non-grid list items was split out as O12. |
| O9 | The professional role is written exactly as "Full-Stack AI Developer". | Applies to the site title and the meta description (section 11), applied in `layout.tsx` (`a231669`). One of the Hero's phrases used it too until 2026-12-19, when the previous portfolio's roles replaced them (O17). The About section's card shows the owner's later spelling, "Full Stack AI Developer" (2026-12-19), which the Hero's typed role uses too (2026-12-20, O36). |
| O10 | The projects are shown in this order: AI-Powered Forum Management System, Agentic Event Management System (A-EMS), Dinkenesh Event Management System, AI-Integrated Netflix Clone (renamed "Netflix Clone" on 2026-12-19, see section 9), ChatGPT Clone. All cards are the same size, with no featured project (approved 2026-12-18). | Applied in T22 (`6fc744a`). The projects and their order were replaced on 2026-12-19 (O30). The cards are still the same size. |
| O11 | The Hero shows the owner's professional photo, in columns 9 to 12 (approved 2026-12-18). | Implemented in T19 (`a18c0f0`), see O16 and section 9. |
| O12 | Between items in a non-grid list such as Experience and Education, a 1px `line` rule with 32px above it and 32px below it, and no rule above the first item (approved 2026-12-18, chosen by the owner in T23). | Applied by the Education section until 2026-12-20 (now cards, O35), and until 2026-12-19 by the Experience section (T23, `6600aa5`, section 9) and reused by Education. |
| O14 | The Hero's responsive layout (`md:grid-12`, full width below 768px), its four gaps (8px, 24px, 32px and 16px), its final content, the group of four social icons and the rotating introduction, as an exception to the no-decorative-animation principle (approved 2026-12-18). | Implemented in T19 (`3204f36` and `a18c0f0`). The 24px gap went with the summary on 2026-12-19, and the rotating introduction became the typed one (O17). Details in section 9. |
| O15 | The owner's profile URLs for GitHub, LinkedIn, Telegram and X were provided and confirmed (2026-12-18). Only these four links are shown, and none is invented or copied from the owner's previous portfolio. | Stored in `profile.links`. The GitHub and Telegram pages were loaded and exist. LinkedIn and X cannot be checked automatically, so the owner should open those two links once. |
| O16 | The photo is `public/images/profile/abdisa-waritu.png` with the alt text "Portrait of Abdisa Waritu" (approved 2026-12-18). The owner named a `.jpg` path but supplied a PNG, and it is used as supplied, without conversion. It is not cropped or altered. | Implemented in T19 (`a18c0f0`). The 2.0 MB original is committed and served unchanged, and visitors normally receive the small WebP version that Next.js makes. |
| O17 | The Hero introduction types the previous portfolio's five roles after "I'm a", with its timing and cursor and no pause button, and shows one still sentence to visitors who prefer reduced motion (the owner, 2026-12-19). It replaced three fading phrases with a pause button (approved 2026-12-18). | Implemented on 2026-12-19. Details in section 9. The five roles were replaced by three on 2026-12-20 (O36). |
| O18 | The About text (three paragraphs) and the three spoken languages, English (Professional Working Proficiency), Amharic (Native) and Afaan Oromo (Native), were written and approved by the owner (2026-12-18). | Stored in `profile.about` and `profile.languages` and shown by the About section (T20, `93a07f9`) until 2026-12-20, and since then by the Education section (O35). The text was shortened on 2026-12-19 for the new section, from this text and the text in the owner's reference (O28). The wording is not copied into this document. |
| O28 | The About section follows the owner's design reference of 2026-12-19, in both themes: a profile card with the Hero's photo in a circle, the name, "Full Stack AI Developer" and one "Contact Me" button; "About Me" with three short paragraphs; and "My Journey in Numbers" with 5+ projects, 30+ technologies, 2+ years of experience and 100+ GitHub commits, as the owner gave them. The technologies were 5+ at first; the owner raised the number the same day, because the Skills section names 34 of them, and asked for the hover effect of the Skills cards on the four number cards. No social or CV links. | Implemented on 2026-12-19. Details in section 9. The numbers are in `src/data/about.ts` and are not updated by themselves. |
| O29 | The Skills section follows the owner's request of 2026-12-19, in the style of the About section: the owner's 42 skills in six named categories, an icon for every skill, a short description per category, hover animations and an "Always Learning" panel. No skill or level was added. | Implemented on 2026-12-19, in both themes. Details in section 9. The request mentions a reference image that did not arrive, so the written requirements and the About section were followed. The icons are in the section's blue, not in each brand's colors, so there is one accent color. |
| O30 | The Projects section follows the owner's request and design reference of 2026-12-19, in the style of the About and Skills sections and in both themes: "Featured Projects" and a line of text, centered, and one card per project with a large picture, the title, at most two lines of text, technologies, a GitHub button and a live demo button only where an address exists. The Apple Store Clone replaced the Weder Strategies project. The owner's list had four projects; the same day they asked for the Forum to stay, in first place. | Implemented on 2026-12-19. Details in section 9. Only the layout and the two buttons come from the reference, as the owner asked: its "Featured" labels are not used, and the line of text has its own wording. |
| O31 | The Feature section replaces the Experience section, on the owner's request of 2026-12-19: "What Can I Do" with six of the eight cards of the previous portfolio, the AI card highlighted, Lucide icons and an invitation to get in touch, in both themes. The navbar item is "Feature". | Implemented on 2026-12-19. Details in section 9. The owner's message mentioned an old screenshot and a new design reference, but no images arrived, so the design follows the text and the previous portfolio's live section. |
| O32 | The navbar marks the section in view, which the owner asked for on 2026-12-19 ("active navigation highlighting"). It replaces O3. | Implemented on 2026-12-19. Details in section 8. |
| O33 | The footer follows the owner's request of 2026-12-19: the name, "Full Stack AI Developer" and a tagline; the quick links and the four social links; the year, "All rights reserved." and "Back to top"; dark navy with blue accents in both themes, with hover effects. | Implemented on 2026-12-19. Details in section 9. The message mentioned a screenshot, but none arrived, so the design started from the footer as it was. |
| O34 | The Contact section follows the owner's request and design reference of 2026-12-19: the centered "Let's Work Together" heading, cards for the address, phone and email, a form with first and last name, email, subject and message, and a red accent in both themes. | Implemented on 2026-12-19. Details in section 9. The reference shows a subject list but not its choices: "Project inquiry", "Job opportunity", "General question" and "Other" are proposals. The reference has no social links or résumé button, and the owner had both removed from the section. |
| O35 | The Education section follows the owner's request and design references of 2026-12-20: a two-column résumé with Academic Background, Certifications & Professional Training, Languages and Professional Experience, charcoal and coral red, in both themes (restyled on 2026-12-20, O37). The owner asked to restore the earlier experience entries without a separate Experience section or link, to move the languages from About, to replace ALX with GCI World and the web development entry with the Udacity programming training, and to show a credential button only for a real address. Later that day the owner asked for the Dinkenesh role, and for a placeholder button at the top left of each program and a placeholder description until they provide them. | Implemented on 2026-12-20. Details in section 9. The heading "My Resume" and the line below it are from the previous portfolio. |
| O36 | The Hero follows the owner's request of 2026-12-20: it keeps its two columns, heading, photo, buttons and social links, adds a specialization label and a short introduction, types "Full Stack AI Developer", "Software Engineer" and "Computer Engineer" (the first is the main identity), and gets a framed photo, refined buttons and social icons, soft blue gradients, a light entrance animation and a scroll hint, with the colors and the light and dark themes unchanged. | Implemented on 2026-12-20. Details in section 9. The label wording "Full Stack & AI Development" and the introduction are proposals made from the owner's own About text. The request also asked to verify "all four animated titles" but lists three; three are used. |
| O37 | The Education section is restyled after the owner's request of 2026-12-20: it looked black with too much red text, unlike the other sections. It now has the Feature section's background, heading, cards, borders, typography and text colors, in both themes, and red only as a small accent. Content, credential buttons, layout and behavior are unchanged. | Implemented on 2026-12-20. Details in section 9. The `resume*` color tokens were removed. The `Tag` component, which only Education used, is left unused in `src/components/ui/`. |
| O38 | The GCI World certificate of the owner is shown on its card of 2026-12-20: "Data Science and AI" by GCI World, completed, issued 31 August 2026, with the description printed on it and a "View Certificate" button that opens a viewer with the picture and a link to the unchanged file. The picture is not edited, and nothing is added that the certificate does not carry: there is no certificate number and no verification address. | Implemented on 2026-12-20. Details in sections 7 and 9. The owner supplied the picture and confirmed that it is a copy of their real certificate. The file keeps its embedded Content Credentials (C2PA) metadata, which records that it was made with ChatGPT's image model on 2026-12-20. Still open: replace the picture with the file GCI World issued, if the owner has it. The certificate shows the owner's full name, "Abdisa Waritu Ebiso", which the rest of the site does not. The certificate text says "data science", while the owner's title for the program is "Data Science and AI". |
| O40 | The Evangadi and Udacity programs have a description of exactly three short lines each (the owner, 2026-12-21), shown as a short list of at most 46 characters a line, so each fits one line from 1024px. Evangadi: "Frontend: HTML, CSS, JavaScript and React", "Backend: Node.js, Express.js and MySQL" and "AI-powered apps: a ChatGPT clone and a forum". Udacity: "Programming logic and problem solving", "Code structure and programming best practices" and "Essential coding skills for developers". The GCI World card keeps its sentence. | Implemented on 2026-12-21. **Sources.** Evangadi: the owner's earlier portfolio, which lists the program's tools (HTML, CSS, Bootstrap, JavaScript, React, Node.js, Express.js, MySQL, Git, GitHub, AI-assisted development, real-world projects), and the owner's public Evangadi repository, whose four phases run from HTML, CSS and Bootstrap through JavaScript, Node.js, Express, MySQL and React to the AI-powered ChatGPT clone and forum. Bootstrap, Git and GitHub are left out only for room, and MongoDB, which the résumé names, because nothing in the repository uses it. Udacity: the program's public listing of its "Programming Fundamentals" course (programming logic, problem solving, code structure, best practices, essential coding skills). The listing names no programming language, so none is claimed, and the owner's own syllabus was not available. Still open: the owner should confirm that both match what was taught. |
| O41 | The owner's domain `abdisawaritu.com` moves from the previous website on cPanel hosting to this site on Vercel (the owner, 2026-12-21), with its email and `forum.abdisawaritu.com` staying on the hosting. Three addresses of the previous website (its CV file, `/index.html` and `/service-details.html`) redirect permanently (308) to the new CV, the home page and the Feature section. | Prepared on 2026-12-21: both `abdisawaritu.com` and `www.abdisawaritu.com` are attached to the Vercel project (no DNS was changed), the redirects are in `next.config.ts`, and the steps are in docs/DEPLOYMENT.md. Findings that shaped it: the DNS is on the hosting company's name servers (4 hour TTL); the MX record points at `abdisawaritu.com` itself and `mail` is a CNAME of it, so the apex must not move before email is made independent of it; the SPF record has `+a`; every subdomain already has valid HTTPS; Vercel's HSTS on a custom domain covers that name only. The `www` to apex redirect is set in the Vercel dashboard. Still open: the owner makes the DNS changes. |
| O39 | The site opens in the dark theme (the owner, 2026-12-20: "I want the dark page to be the first"). Both themes stay, the theme button switches between them and the choice is saved. It replaces the part of the 2026-12-19 request that made the page follow the system's light or dark preference. | Implemented on 2026-12-20: `color-scheme` on `<html>` is `dark` unless `data-theme="light"`, the `dark:` variant is on unless the light theme is chosen, the theme button reads "light unless chosen" instead of asking the system, and the `color-scheme` meta tag is `dark`. The colors of both themes are unchanged. It was also the first change pushed to test the GitHub to Vercel connection. |
| O21 | The owner approved using the wording of the résumé for the Forum, A-EMS and DEMS projects, and showing a card with a labeled placeholder ("Details coming soon.") for a project that has no description yet, as in the Netflix and ChatGPT clones (2026-12-18). The only GitHub link shown is the Forum one, kept as the owner gave it (superseded on 2026-12-19, see section 9). | Applied in T22 (`6fc744a`). Superseded on 2026-12-19 by O30: every project has a short sentence, so there is no placeholder any more. |
| O1 | Contact form delivery: a Formspree form endpoint called from the browser, with its address in `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (in `.env.local` and the Vercel project settings, never committed). Hosting: Vercel. Fields: name, email and message, with a hidden spam trap and nothing stored on the site (approved 2026-12-18; the owner chose this over a Server Action with an email provider, and no API key is involved). | Applied by the contact form (T27, `b0f4442`, section 9). The owner still has to create the Formspree form (O26). On Vercel the image optimizer is available and no `next.config.ts` change follows from this decision. The site address for the metadata is O27. |
| O19 | The Hero summary uses the same description as the About text: "Electrical and Computer Engineering student at Addis Ababa University", followed by the focus the Hero already described (approved 2026-12-18). | Applied in `profile.summary` (T28, `192257b`). The owner had the summary removed on 2026-12-19. |
