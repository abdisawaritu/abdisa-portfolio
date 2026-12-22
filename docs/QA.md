# Quality checks

The checks made for each task of the design specification ([`DESIGN.md`](DESIGN.md)), moved here from its section 14 so the specification stays readable. Newer rounds are added at the end.

## First build (2026-12-18)

| Area | Record |
|---|---|
| Metadata checks (T34) | Checked in `05625fd` by building the production site in six environments and reading the prerendered HTML: (A) no variables: title, description, viewport, the Open Graph title, description, site name and type, and the `twitter:` summary tags, with no canonical link and no `og:url`; (B) `SITE_URL` only (a test value that is not the owner's domain): the canonical link and `og:url` use it; (C) only Vercel's variable (simulated with a test host): the canonical link and `og:url` use `https://` plus that host; (D) both: `SITE_URL` wins; (E) an invalid `SITE_URL` with the Vercel variable: a build warning, then the Vercel address is used; (F) an invalid `SITE_URL` alone: a build warning and no canonical link. The 404 page has no canonical link and keeps `noindex`. Test values were passed in the shell only and never written to a file. Not tested: a real Vercel build (the Vercel variable is simulated), and how Facebook, LinkedIn or X render a shared link, which needs a public address. |
| Navbar checks (T16) | Checked in headless Chrome at 320, 767, 768, 1024 and 1440px, 89 checks: sticky 64px bar, the links switch at exactly 768px, real clicks on all six links, the brand click and a repeated click on the same link all land correctly (section 80px from the top, below the bar), Tab order is skip link, brand, then the six links with a 2px focus ring inside the bar, and the console has no warnings. |
| Mobile menu checks (T17) | Checked in headless Chrome at 320, 375, 767, 768 and 1024px and in a 320x300px viewport, 47 checks: the button shows below 768px and the inline links from 768px, `aria-expanded` and `aria-controls` are correct and the closed panel is not exposed, mouse and keyboard-only opening, Tab through the six links with a 2px focus ring, Escape from a link, from the button and from the page body returns focus to the button, selecting a section by mouse or keyboard closes the menu and lands it 80px below the bar, the brand closes the menu, the panel scrolls on a short screen with the last link's focus ring fully visible, reduced motion, the not-found page, and a clean console. |
| Hero checks (T19, structure) | Checked in `3204f36` in headless Chrome at 320, 767, 768, 1024 and 1440px plus a 640px 200% zoom case, 198 checks, using temporary test routes (deleted, never committed) for the summary and button states: one `h1`; type sizes, weights and colors; the 8, 24, 32 and 16px gaps; the text column equals columns 1 to 8 from 768px and the full width below; the section is labelled by the H1; the summary and each button appear only with content; long button labels wrap; no horizontal overflow at the default size, at 150% text size at 320px and at 200% zoom; Tab order and focus rings; hover states; reduced motion; a clean console. |
| Hero checks (T19, final) | Checked in `a18c0f0` in headless Chrome against the production build (`next start`), 298 checks in two scripts. Layout and content (247) at 320, 375, 767, 768, 1024, 1280 and 1440px, plus a 640px 200% zoom case and 150% text size at 320px: all the gaps, the columns (text 1 to 8, photo 9 to 12, centered), the photo below the text on mobile, the photo's rendered and delivered aspect ratio, no cropping, no layout shift (score 0), the delivered image format and size at 1x and 2x, the original file served unchanged, the exact summary, phrases, buttons and four URLs, every social link's attributes and name, a real click on each opening one new tab at the right URL while the page stays put, the accessibility tree (each phrase exposed once, one heading, named links and buttons), the Tab order (skip link, brand, navigation, pause, both buttons, four icons) with a 2px focus ring on every stop, Enter and click on both buttons, and hover states. Rotation and reduced motion (51): the phrases change in order every 3.50 seconds (3494 to 3507 ms) with a fade of about 450 to 495 ms, exactly one phrase is fully visible between changes, nothing in the layout changes at all while it rotates, pause and play by mouse, Space and Enter with focus kept on the button, no change for 9 seconds while paused, rotation resumes after about 3.5 seconds, and with reduced motion all three phrases are stacked from the first paint, the button is hidden, nothing rotates and the Tab order has no pause stop, including when the preference is switched while the page is open. The console had no warnings, errors or failed requests. Testing notes: in headless Chrome, clear the device-metrics override after a 2x emulation step, or the next 1x loads keep choosing the 2x image and log a false preload warning. Observed limit: forcing only the text size to 200%, with no zoom, overflows the navbar at 320, 768 and 1024px, because its breakpoints follow the viewport width. |
| About checks (T20) | Checked in `93a07f9` in headless Chrome against the production build (`next start`), 263 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order, the section labelled by its H2, one H1 and the heading order H1, H2, H3; the label, H2 and H3 sizes and weights; the surface background and the 64, 80 and 96px section padding; the 8px label gap and 32px heading gap; the text column equal to columns 1 to 8 from 768px and the full width below; the exact approved paragraphs and the exact language names and levels; the 24px, 48px and 16px gaps; the card fill, border, radius, padding and no elevation; text contrast of at least 4.5:1; one column of cards below 1024px and three equal columns from 1024px, each card aligned to the text column; no horizontal overflow and no clipped text; the accessibility tree (a named region, headings in order, three terms and three definitions, each paragraph exposed once); no focusable element in the section and no new Tab stop; the About link in the navbar at 1280px and in the mobile menu at 375px both land the section 80px below the bar and the menu closes; nothing animated, also with reduced motion; layout shift 0; a clean console and no failed requests. The first run found two real defects, fixed before the commit (see section 9): the cards overflowed at 768px and a long word overflowed at 200% text size at 320px. Observed limit, as for the Hero: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Skills update checks (T30) | Checked in `76df3f4` in headless Chrome against the production build (`next start`), 125 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: exactly four cards in the intended order with the exact category names and every skill in order, and no "AI Integration" group; one column below 768px, two from 768px (two rows) and three from 1024px (a row of three and one card), the 24px gaps, equal card heights in a row, card width equal to the column width, the card style, 16px from the H3 to the tags, every tag inside its card and on one line, each tag list labelled by its H3, no links or buttons in the section, no overflow; the heading count (23 in all: 1 H1, 6 H2 and 16 H3, one H3 fewer than before); the four named lists in the accessibility tree; 150% and 200% text size at 320px and 200% zoom (640px, one column). Findings: no page defect; one test-script expectation was wrong (640px is below the 768px breakpoint, so one column). From 1024px the fourth card sits alone in a second row, which is the approved left-aligned grid. |
| Skills checks (T21) | Checked in `55382fe` in headless Chrome against the production build (`next start`), 256 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order, the section labelled by its H2 and the heading order (H1, H2, H3, then H2 and five H3); the label and heading styles, the white `background` between two `surface` sections, the section padding and the 8px and 32px gaps; one, two and three columns with a 24px gap, each card exactly 6 or 4 of the 12 columns wide, left-aligned rows, equal heights in a row and the data order; the card fill, border, radius and padding with no elevation; the H3 styles; each tag list named by its category; the exact skills in the exact order; the tag font, colors, radius and padding, 8px between tags and contrast of at least 4.5:1; tags that are not interactive; no percentage, bar, meter or icon; no placeholder text; no horizontal overflow and tags inside their cards; the accessibility tree (a named region, heading levels, five named lists, each skill exposed once); no focusable element and no new Tab stop; the Skills link in the navbar at 1280px and in the mobile menu at 375px both land the section 80px below the bar; nothing animated, also with reduced motion; layout shift 0; a clean console and no failed requests. The first run found one real defect, fixed before the commit: at 200% text size at 320px the tags overflowed their cards by up to 43px, because a word cannot shrink below its own width and `break-words` does not lower that minimum. The cards now use `wrap-anywhere`. The same observed limit as for the Hero and About applies to the navbar: forcing only the text size to 200% overflows it at 320px (T16 and T17). |
| Projects checks (T22) | Checked in `6fc744a` in headless Chrome against the production build (`next start`), 248 checks on the real page, none failed, plus 69 checks of the image path with a temporary test route and two generated test pictures that were deleted and never committed. Real page, at 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, then five H3 titles); the label, heading and background (a `surface` section between two white ones), the section padding and the 8px and 32px gaps; one column below 1024px and two from 1024px with a 24px gap, each card exactly 12 or 6 columns wide, rows of 2, 2 and 1 in the O10 order, a lone last card on the left and equal heights in a row; the card fill, border, radius, padding and flat look; the exact descriptions, tags and feature lists; the placeholder shown exactly twice and no other placeholder text; the two Forum links with the owner's URLs, `target` and `rel`, the full accessible names that start with the visible text, the primary and secondary button looks, 44px heights and 16px between them; no link row on the other cards; Tab order (the two links, after the Hero icons, and nothing else in Projects) with a 2px accent focus ring; hover states; a real click on each link opens exactly one new tab at the right URL while the page stays; the navbar, mobile menu and Hero "View Projects" links land the section 80px below the bar; the accessibility tree (a named region, headings, three lists named "Technologies" and three named "Key features", each text exposed once); no horizontal overflow; nothing animated apart from the buttons' color change, which stops with reduced motion; layout shift 0; a clean console and no failed requests. Image path (temporary fixture, 6 widths and 200% text): alt text, lazy loading, width and height attributes, `sizes` and `srcset`; the image fills the card's content width and keeps its exact aspect ratio (never cropped); 8px radius; 24px to the title; the optimizer candidate is large enough for the displayed size and not wasteful; links aligned at the bottom across cards of different heights; zero layout shift. Findings: only test-script bugs (the browser's accessibility list is breadth-first, and a resized image rounds its ratio). No page defect was found. Observed limit, as for the Hero, About and Skills: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Experience checks (T23) | Checked in `6600aa5` in headless Chrome against the production build (`next start`), 274 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, then two H3 titles); the label, the H2 and the background (a white section between two `surface` ones), the section padding and the 8px and 32px gaps; the ordered list; the O12 spacing (no rule above the first entry, a 1px `line` rule above the second, 32px on each side of it); the grid (period in columns 1 to 3, details in columns 4 to 12, baseline aligned) and, below 768px, the period 8px above the details; the `<time>` values, the hidden dash and the screen-reader-only "to"; the title, organization, muted line and highlight styles and gaps; the exact texts, with no client names, no "Remote" and no placeholder text shown; no focusable element and no animation inside the section; layout shift 0; the other sections unchanged; the accessibility tree; Tab order; the navbar, mobile menu and Hero links landing the section 80px below the bar; reduced motion. Findings: one real defect, fixed before the commit. At 200% text size at 320px the single word "experience" in the shared Section H2 (56px) was 296px wide inside a 241px column and made the page 23px wider than the screen. A first guess (long words in the details) did not fix it, a debug run found the H2, and `wrap-anywhere` was added to the H2 (the same fix is in the details). After the fix the earlier scripts for About, Skills and Projects were run again: every layout, spacing and overflow check passed, and the only failures were old page-wide expectations (the number of H2 and H3 headings, the heading list, the three empty sections, and the tags that the Projects cards repeat) that the new sections change on purpose. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Education update checks (T33) | Checked in `93e4a30` in headless Chrome against the production build (`next start`), 94 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: the three entries in order with the exact qualification names; the CPU institution line (weight 500, `foreground`) and the status line "In progress · Expected graduation 2028" in `muted`; the period label "2024 – 2028" with the two `<time>` values and the screen-reader-only "to", in the same Geist Mono 14px `muted` style as the other entries; no coursework tags and no wording from the résumé version ("B.A.", "Information"); the Addis Ababa University and high school entries unchanged; the O12 spacing; the label in columns 1 to 3 and the details from column 4 from 768px and aligned to the heading's baseline exactly like the university entry, and stacked 8px apart below 768px; no overflow; no links or buttons; the heading count; the heading in the accessibility tree; 150% and 200% text size at 320px and 200% zoom (640px). Findings: no page defect; two test-script mistakes (an arbitrary baseline tolerance, replaced by a comparison with the university entry). |
| Education checks (T24) | Checked in `b4f7516` in headless Chrome against the production build (`next start`), 324 checks on the real page, none failed, plus 6 checks of the credential period with a temporary test date that was removed and never committed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the section order and the heading order (H2, three H3 entries, the H3 group); the label, the H2 and the background (a `surface` section between two white ones), the section padding and the 8px and 32px gaps; the ordered list; the O12 spacing (no rule above the first entry, a rule with 32px on each side between the others); the grid (period in columns 1 to 3, details in columns 4 to 12, baseline aligned, and for the entry without dates no label and the details still in columns 4 to 12; below 768px the label 8px above the details); the exact `<time>` values, the hidden dash and the screen-reader-only "to"; the title, institution, meta line and coursework styles and gaps; the nine courses as Tags (colors, mono 14px, 6px radius, 4.5:1) inside the details column; the group (48px below the last entry, one column below 768px and two from 768px, 24px gap, equal heights, flat Cards with the exact texts); that ALX never appears with the words certificate or certification and that no CPU degree type, date, or unconfirmed credential is shown; no focusable element and no animation inside the section; layout shift 0; the other sections unchanged; the accessibility tree (named region, heading levels, the course list named "Relevant coursework", each course exposed once, dates and "to" exposed); Tab order; the navbar and mobile menu links landing the section 80px below the bar; reduced motion. The credential period (mono 14px, `muted`, 4px under the meta line, `<time>` values, "Present" for an ongoing end) was checked at 375 and 1280px. TimelineEntry is shared, so the Experience checks (T23) were run again: 260 of 274 pass, and the 14 that fail are old expectations that the new section changes on purpose (the heading list that ended after the job titles, and "Education is still empty", at 7 widths each). Findings: no page defect. Harness notes: the browser served a stale page after a rebuild once, and `innerText` includes the screen-reader-only "to". Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Footer checks (T25) | Checked in `76faf36` in headless Chrome against the production build (`next start`), 143 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: one `<footer>`, a direct child of `<body>` right after `<main>`; the fill, text color and contrast, 48px padding, footer at the end of the page; the nav labelled "Footer" with the six links in the navbar's order and the `/#id` hrefs; link style, 44px targets, no underline at rest, the 150ms transition; the four social links in order with the owner's URLs, `target` and `rel`, 44px targets, 24px glyphs hidden from assistive technology, `footer-text` color; the exact copyright text with no "All rights reserved"; the year already present in the raw server HTML; stacked layout below 1024px (16px and 32px gaps) and one row from 1024px (links left, icons right, centered), with the first link's text, the first icon's glyph and the last icon's glyph lined up with the content edges; no horizontal overflow; exactly ten tab stops, last on the page, in order, each with the 2px `footer-focus` ring (the rest of the page keeps the `accent` ring); hover states (white, underline) and the return to rest; the Hero icons unchanged; footer links landing a section 80px below the bar, including from the 404 page back to the home page; a real click on the GitHub icon opening exactly one new tab at the right URL while the page stays; the accessibility tree (one `contentinfo`, navigations "Main" and "Footer", full link names, the copyright as text); the footer at the end of the 404 page; reduced motion (no transition on any footer link); the rest of the page unchanged; layout shift 0; a clean console and no failed requests. Findings: one real defect, fixed before the commit. At 768px the six links and four icons did not fit in one row, so the last icon wrapped onto a second row and "Contact" wrapped too. The row now starts at 1024px and the icons cannot wrap. The other failures were test-script mistakes (a miscounted heading total, a truncated name, a 404 page that is a full screen tall, a click outside the viewport, and a color read in the middle of its 150ms transition). Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17), not the footer. |
| Contact checks (T26) | Checked in `62f30d3` in headless Chrome against the production build (`next start`), 160 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px, at 200% zoom (640px) and at 150% and 200% text size at 320px: the heading order (H2 last, after the Education group, 24 headings in all); the label, the H2, the white background after the `surface` Education section with the footer right after it, the section padding and the 8px and 32px gaps; the grid (details in columns 1 to 5 from 768px with columns 6 to 12 empty, one full-width column below); the exact intro and no availability claims; the description list (Email, Location, Profiles in order, weight 500 terms, 32px, 24px and 4px gaps); the email as a single `mailto:` link to the approved address in the same tab, `accent` at 4.5:1 or better, no underline at rest, 44px target, text 4px under its term; the exact location in `muted`; the four icons in order with the owner's URLs, new tab, `rel`, 44px targets and 24px glyphs in the default tone; alignment with the content's left edge; no form, input or button; no placeholder text, no résumé link and no phone number; no overflow; nothing animated at rest; layout shift 0; the other sections and the footer unchanged; the address and the intro already in the raw server HTML; Tab order (the five new stops, then the footer's ten) with the 2px `accent` ring and the email underlined on focus; hover (email underlined, icons `accent`); the navbar, mobile menu, Hero and footer links landing the section 80px below the bar; the accessibility tree (named region, level 2 heading, the email exposed once, each profile link name three times, the terms Email, Location and Profiles); reduced motion. Findings: no page defect. One visual polish before the commit: the email's 44px box left 8px of extra space above its text compared with the location, so the box was pulled in with `-my-2`. One test-script mistake: a footer link was clicked before it was scrolled into view. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the navbar at 320px (T16 and T17). |
| Contact form checks (T27) | Checked in `b0f4442` in headless Chrome against the production build (`next start`), with a local stand-in server in place of Formspree (never committed, and not Formspree itself). Layout and structure, 131 checks: at 320, 375, 767, 768, 1024, 1280 and 1440px no overflow; details in columns 1 to 5 and the form in columns 6 to 12 from 768px, one column with the form 48px below the details under 768px; three fields in order, 44px minimum heights, 24px gaps; the form landmark named "Send me a message", labels, `required`, `autocomplete`, `noValidate`, `method` and `action`; the spam trap not displayed, not focusable, not in the accessibility tree; Tab order and the 2px ring; heading count unchanged. Behavior, 78 checks: empty submit (three errors, `aria-invalid`, `aria-describedby`, focus on the first field, nothing sent); errors cleared and re-checked while typing; invalid and edge values (bad addresses, spaces only, 101 and 5,001 characters) and the valid limits (100 and 5,000); a slow valid send (button text, `aria-disabled` without `disabled`, `aria-busy`, read-only fields, status text, no hover color change, a second click and Enter ignored, one request only); the request (POST, `Accept: application/json`, form data, trimmed values, no spam-trap value); success (text, color, fields emptied, focus kept); a 500 answer, then a retry that works; a 422 answer; the filled spam trap (success shown, nothing sent); no network, then back online; a request with no answer failing after 15 seconds; keyboard use (Tab, typing, Space on the button, Enter in a field, Enter in the message adding a line); the disabled style on the form button and on copies of the secondary and native `disabled` buttons made in the browser; 150% and 200% text size at 320px and 200% zoom; a clean console apart from the expected failed requests. Not configured (build without the variable), 6 checks: no `action`, a failure message that points to the email, text kept, no request, no navigation. A 6-check regression of the Hero and project buttons (rest and hover colors) after the shared Button change. 221 checks in all, none failed. The layout script was repeated on the final unconfigured build and passed 130 of 131, the one difference being the expected `action`. Findings: one defect before the commit (the spam trap was the last child of the spaced group, so the message field kept a 24px margin and the button sat 48px away; the trap moved out of the group). Harness mistakes: a leftover browser tab retrying a development-server connection, and a selector that started the Tab test one link early. Observed limit, as for the earlier sections: forcing only the text size to 200% overflows the page at 320px because of the navbar's Menu button and the Hero's pause button (T16, T17, T19); the Contact section itself fits. Not tested: a real Formspree send, real screen-reader speech (the live regions were checked in the page, not heard), Safari and Firefox. |
| Profile details checks (T28) | Checked in `192257b` in headless Chrome against the production build (`next start`), 115 checks, none failed. At 320, 375, 767, 768, 1024, 1280 and 1440px: the Hero summary is the approved text and the old text is gone, keeps its body-size `foreground` style, stays inside the content area and clear of the photo and the buttons, and nothing overflows; the résumé button exists once and has the secondary style (`field` border, `foreground` text, 8px radius, 44px), the PDF address, a new tab, `rel`, the full accessible name, 32px under the list and a place inside the details column, and the form is still in columns 6 to 12 (or 48px below on narrow screens). At 1280px: the tab order (email, four icons, résumé, the three fields, Send message), the 2px `accent` ring on the button, the hover colors, the accessibility tree (one résumé link with its full name), and a click that opens the PDF in a new tab. At 150% and 200% text size at 320px and at 200% zoom (640px): no overflow. The PDF address answers with HTTP 200 and a one-page PDF. Findings: no page defect; two test-script mistakes (from 768px the details column stretches to the form's height, and two expected strings were cut at the wrong length). Not tested: how each browser's PDF viewer shows the file. |
| Final QA (T37) | Done on 2026-12-18, in headless Chrome against the production build (`next start`). Page structure, names, contrast and layout at 320, 375, 767, 768, 1024, 1280 and 1440px: 127 of 128 checks passed, and the other one was the console entry of a send that the test made fail on purpose. Keyboard, navigation and reduced motion: 40 checks, none failed. Contact form against a local stand-in for Formspree: 78 checks, none failed. 200% zoom (of 768, 1024, 1280 and 1440px) and the form with no endpoint: 24 checks, none failed. The 200% text size was measured separately (see the findings). The new not-found page: 42 checks, none failed. The axe 4.14.1 audit reported no violations on the home page or, after the fix, on the not-found page. The 26 color pairings were recalculated and pass, and the theme colors match section 3. T34 to T37 added no dependency, and a pattern search of the Git history found no secret. |
| Final QA findings (T37) | One page defect, fixed: the default not-found page (section 9). Still open: the Forum repository link returns 404 (O22); with 200% text size at 320px the page is 28px wider than the screen because of the Menu button and the Hero's pause button, and forcing only the text size on wider screens can push the navbar links past the edge (page zoom to 200% fits); the pending content listed in section 16. Not tested: a real phone, Safari, Firefox, a screen reader, a Vercel build, a real Formspree message (O26) and how a shared link looks on social sites. LinkedIn refuses automated requests, and a script cannot tell whether the X profile exists, so those two profile links were not verified. |

## Review fixes (2026-12-19)

Fixes for the issues found in an assessment of the first build, checked on Linux with Node.js 24 and headless Chromium.

| Check | Result |
|---|---|
| Clean clone: `npm ci`, lint, `npm run typecheck`, `npm test` (14 tests), build | All pass. `npm audit` reports no vulnerabilities. npm prints peer warnings for ESLint 10 |
| Project: `npm run lint`, `npx tsc --noEmit`, `npm run build` | All pass |
| Contact form, built with a `formspree.io` endpoint answered inside the browser (nothing sent) | Validation, success, a 422 answer, no network, the spam trap and the no-JavaScript post behave as described. A real send is still untested |
| Widths 320, 375, 768, 1024, 1280, 1440 and 1920px | No horizontal overflow, all images load, no target under 44px |
| Text size doubled (browser setting, or root font size) at 320, 375, 768 and 1280px | No overflow; default-size rendering at six widths is pixel-identical to before the change |
| Keyboard | Tab and Shift+Tab reach every control, none hidden under the header; one `h1` and no skipped heading levels |
| Mobile menu (mouse and touch) | Closes on Escape, a link, a press or focus outside the header; stays open on blank space in it. Without JavaScript the footer link works |
| axe (WCAG 2.2 AA and best practices): home, open menu, form errors, 404 | No violations. One contrast report at 375px came from a phrase sampled mid-fade and is gone with reduced motion |
| Lighthouse on `next start` | Mobile 99 performance, 100 accessibility, best practices and SEO; desktop 100 in all. LCP 1.5s and 0.3s, CLS 0 |
| Metadata | With a test `SITE_URL`: canonical, `og:url`, absolute share image, sitemap and Person data are correct. Without it, no canonical link and an empty sitemap |
| Links | GitHub, Telegram and the Forum demo answer 200. LinkedIn (999) and X cannot be checked automatically |
| Secrets | None found in the tracked files, the Git history or the built JavaScript |

Not checked: a real phone, Safari, Firefox, a screen reader, the Vercel deployment, real Formspree delivery, social link previews and the CI workflow on GitHub (it runs after a push).

## Logo, themes and Hero (2026-12-19)

The navbar, theme and Hero changes, checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (17 tests), build | All pass |
| Header at 13 widths from 300 to 1440px, at the default text size and at 125%, 150% and 200% (browser setting and root font size) | No overflow or overlap, every target at least 44px; the links are inline from 800px at the default size |
| Theme | Follows the system, live changes included, until chosen; the choice survives a reload; an unknown or blocked stored value is harmless; without JavaScript the system theme applies and the button is hidden |
| Flash | With the JavaScript delayed by 1.5s, no painted frame showed the other theme, in both directions. With the head script removed, the same check saw a light frame |
| Navigation | "Home" and the brand return to the top, section links land below the bar, and the menu lists "Home" first and closes on a link or Escape |
| axe (WCAG 2.2 AA and best practices), both themes: home, open menu, not-found page, and the form's errors, success and failure | No violations |
| Light theme against the previous commit, sections below the Hero at 1280 and 375px | Pixel-identical |
| CV download, with a test PDF in a throwaway copy | Saved as "Abdisa-Waritu-CV.pdf" by mouse and keyboard. The button sits beside "View Projects", on one row from 320 to 1280px, and nothing overflows with enlarged text |
| Console | No errors or hydration warnings in the production build or the development server |

Not checked: a real phone, Safari, Firefox, a screen reader, a real CV file and the Vercel deployment.

## Typed roles, "Let's Talk" and the CV (2026-12-19)

The greeting, the typed roles, the social heading and the published CV, checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (19 tests), build | All pass |
| Typed roles against the previous portfolio, both recorded in a browser | The same five roles in the same order; about 126ms a typed character (old: 130), 63ms a deleted one (64) and a 2.2s hold (2.26s); the cursor blinks only on a whole role; no pause button and no console messages |
| Layout through a whole cycle at 320, 375, 414, 768, 1024 and 1280px, and with 150% and 200% text | The buttons never move and nothing overflows |
| Reduced motion and no JavaScript | One still sentence with all five roles; changing the preference stops and starts the typing |
| "Let's Talk" and the social links | The heading is above the icons and lined up with the buttons; each link opens its address in a new tab; the GitHub, Telegram and X profiles exist. LinkedIn refuses automated requests, so its profile was not checked |
| CV | The Hero saves the owner's PDF, byte for byte, as "Abdisa-Waritu-CV.pdf"; "View résumé" serves it as `application/pdf` |
| Theme and navigation | 33 checks pass; the header fits at every width and text size |
| axe (WCAG 2.2 AA and best practices), both themes: home, open menu and not-found page | No violations |

Not met: WCAG 2.2.2 for the typed roles, which have no pause button at the owner's request. Not checked: a real phone, Safari, Firefox and a screen reader.

## About section redesign (2026-12-19)

The profile card, the shortened text and "My Journey in Numbers", checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (19 tests), build | All pass |
| Content | "About Me", three paragraphs, four numbers; the only link is "Contact Me", with no social or CV links; complete without JavaScript |
| Layout at 13 widths from 320 to 1920px, and with 150% and 200% text | The card is beside the text from 1024px and above it below; the photo is always a circle; nothing overflows or leaves its card |
| Photo | The same file and size as the Hero's, downloaded once at 1x, 2x and 3x |
| "Contact Me" by mouse and keyboard, both themes, 1280 and 375px | Lands on the Contact heading below the navbar, with a visible focus ring |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px | At least 4.84:1 in the light theme and 5.38:1 in the dark one. A first version was 4.25:1 for "Numbers" on a light phone, so the glow was narrowed and the blue made darker |
| The other sections, the navbar and the footer against the previous commit, both themes, 1280, 768 and 375px | 48 of 48 screenshots pixel-identical |
| Theme, navigation, typed roles, CV, social links | The earlier checks all pass again |
| axe (WCAG 2.2 AA and best practices), both themes | No violations |

Not checked: a real phone, Safari, Firefox and a screen reader.

## Skills section redesign (2026-12-19)

The six category cards, the skill icons and the "Always Learning" panel, checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (20 tests), build | All pass. The new test fails as it should on a wrong icon name and on a repeated skill |
| Content, both themes | "Technical Skills", the six categories in order, each list named after its category, the owner's 42 skills once each and nothing else, one sentence per card; no levels or bars; no Tab stop added; complete without JavaScript |
| Icons, both themes | All 49 are drawn (compared pixel by pixel with the section without them) and no two are the same; the file (20 KB compressed) is loaded once. If it is slow nothing moves, and if it fails every name still shows |
| Layout at 16 widths from 320 to 1920px, and 12 combinations with 125%, 150% or 200% text | One, two or three columns as designed, the parts of the cards in a row line up, nothing overflows or leaves its card, and a category takes at most two lines from 360px. In a first version a category beside its icon took up to 26 lines at 320px with 200% text, so it now moves below the icon |
| Hover on three cards, the panel and a badge, both themes | Rises 4px and stays up without flicker with the pointer on the bottom edge. With reduced motion only the colors change, at once. On a touch screen a tap leaves nothing raised |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px and with enlarged text | Text at least 5.02:1 in the light theme and 5.49:1 in the dark one, icons at least 4.27:1 |
| The Skills link in the navbar and the mobile menu | Lands on the section, 80px from the top, at 1280, 768 and 375px |
| The other sections, the navbar and the footer against the previous commit, both themes, 1280, 768 and 375px | 48 of 48 screenshots pixel-identical |
| About, theme, navigation, typed roles, CV, social links | The earlier checks all pass again |
| axe (WCAG 2.2 AA and best practices), both themes | No violations |

Not checked: a real phone, Safari, Firefox and a screen reader.

## Number cards: 30+ and the hover effect (2026-12-19)

"30+ Technologies Learned", and the hover effect of the Skills cards on the four cards of "My Journey in Numbers", checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (20 tests), build | All pass |
| The number | It is the only change in the page's HTML. 34 of the 42 skills are technologies, the other eight are practices such as Agile |
| Hover on each of the four cards, both themes | Rises 4px without flicker with the pointer on the bottom edge (every frame recorded), like the Skills cards, which were checked again. With reduced motion only the colors change, at once. On a touch screen a tap leaves nothing raised |
| Every section, the navbar and the footer without the pointer, against the previous commit, both themes, 1280, 768 and 375px | 54 of 54 screenshots pixel-identical |
| Skills, About, theme, navigation, typed roles, CV, social links | The earlier checks all pass again |
| axe (WCAG 2.2 AA and best practices), both themes | No violations |

Not checked: a real phone, Safari, Firefox and a screen reader.

## Projects section redesign (2026-12-19)

The five project cards, their pictures and the "Code" and "Live Demo" buttons, checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (20 tests), build | All pass. The changed tests fail as they should on a text over 70 characters, a wrong picture size, a missing picture and an `http` address |
| Content, both themes | "Featured Projects" and the five projects in the owner's order, the Forum first. A card holds a picture, a title, one sentence, the technologies and its buttons, and nothing else. Complete without JavaScript |
| Buttons | "Code" on every card, "Live Demo" only for the Forum and Dinkinesh. Every address answers and opens in a new tab with the keyboard, and each button's name says which project it belongs to |
| Pictures | Dinkinesh shows the homepage of its live demo, the Apple picture is the previous portfolio's file, byte for byte, and both stock photos load from Unsplash. Pictures that load slowly or fail move nothing. The Apple picture is only 910px wide, so it is a little soft on high-density screens |
| Layout at 21 widths from 320 to 1920px, and 12 combinations with 125%, 150% or 200% text | One or two columns as designed, the parts of the cards in a row line up, and nothing overflows or leaves its card. A text takes at most two lines from 359px, and three at 320px |
| Hover on the cards, the buttons and a badge, both themes | A card rises 4px and its picture grows inside the frame, without flicker. With reduced motion only the colors change, at once. On a touch screen a tap leaves nothing raised |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px and with enlarged text | At least 5.46:1 in the light theme and 6.46:1 in the dark one, and 4.89:1 and 5.38:1 on a button under the pointer |
| The Projects link in the navbar and the mobile menu, and "View Projects" | Land on the section, 80px from the top, at 1280, 768 and 375px |
| The other sections, the navbar and the footer against the previous commit, both themes, 1280, 768 and 375px | 48 of 48 screenshots pixel-identical |
| Skills, About, theme, navigation, typed roles, CV, social links | The earlier checks all pass again |
| axe (WCAG 2.2 AA and best practices), both themes | No violations |

A first version sent the stock photos through Next.js's image service, which sometimes gave up on a slow connection to Unsplash, so the browser now loads them directly.

Not checked: a real phone, Safari, Firefox and a screen reader.

## Feature section and the marked link (2026-12-19)

"What Can I Do" in place of the Experience section, and the navbar link of the section in view, checked the same way (Linux, Node.js 24, headless Chromium, `next start`). The earlier test scripts were lost when the computer restarted, so these were written again.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (29 tests), build | All pass |
| Content, both themes | The section takes the place of Experience; six cards in order with the wording of the previous portfolio, six different icons, one "Primary specialization" label, the invitation and "Contact Me". Complete without JavaScript |
| Layout at 19 widths from 320 to 1920px, and 12 combinations with 125%, 150% or 200% text | One, two or three columns, equal heights beside each other, every title on two lines at the default size, and nothing overflows or leaves its card |
| Hover on the six cards, both themes | Rises 4px without flicker with the pointer on the bottom edge, the border light moves and the icon turns. With reduced motion only the colors change. On a touch screen a tap leaves nothing raised |
| Navbar, mobile menu and footer | "Feature" in place of "Experience". Each link lands on its section and is the one marked, after a click, by hand scrolling down and up, at the end of the page, in a very tall window and from the not-found page. Scrolling is smooth, and immediate with reduced motion. No console errors or hydration warnings |
| "Contact Me" by keyboard, both themes | Reached with Tab from Projects, with a focus ring, and lands on Contact |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px, with enlarged text and under the pointer | Text at least 5.72:1 in the light theme and 5.34:1 in the dark one, icons at least 3.72:1 |
| Theme button | Choosing a theme gives the same pixels as the system setting, after a reload too |
| Hero, About, Skills, Projects, Education and Contact against the previous commit, each alone on the page, both themes, 1280, 768 and 375px | 36 of 36 pictures pixel-identical |
| axe (WCAG 2.2 AA and best practices), both themes: home, open menu, hovered button and not-found page | No violations |

Not checked: a real phone, Safari, Firefox and a screen reader.

Afterwards a fault of the earlier header was fixed: each Tab into the bar scrolled a scrolled page up by about 400px, with or without JavaScript. The page now stays where it is, at 1280 and 375px, and the navigation checks pass again.

## Footer redesign (2026-12-19)

The footer with the brand, the quick links, the social links and "Back to top", checked the same way (Linux, Node.js 24, headless Chromium, `next start`).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (29 tests), build | All pass |
| Content, both themes | The name, title and tagline, seven quick links, four profiles with the addresses in `profile.ts`, this year's copyright with "All rights reserved." and "Back to top". No console errors |
| Links | Each quick link lands on its section. Each social button opens its address in a new tab (the outside pages were replaced by a stand-in, so this does not show that the profiles exist). Without JavaScript the mobile "Menu" link reaches the quick links |
| "Back to top" | Scrolls smoothly, or jumps with reduced motion, by click and by keyboard. The next Tab goes to the skip link. It stays on the not-found page |
| Keyboard, both themes | Twelve stops in reading order, each with the light blue focus ring, and a quick link also gets its line |
| Hover, both themes | The line under a link, the glow of the icons and of "Back to top". With reduced motion nothing rises |
| Layout at 12 widths from 320 to 1920px, and 6 combinations with 150% or 200% text | One, two or three blocks across as designed, and nothing overlaps or overflows |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px, with enlarged text and under the pointer | Text at least 5.44:1 in the light theme and 6.20:1 in the dark one, icons at least 6.07:1 |
| Theme button | Choosing a theme gives the same pixels as the system setting, after a reload too |
| Navigation, the marked link, the mobile menu and the Feature section | The earlier checks all pass again |
| Hero, About, Skills, Projects, Feature, Education and Contact against the previous commit, each alone on the page, both themes, 1280, 768 and 375px | 42 of 42 pictures pixel-identical |
| axe (WCAG 2.2 AA and best practices), both themes: home, open menu, hovered button and not-found page | No violations |

The contrast check first photographed large-text footers as one very tall picture, part of which was never painted. It now measures one screen at a time, and the Feature section's earlier contrast result was measured again this way and holds.

Not checked: a real phone, Safari, Firefox and a screen reader.

## Contact section redesign (2026-12-19)

The heading, the three cards and the form with first and last name, email, subject and message, checked the same way (Linux, Node.js 24, headless Chromium, `next start`). Two builds: one without a sending address, which is the real state, and one with a stand-in address answered by the test, so nothing left the computer.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (32 tests), build | All pass |
| Content, both themes | The heading, three cards with the values (phone and email as links), no social links or résumé button (the owner had them taken off this section; the Hero and footer keep theirs), five labelled and required fields, the four subject choices and the closing line. No console errors |
| Validation | Five messages on an empty form, focus on the first wrong field, a half email address refused, each message gone once its field is right. Nothing opens or is sent while there is an error |
| Without a sending address | The browser is asked to open an email with the right recipient, subject and text. The form claims nothing was sent and keeps the text. Without JavaScript the form writes an email too |
| With a sending address | One POST with `firstName`, `lastName`, `email`, `subject` and `message`, however often the button is pressed. Loading, success, and failure for an error answer, no network and no answer after 15 seconds. A filled spam trap sends nothing |
| Keyboard, both themes | Tab follows the page, every ring is red, a focused field has a red border |
| Hover | A card rises, glows and fills its badge, and the whole phone card is the link. With reduced motion nothing rises |
| Layout at 12 widths from 320 to 1920px, and 6 combinations with 150% or 200% text | Stacked or side by side as designed, equal field heights, the cards as high as the form, no overflow and no word broken across lines |
| Contrast of every text and icon, measured from the pixels, both themes, 320 to 1920px, with enlarged text, under the pointer and with the error messages shown | Text at least 4.83:1 (the white text on the red button), icons at least 4.66:1 |
| Navigation, the Feature section and the footer | The earlier checks all pass again |
| Hero, About, Skills, Projects, Feature and Education against the previous commit, both themes, 1280, 768 and 375px | 36 of 36 pictures pixel-identical; only the Contact pictures changed |
| axe (WCAG 2.2 AA and best practices), both themes, also with the error messages | No violations |

Not checked: a real Formspree delivery, a real email app, a real phone, Safari, Firefox and a screen reader.

## Formspree connected (2026-12-20)

The owner's Formspree form, set in the Git-ignored `.env.local`, and the form without its email-app fallback. Checked the same way (Linux, Node.js 24, headless Chromium, `next start`). All tests but one used a stand-in address answered by the test, so nothing reached Formspree.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (31 tests), build | All pass |
| Required fields and email addresses | Five messages on an empty form; six malformed addresses and a message of spaces refused; nothing sent |
| Sending | One POST with the five fields, loading state, success announced and the fields cleared, in both themes at 375 and 1280px, by keyboard too |
| Duplicates | Three submits in the same instant, three presses of Enter and a double click send one message |
| Failures | Error answers 500, 422 and 403, no network and no answer after 15 seconds each show the failure message and keep the text |
| Spam trap | A filled hidden field sends nothing |
| Without the variable | A failure message with the email address; no email app and no request |
| Layout, keyboard, hover, contrast, axe, navigation, Feature, footer, other sections | The earlier checks all pass; 36 of 36 pictures of the other sections are pixel-identical |
| **One real message** through the form to Formspree | Sent 07:38 UTC, one request, answered `200` with `"ok":true`. The owner confirmed that it arrived in the inbox |

Not checked: a real phone, Safari, Firefox and a screen reader.

## Education section redesign (2026-12-20)

Academic background, certifications and training, languages (moved from About) and work experience (restored from the removed Experience section) in one section (DESIGN.md, O35). Checked the same way (Linux, Node.js 24, headless Chromium, `next start`, with a stand-in form address).

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (32 tests), build | All pass |
| Content | Three schools, three programs, three languages and three roles as written; no languages left in About; no "B.A.", ALX or confidential Weder Strategies detail in the page |
| Credential buttons | As no address is set: three disabled placeholders, 44px or taller, at the top left of their cards. With one temporary address (removed afterwards): one "View Credential" link on that card only, opening in a new tab with `noopener noreferrer`, and two placeholders |
| "More about this role" | Opens and closes with Enter and Space, shows the three other highlights, has a focus ring and a 44px target |
| Layout | Two columns from 1024px and one below it, with no horizontal overflow from 320 to 1920px in both themes, also with text at 200% |
| Navigation | The navbar and footer links reach the section and it is marked; there is no Experience link or section |
| Contrast (measured from pictures, also under the pointer) | All 24 cases pass |
| axe (WCAG 2.2 AA and best practices) | No violations, for the section with its panel open and for the whole site |
| Hover and motion | A card rises 4px while its list item stays still; nothing moves with reduced motion |
| Navigation, Feature, footer and Contact suites | All pass. One Feature assertion was updated: the internship titles may now appear, inside Education only |
| Other sections | Hero, Skills, Projects, Feature and Contact are pixel-identical (30 pictures); only About and Education changed |

Known limit: at 320px with text at 200%, a few long capitalised words split across lines. Nothing is cut off.

Not checked: a real phone, Safari, Firefox and a screen reader.

## Hero enhancement (2026-12-20)

The Hero with a label, a short introduction, the three typed roles, a framed photo, refined buttons and social icons, soft light, entrance animations and a scroll hint (DESIGN.md, O36). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (32 tests), build | All pass |
| Content | One H1, "Hello, I am Abdisa Waritu"; the label above it; a one-sentence introduction on full-stack work, AI-powered features and practical solutions |
| Typed roles, recorded for 26 seconds | "Full Stack AI Developer" first, then "Software Engineer" and "Computer Engineer", then the loop; one character at a time; about 128ms to type, 65ms to delete and 2.2s of hold; each role deleted completely before the next |
| Cursor | Fades in and out while a role is held, steady while typing |
| No shifts or broken words | Nothing below the line moves. At 320px with text at 100%, 150% and 200%, and at 375 and 768px, no word moves to another line while it is typed. The layout-shift metric counts only the moving cursor: worst five seconds about 0.014 (limit 0.1) |
| Reduced motion and no JavaScript | One still sentence with the three roles, no entrance animation, no movement under the pointer, no typing |
| Entrance | Every part is fully shown within 0.95s and nothing keeps a transform |
| Photo | Loads through the image optimizer with its alt text, keeps its 1199 by 1312 proportions, rounded with a 1px frame and a shadow |
| Buttons and links | "View Projects" reaches Projects; the CV is served as a PDF and saved under its name; four social links with the confirmed addresses, accessible names, a new tab with `noopener noreferrer` and 44px targets; Tab order and focus rings; the scroll hint reaches About |
| Layout | Light and dark, 320 to 1920px and with text at 200%: no overflow, two columns from 768px, one below, both buttons on one row to 320px, the scroll hint only from 1024px and clear of the content, the Hero filling the screen under the header |
| Contrast (measured from pictures, 40 cases) | Lowest text 5.78:1, icons 3:1 or more, also for the typed state and with each button, icon and hint under the pointer |
| axe (WCAG 2.2 AA and best practices, 14 runs) | No violations. It cannot judge text on the gradient, so that was measured as above |
| Navigation (48 checks) | Every link, the logo and the phone menu reach their sections and the section in view is marked, in both themes |
| Other sections | About, Skills, Projects, Feature, Education, Contact and the footer are pixel-identical to the previous version (42 pictures) |
| External links | GitHub and Telegram answer 200. LinkedIn answers 999, which is its refusal of automated requests. X answers 200 for any name |

Known limit: at 320px with text at 200% the buttons wrap onto two rows and the icons are left out. Not checked: a real phone, Safari, Firefox and a screen reader.

## Education restyle (2026-12-20)

The Education section in the Feature section's style: its background, heading, cards, borders, typography and text colors, with red only as a small accent (DESIGN.md, O37). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address. The last commit's build was served next to it for comparison.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (32 tests), build | All pass |
| Content and structure against the last commit | Identical in 64 checks: headings, every link and button (including the three disabled "Credential coming soon" buttons), lists, text, dates, with the panels closed and open, at 1280, 768, 375 and 320px |
| Style against the Feature section (28 checks, both themes) | Same section background and light, label, gradient bar, H2 and its blue word, intro text, card border, radius and tint, card title and text colors, icon badge, and the border and glow of a card under the pointer |
| Where red is left | No red text in either theme. Red is the clock of the three "Ongoing" badges and a thin line on the top edge of each of the 12 cards, and nothing else |
| Behavior and layout (55 checks) | Four parts and twelve cards; "More about this role" opens and closes with Enter and Space with a blue focus ring; a card rises 4px with its list item still (none with reduced motion); two columns from 1024px and one below, with no overflow from 320 to 1920px or with text at 200%; the theme button switches the section together with Feature |
| Contrast (measured from pictures, 24 cases) | Lowest text 4.98:1 in the light theme and 5.44:1 in the dark one, also with a card, "More about this role" and each part under the pointer. Three items were below 4.5:1 on the blue tint at first (the disabled "Credential coming soon" label, the green "Completed" badge and the language level) and were fixed |
| "View Credential" link | Checked with one temporary address, removed afterwards (32 checks): one blue link on that card only, 44px tall, 4.5:1 or more, in a new tab with `noopener noreferrer`, with a focus ring, and the other two cards keep their placeholder |
| axe (WCAG 2.2 AA and best practices) | No violations on the whole page (14 runs) or on the section with its panels open (6 runs). axe cannot judge text on a gradient, so that was measured as above |
| Navigation (48 checks) | Pass in both themes, on desktop and from the phone menu. One check of the test itself raced with the page load, on the last commit's build too, and now waits |
| Other sections | Hero, About, Skills, Projects, Feature, Contact and the footer are pixel-identical (42 pictures) |

Not checked: a real phone, Safari, Firefox and a screen reader.

## GCI World certificate (2026-12-20)

The GCI World entry with the owner's certificate picture, its issue date and description, and the "View Certificate" viewer (DESIGN.md, O38). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (35 tests), build | All pass. The new tests check the issue date and that the certificate file is a real 1486 by 1059 picture |
| The file as supplied | Copied byte for byte (same SHA-256), and the site serves that same file at its address with `image/png` |
| Optimized picture | WebP at the full 1486 by 1059 size, 145 KB instead of 1.8 MB. Side-by-side crops at 2x zoom of the small print (date, signatures, "Associate Professor") and the body text are visually the same as the original. The browser asks for 1200px on a 1x desktop and the full size on denser screens, never fewer real pixels than screen pixels |
| The card (and the other cards) | One GCI World entry, with "View Certificate" at the top left, the title, issuer, "Issued 31 Aug 2026" (a machine-readable date), the description from the certificate and the badges. The other two cards keep their placeholders |
| Loading | No certificate is requested and no viewer exists until the button is pressed; then one request |
| The viewer (166 checks, both themes) | Opens with the mouse, Enter and Space; focus moves in, Tab never reaches the page behind and the order is picture, open original, close; Esc, the X, "Close" and a click outside each close it and return the focus to the button; pressing inside and letting go outside does not close it; the page behind does not scroll, and scrolls again afterwards |
| Screens | At 320, 375, 768, 1024, 1280 and 1920px, and with text at 200%: the viewer fits with nothing sideways; the close button and footer buttons are 44px and can be reached; on a 1280 by 800 or larger screen the whole certificate and its buttons fit without scrolling; on a phone the picture is 56rem wide and drags sideways with a hint. A narrow-panel layout flaw found at 320px with text at 200% (the close button squeezed the title) was fixed |
| Without JavaScript | The button is a link to the original file, in a new tab |
| Contrast (measured from pictures) | The viewer: 16 cases pass. The Education section with the new button, date and description, also under the pointer: 26 cases pass |
| axe (WCAG 2.2 AA and best practices) | No violations: whole page (14 runs), Education with its panels open (6) and the page with the viewer open (8) |
| Navigation, style parity with Feature and the red audit | 48, 28 and 55 checks pass |
| Other sections | Hero, About, Skills, Projects, Feature, Contact and the footer are pixel-identical (42 pictures) |

Not checked: a real phone, Safari, Firefox and a screen reader.

## Hydration warning from a browser extension (2026-12-20)

The development terminal showed React's "A tree hydrated but some attributes of the server rendered HTML didn't match" with `cz-shortcut-listen="true"` on `<body>`. That attribute is added by the ColorZilla browser extension before React starts, not by the site. The root layout's `<body>` now has `suppressHydrationWarning`, as `<html>` already had for the theme script.

| Check | Result |
|---|---|
| Without an extension | No hydration message in the browser (development server) |
| With an attribute added to `<body>` before React starts | One message before the fix, none after |
| With an attribute added to `<main>` | Still reported after the fix, so a real mismatch further down is not hidden |
| `npm run lint`, `npm run typecheck`, `npm test` (35 tests), build | All pass |

Production builds never show this message. It was only a warning in the development terminal.

## Dark by default (2026-12-20)

The site opens in the dark theme whatever the system prefers; the light theme and the saved choice stay (DESIGN.md, O39). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (36 tests), build | All pass. One new test checks that the styles default to dark and no longer follow `prefers-color-scheme` |
| First visit, with the system set to light, to dark and to no preference | Dark every time, on the home page and the 404 page: `color-scheme` dark at the first moment the document is ready, nothing saved, the button offers the light theme, no console errors |
| Switching | Pressing the button gives the light theme and saves it, whatever the system prefers; a reload stays light from the first moment, with no dark flash; the 404 page is light too; switching back gives dark and survives a reload |
| A choice saved earlier | "light" wins over the dark default, "dark" stays dark, and an unknown value falls back to dark |
| Without JavaScript | Dark, and the theme button is hidden |
| Both themes unchanged | Pictures of the Hero, About, Skills, Projects, Feature, Education, Contact and the footer in both themes at 1280, 768 and 375px are pixel-identical to the site as it was before (48 of 48) |
| Navigation (48 checks) and axe (14 runs, WCAG 2.2 AA) | Pass in both themes |

A visitor who has already chosen a theme keeps it. To see the new default in your own browser, open the site in a private window or clear its saved data (the `theme` entry).

## Three-line descriptions for Evangadi and Udacity (2026-12-21)

The Evangadi and Udacity cards have a description of exactly three short lines each (DESIGN.md, O40). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address. The previous commit's build was served next to it for comparison.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (37 tests), build | All pass. A new test checks that a description given as lines is exactly three different lines of at most 46 characters, with no full stop |
| The lines (98 checks, light and dark, at 320, 375, 768, 1023, 1024, 1280 and 1920px) | Each card shows exactly its three lines. From 1024px, where the cards are in two columns, every line fits on one line. In a narrower card a line wraps, never more than three items |
| Everything else on the cards | No "Description coming soon." is left; the two "Credential coming soon" buttons are unchanged; the GCI World card keeps its sentence, and its certificate viewer still opens and closes; nothing runs off the page and there are no console messages |
| Contrast (measured from pictures, 20 cases, both themes, also with a card under the pointer and with text at 200%) | Lowest text 4.98:1 in the light theme and 5.44:1 in the dark one; the new list markers are 3:1 or more |
| axe (WCAG 2.2 AA and best practices) | No violations on the Education section in both themes (6 runs) |
| Other sections | Hero, About, Skills, Projects, Feature, Contact and the footer are pixel-identical to the previous commit (42 of 48 pictures; the other 6 are the Education section) |

The lines come from the owner's earlier portfolio wording, the owner's Evangadi repository and the Udacity program's public listing; the sources and what was left out are in O40. Not checked: a real phone, Safari, Firefox and a screen reader.

## Four projects and two new live demos (2026-12-21)

The Apple Store Clone was removed from the Projects section and the live demos of the ChatGPT and Netflix clones were added (DESIGN.md, O30). Checked on Linux with Node.js 24 and headless Chromium against the production build (`next start`), with a stand-in form address. The previous commit's build was served next to it for comparison.

| Check | Result |
|---|---|
| `npm run lint`, `npm run typecheck`, `npm test` (37 tests), build | All pass |
| The cards | Exactly four, in the order Forum, Dinkinesh, ChatGPT, Netflix. For the four, the sentence, technologies, picture, alt text and "Code" link are identical to the previous build, and so are the Forum's and Dinkinesh's "Live Demo" links. No trace of the Apple project is left in the page (text, links, picture names, alt text), and its picture file is no longer served (404) |
| The two new buttons | Both addresses answer HTTP 200 over valid HTTPS with no redirect. A real click opens a new tab at the right address (4 of 4 clicks, both demos), the page answers 200 and its app appears on screen, with no script error in that page. The portfolio tab stays where it was. The links have `target="_blank"` and `rel="noopener noreferrer"`, and the accessible name says which project they belong to. By keyboard, one Tab from "Code" reaches "Live Demo", it shows a focus ring, and Enter opens the demo |
| Layout, light and dark, at 320, 375, 425, 735, 736, 768, 1024, 1280 and 1920px (18 cases) | One column below 736px and a 2×2 grid from it, cards of equal size with their rows aligned, no sideways scroll, nothing outside its card, all four pictures loaded, no console message. The section is also complete without JavaScript |
| Other sections | Hero, About, Skills, Feature, Education, Contact and the footer are pixel-identical to the previous commit, light and dark, at 1280, 768 and 375px (42 of 48 pictures; the other 6 are the Projects section, which is shorter) |

The two demos are slow to load on the test machine's connection (5 to 15 seconds, once 54 seconds, even a 9-byte file took 6 seconds), but their files are small (about 150 KB each) and nothing failed; a strict "page fully loaded" check timed out in two of five full runs for that reason, so the final check waits for the page's status and for the app to appear instead. Not checked: a real phone, Safari, Firefox and a screen reader.
