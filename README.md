# Abdisa Waritu: developer portfolio

A one-page personal portfolio for Abdisa Waritu, a Full-Stack AI Developer based in Addis Ababa, Ethiopia. It has a Hero, About, Skills, Projects, Experience, Education and Contact section, a navbar and a footer, and a contact form that sends messages through [Formspree](https://formspree.io).

The design, the content rules and the status of every decision are in [`docs/DESIGN.md`](docs/DESIGN.md). It is the specification for this project, so read it before changing the design.

## Technology

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack), with `cacheComponents` and `partialPrefetching` on (see `next.config.ts`)
- React 19 and TypeScript (strict mode)
- Tailwind CSS 4, loaded through `@tailwindcss/turbopack`
- Geist Sans and Geist Mono through `next/font/google`
- ESLint 10 with `eslint-config-next`

There are no other runtime dependencies (`next`, `react` and `react-dom` only), no database and no server code for the contact form.

> Next.js 16 differs from older versions. Before writing framework code, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

You need Node.js 20.9 or newer (the minimum Next.js 16 supports) and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The page reloads when you save a file.

The fonts are downloaded from Google Fonts the first time you run the development server or a build, so that step needs an internet connection.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Makes the production build (the type check runs as part of it) |
| `npm run start` | Serves the production build. Run `npm run build` first |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Type-checks the project without building it (there is no npm script for it) |

The project has no automated test suite. Before a release, run lint, the type check and a production build, then look at the site at phone, tablet and desktop widths, with the keyboard, and with the contact form.

## Environment variables

Put local values in `.env.local`. Git ignores every `.env*` file, so it is never committed. On Vercel, set the same variables in the project settings.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | The contact form | The endpoint address of your Formspree form. It is public by design, because the browser calls it, and Next.js writes it into the JavaScript at build time, so set it before `npm run build` and rebuild after changing it. Without it, the form shows its failure message when someone sends. |
| `SITE_URL` | The canonical link and the Open Graph address | Optional. A full address such as `https://example.com`, for a custom domain. If it is missing, Vercel's production address (`VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets during its builds) is used. If neither is known, the canonical link and the absolute Open Graph address are left out. The site address is never written in the code. |

Example `.env.local` (use your own values):

```bash
NEXT_PUBLIC_FORMSPREE_ENDPOINT=<your Formspree form endpoint>
SITE_URL=https://example.com
```

### Setting up the contact form

1. Create a form in a Formspree account and copy its endpoint address.
2. Put it in `.env.local` as `NEXT_PUBLIC_FORMSPREE_ENDPOINT` to try it locally.
3. Add the same variable in the Vercel project settings, before the build.
4. Send one real message and check that it arrives.

The form checks the name, the email and the message in the browser, shows a message for each problem, and shows a success or a failure message after sending. Nothing the visitor types is stored on this site.

## Editing the content

All the text on the site lives in `src/data`, and the sections only display it.

| File | Content |
| --- | --- |
| `profile.ts` | Name, role, location, Hero summary, About text, languages, profile links, email and résumé link |
| `hero.ts` | The rotating introduction phrases, the two Hero buttons and the photo |
| `skills.ts` | Skill categories and skill names (names only, no levels) |
| `projects.ts` | The projects, in display order |
| `experience.ts` | Experience entries |
| `education.ts`, `certifications.ts` | Education entries, certifications and training |
| `navigation.ts` | The section links shared by the navbar and the footer |

A detail that is still unknown is stored as `null` with a `// TODO(content)` comment, and the page then shows nothing (or a labeled placeholder) instead of invented text. To list what is still missing:

```bash
grep -rn "TODO(content)" src
```

Images go in `public/images/` (the profile photo is in `public/images/profile/`).

## Project structure

```
docs/DESIGN.md              the design specification and the list of open decisions
src/app/                    layout.tsx, page.tsx, not-found.tsx, globals.css (design tokens), favicon.ico
src/components/layout/      Container, Section, Navbar, MobileMenu, Footer, SkipLink
src/components/sections/    Hero, About, Skills, Projects, Experience, Education, Contact, ContactForm
src/components/ui/          Button, Tag, Card, ProjectCard, TimelineEntry, PeriodText,
                            TextField, TextArea, FieldParts, RotatingText, SocialLinkList, SocialIcons
src/data/                   the static content modules listed above
src/lib/                    period.ts (date text), contactForm.ts (form validation), site.ts (site metadata)
src/types/                  shared TypeScript types
public/                     images (profile photo), plus empty documents, icons and project image folders
```

## Deployment

The site is meant to be hosted on Vercel. Import the repository in Vercel, add the environment variables above, and deploy. A static export (`output: 'export'`) is not supported, because the project uses `cacheComponents`.

## Accessibility

The target is WCAG 2.2 Level AA: a skip link, landmarks, one `h1` and headings in order, visible labels and error messages on the form, a visible focus ring, touch targets of at least 44px, and reduced motion respected (the rotating Hero text is shown as stacked lines without animation, the color transitions are off, and smooth scrolling is used only when motion is allowed). The details and the checks that were made are in `docs/DESIGN.md`, sections 10 and 14.

## Current limitations

- The favicon is still the default Next.js one, and shared links have no preview image.
- Some project details, images and links, the ALTA internship city and a few dates are not provided yet. They show as placeholders or are left out.
- The résumé button opens an older résumé PDF hosted on the owner's previous website.
- The Forum project's GitHub button leads to a "not found" page until that repository is made public or the address is corrected.
- With the text size at 200% on a 320px screen, the Menu button and the Hero's pause button reach past the edge. Enlarging only the text on wider screens can do the same to the navbar links. Page zoom at 200% fits.
- Every open decision is listed in `docs/DESIGN.md`, section 16.
