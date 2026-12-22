# Abdisa Waritu: developer portfolio

A one-page personal portfolio for Abdisa Waritu, a Full-Stack AI Developer based in Addis Ababa, Ethiopia. It has a Hero, About, Skills, Projects, Feature, Education and Contact section, a navbar with the logo and a light or dark theme button, a footer, and a contact form that sends messages through [Formspree](https://formspree.io) once its endpoint is set.

The design, the content rules and the status of every decision are in [`docs/DESIGN.md`](docs/DESIGN.md), and the records of the checks in [`docs/QA.md`](docs/QA.md). It is the specification for this project, so read it before changing the design.

## Technology

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack), with `cacheComponents` and `partialPrefetching` on (see `next.config.ts`)
- React 19 and TypeScript (strict mode)
- Tailwind CSS 4, loaded through `@tailwindcss/turbopack`
- Geist Sans and Geist Mono through `next/font/google`
- ESLint 10 with `eslint-config-next`

There are no other runtime dependencies (`next`, `react` and `react-dom` only), no database and no server code for the contact form.

> Next.js 16 differs from older versions. Before writing framework code, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Getting started

You need Node.js 20.9 or newer (the minimum Next.js 16 supports) and npm. The tests need Node.js 22.18 or newer.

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
| `npm run typecheck` | Generates the route types and type-checks the project |
| `npm test` | Checks the form validation, the date text, the theme script, and the content's links and images |

The GitHub Actions workflow in `.github/workflows/ci.yml` runs lint, the type check, the tests and the build on every push to `main` and every pull request. Before a release, also look at the site at phone, tablet and desktop widths, with the keyboard, and with the contact form.

## Environment variables

Put local values in `.env.local`. Git ignores every `.env*` file, so it is never committed. On Vercel, set the same variables in the project settings.

| Variable | Needed for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | The contact form | The endpoint address of your Formspree form. It is public by design, because the browser calls it, and Next.js writes it into the JavaScript at build time, so set it before `npm run build` and rebuild after changing it. Without it, sending fails with a message that offers the email address. |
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

The form checks the first and last name, the email, the subject and the message in the browser, shows a message for each problem, and shows a success or a failure message after sending. The wording and the subject choices are in `src/data/contact.ts`. Nothing the visitor types is stored on this site.

## Editing the content

All the text on the site lives in `src/data`, and the sections only display it. The CV behind "Download My CV" (Hero) is `public/documents/abdisa-waritu-cv.pdf`, linked by `resumeUrl` in `profile.ts`. To update it, replace that file. The Hero button saves it as the `cvDownload.fileName` in `hero.ts`.

| File | Content |
| --- | --- |
| `profile.ts` | Name, role, location, About text, languages (shown in Education), profile links, email, phone number and CV link |
| `hero.ts` | The specialization label, the greeting, the typed roles, the short introduction, the Hero buttons and the photo (also used in About) |
| `about.ts` | The title in the About section's profile card and the "My Journey in Numbers" figures |
| `skills.ts` | The skill categories with their sentence, icon and skills (no levels), and the "Always Learning" text |
| `projects.ts` | The projects, in display order, and the line below the heading |
| `features.ts` | The six cards of the Feature section, the line below its heading and the invitation below the cards |
| `education.ts`, `certifications.ts`, `experience.ts` | The Education section: its line below the heading and the schools, certifications and training, and work experience. In `certifications.ts`, `certificate` is the picture of a certificate (a file in `public/images/certificates/`, never edited) and `issued` its date; set `description` (one sentence, or a list of three short lines) to replace "Description coming soon.", and `verificationUrl` to turn "Credential coming soon" into "View Credential" |
| `navigation.ts` | The section links shared by the navbar and the footer |
| `footer.ts` | The short introduction under the name in the footer |
| `contact.ts` | The Contact section's heading, card titles, form wording, subject choices and closing line |

Each project in `projects.ts` has these settings:

- `repoUrl` is the address behind the "Code" button, and `liveUrl` the one behind "Live Demo". A button appears once its address is set, so to add a live demo, replace `null` with the address.
- `description` is one sentence of at most 70 characters, so it fits on two lines on a phone.
- `image` is the picture, shown at 16:9 and cropped from the top. To replace it, put a PNG or JPEG in `public/images/projects/` (1280 by 720 pixels or larger is best) and change `src`, `alt`, `width` and `height`. `src` can also be the `https` address of a picture on another site, which the visitor's browser then loads from there. The ChatGPT and Netflix clones do this with free [Unsplash](https://unsplash.com/license) photos until there are screenshots.

`npm test` checks the length of the descriptions and the size of the pictures.

A detail that is still unknown is stored as `null` with a `// TODO(content)` comment, and the page then shows nothing (or a labeled placeholder) instead of invented text. To list what is still missing:

```bash
grep -rn "TODO(content)" src
```

Images go in `public/images/` (the profile photo is in `public/images/profile/`, the logo in `public/images/logo/`, project screenshots in `public/images/projects/`, certificate pictures in `public/images/certificates/` and the skill icons in `public/images/skills/icons.svg`). Each skill in `skills.ts` names the `id` of its icon in that file, and `npm test` reports a name that is not there. The colors of the light and dark themes are in `src/app/globals.css`. The favicon, Apple icon and share image are in `src/app/`.

## Project structure

```
docs/DESIGN.md              the design specification and the list of open decisions
docs/QA.md                  the records of the checks
src/app/                    layout.tsx, page.tsx, not-found.tsx, robots.ts, sitemap.ts, globals.css
                            (design tokens), favicon.ico, apple-icon.png, opengraph-image.jpg
src/components/layout/      Container, Section, Navbar, NavLinks, MobileMenu, ThemeToggle, Footer, SkipLink
src/components/sections/    Hero, About, Skills, Projects, Features, Education, Contact, ContactForm
src/components/ui/          Button, Tag, ProjectCard, ProfileCard, StatCard, SkillCard, SkillParts,
                            ElectricParts, FeatureCard, FeatureIcons, ContactCard, ContactIcons, ResumeParts, ResumeIcons, CertificateViewer,
                            EducationCard, CredentialCard, LanguageCard, ExperienceCard, PeriodText, TextField, SelectField, TextArea, FieldParts,
                            TypingText, SocialLinkList, SocialIcons
src/data/                   the static content modules listed above
src/lib/                    period.ts (date text), contactForm.ts (form validation), site.ts (site metadata),
                            theme.ts (the saved theme), typing.ts (the typed roles),
                            activeSection.ts (the marked navbar link)
src/types/                  shared TypeScript types
public/                     images (profile photo, logo, project screenshots, skill icons) and the CV (documents/)
test/                       node:test checks
.github/workflows/          ci.yml
```

## Deployment

The site is meant to be hosted on Vercel.

1. Import the repository in Vercel.
2. Add the environment variables above before the first build.
3. Deploy, then check the canonical link in the page source, open `/sitemap.xml`, and send one real message through the form.

A static export (`output: 'export'`) is not supported, because the project uses `cacheComponents`. The security headers are set in `next.config.ts`.

### Releasing, and moving abdisawaritu.com to this site

[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) explains how a push becomes a release, how to roll back, and every step to move `abdisawaritu.com` from the previous cPanel website to this site without losing email or the forum. The short version:

- The domain's DNS lives on the hosting company's name servers, and its email is reached through the name `abdisawaritu.com` itself. Make email independent of the website first (a `mail` A record and the MX record on `mail.abdisawaritu.com`), then change only the apex A records and `www`.
- Do not use Vercel's name servers, and keep the `forum` record.
- Set `SITE_URL` to `https://abdisawaritu.com` afterwards and redeploy.
- The previous site's CV link and two pages redirect permanently to the new site (`next.config.ts`).

## Accessibility

The target is WCAG 2.2 Level AA in both the light and the dark theme: a skip link, landmarks, one `h1` and headings in order, visible labels and error messages on the form, a visible focus ring, touch targets of at least 44px, and reduced motion respected (the typed Hero roles become one still sentence, the color transitions are off, and smooth scrolling is used only when motion is allowed). One known exception: the typed roles have no pause button (WCAG 2.2.2), at the owner's request. The details and the checks that were made are in `docs/DESIGN.md`, sections 10 and 14.

## Current limitations

- The contact form cannot send where `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is not set, so add it in Vercel before the first build.
- The ChatGPT and Netflix clones have no live demo yet, and show stock photos instead of screenshots.
- The Forum's "Code" button opens an earlier public copy of its code.
- The favicon and share image are proposals that the owner has not approved yet.
- Some details are not provided or approved yet, such as the ALTA internship city, the certificate links, the other descriptions and dates, the dates of the Dinkenesh role and two Weder Strategies details.
- Every open decision is listed in `docs/DESIGN.md`, section 16.
