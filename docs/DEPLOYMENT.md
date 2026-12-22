# Deployment and release guide

For the owner. It explains how the site is published, how to release a change, and every step to move `abdisawaritu.com` from the old cPanel website to this site. It was written on 2026-12-21 from the real DNS records of that day (section 3.1). A record that you see differs from the table: stop and ask before you change anything.

## 1. How it works

| Part | What it does | Where |
| --- | --- | --- |
| GitHub | Holds the code: `abdisawaritu/abdisa-portfolio`, branch `main` | github.com |
| GitHub Actions ("CI") | On every push it runs ESLint, TypeScript, the tests and a build. A red cross means a problem | GitHub, tab Actions |
| Vercel | Builds and hosts the site. Every push to `main` becomes a new production deployment in about 20 seconds | Vercel project `abdisa-portfolio` |
| Formspree | Receives the contact form messages and emails them to you | formspree.io |
| GojoHost (cPanel) | Hosts the old website, `forum.abdisawaritu.com`, your email, **and the DNS records of the domain** | cPanel |
| Gransy | The registrar. The domain is registered with it until 2027-07-14. Nothing to change there | |

**DNS** is the address book of the internet. It says which computer answers for `abdisawaritu.com`. Today it points at GojoHost's server. Moving the website means changing two entries so that they point at Vercel. Everything else (email, the forum, cPanel) must keep pointing at GojoHost.

The site address is not written in the code. Vercel provides it while building, and `SITE_URL` (an environment variable) overrides it. It feeds the canonical link, the share address and the sitemap.

## 2. Releasing a change (every day)

1. Change the code and run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`.
2. Commit, then `git push origin main`.
3. Wait for CI (GitHub, tab Actions) and for Vercel (dashboard, tab Deployments) to turn green. A normal build takes under a minute.
4. Open the site and look. The newest deployment is live on `abdisawaritu.com` and on `abdisa-portfolio-phi.vercel.app`.

Good to know:

- **Preview:** a push to any other branch, or a pull request, gets its own preview address and never touches the live site.
- **Roll back:** in Vercel, open Deployments, pick the last good one, and choose "Promote to Production" (or "Instant Rollback"). Or run `git revert <commit>` and push. Rolling back takes seconds.
- **Variables:** `NEXT_PUBLIC_FORMSPREE_ENDPOINT` is set for Production and Preview in the Vercel project. A change to a variable only applies after a new deployment (Deployments, the three dots, Redeploy). Never put a value in a file that is committed. `.env.local` is ignored by Git.
- **Nothing to upload:** you never copy files to a server any more.

## 3. Moving `abdisawaritu.com` from the old website to this site

### 3.1 What exists today

Checked on 2026-12-21 on GojoHost's own name servers (`ns5.etsecureserver.com`, `ns6.etsecureserver.com`). Their times to live are 4 hours.

| Name | Type | Value today | Used for |
| --- | --- | --- | --- |
| `abdisawaritu.com` | A | `65.108.143.43` | The old website **and the mail server** |
| `www` | CNAME | `abdisawaritu.com` | The old website |
| `abdisawaritu.com` | MX | `0 abdisawaritu.com` | Incoming email goes to the name itself |
| `mail` | CNAME | `abdisawaritu.com` | The mail server name that email programs use |
| `abdisawaritu.com` | TXT | `v=spf1 ip4:65.108.143.43 +a +mx +ip4:135.181.160.205 ~all` | Who may send email as you |
| `default._domainkey` | TXT | a DKIM key | Signs your outgoing email |
| `forum`, `webmail`, `cpanel`, `whm`, `ftp` | A | `65.108.143.43` | The forum, webmail and the control panels |
| `_dmarc` | TXT | none | |

**The two traps.** Your mail server is reached through the name `abdisawaritu.com` itself (the MX record, and `mail` is only an alias of it). If the website entry is changed to Vercel first, **all incoming email stops arriving and email programs stop connecting**. That is why step A comes first and is not optional. The other trap: do not choose "use Vercel name servers". It would take over every record, including email and the forum.

What Vercel gives for this project (shown by Vercel on 2026-12-21; the Domains page of the project always has the current values): the apex needs two A records, `216.198.79.1` and `64.29.17.1`; `www` needs a CNAME to `643c61a33852e0e1.vercel-dns-017.com`. The older values `76.76.21.21` and `cname.vercel-dns.com` also still work. `abdisawaritu.com` and `www.abdisawaritu.com` are already added to the Vercel project, and nothing is served on them until the DNS changes.

### 3.2 Before you start

- [ ] **Log in to cPanel without using `abdisawaritu.com`.** After the switch that name shows the new site. Use `https://cpanel.abdisawaritu.com` (it keeps working) or the login page in GojoHost's client area. Test it now. You need it for any rollback.
- [ ] Find **Zone Editor** in cPanel (Domains, Zone Editor, Manage next to `abdisawaritu.com`). If your plan has no Zone Editor, write to `support@gojohost.net` with the changes below.
- [ ] **Back up.** cPanel, Files, Backup: download a full account backup (or the home directory and every MySQL database). The forum's database is among them.
- [ ] Take a screenshot of the full Zone Editor list.
- [ ] Look at the email settings on your phone and computer. The incoming and outgoing server must be **`mail.abdisawaritu.com`**, not `abdisawaritu.com`. If one uses the bare name, change it to `mail.abdisawaritu.com` first.
- [ ] Pick a quiet time. Steps A and C are done on one day, step B on the next day or at least 4 hours later.

### 3.3 Step A: make email independent of the website (no visible change)

In Zone Editor, `abdisawaritu.com`:

1. **`mail`**: delete the CNAME `mail` to `abdisawaritu.com`, then at once add an **A** record: name `mail`, value `65.108.143.43`. (Both cannot exist together, so delete first.)
2. **MX**: edit the MX record: priority `0`, destination **`mail.abdisawaritu.com`**. (Or cPanel, Email, Email Routing.)
3. cPanel, Email, **Email Routing**, choose `abdisawaritu.com`, set **Local Mail Exchanger**, Save.
4. **SPF**: edit the TXT record that starts with `v=spf1` to exactly:
   `v=spf1 ip4:65.108.143.43 +mx ip4:135.181.160.205 ~all`
   (It only removes `+a`. After the switch `+a` would also allow Vercel's address to send email as you.) Then open cPanel, Email, **Email Deliverability** and check that the domain shows as valid.
5. Optional, recommended: add a TXT record `_dmarc` with `v=DMARC1; p=none; rua=mailto:YOUR-ADDRESS`, to learn about forged email without blocking anything.
6. **Lower the speed of change:** edit the TTL of the `abdisawaritu.com` A record and of the `www` CNAME to `300` (5 minutes).
7. **Test email**, from an outside account (for example Gmail) to your address, and the other way round. Open `https://webmail.abdisawaritu.com`. Check the forum: `https://forum.abdisawaritu.com`.
8. **Wait at least 4 hours** (the old time to live), better overnight.

Done when: mail works both ways and the website is still the old one.

### 3.4 Step B: switch the website (about 10 minutes)

1. **Vercel**, project `abdisa-portfolio`, Settings, Domains. `abdisawaritu.com` and `www.abdisawaritu.com` are listed (as "Invalid Configuration" until now). Click Edit on `www.abdisawaritu.com`, choose **Redirect to** `abdisawaritu.com`, 308 permanent, Save. (The apex is the main address.)
2. **Zone Editor**, `abdisawaritu.com`:
   - Edit the A record `abdisawaritu.com`: value **`216.198.79.1`**, TTL 300.
   - Add a second A record `abdisawaritu.com`: **`64.29.17.1`**, TTL 300.
   - Edit the CNAME `www`: value **`643c61a33852e0e1.vercel-dns-017.com`**, TTL 300.
   - **Do not touch** `mail`, `forum`, `webmail`, `cpanel`, `whm`, `ftp`, MX, TXT.
3. Back in Vercel, Domains, click Refresh. Within a few minutes both names show **Valid Configuration** and Vercel issues the HTTPS certificate by itself.
4. Open `https://abdisawaritu.com` in a private window. It should show the new dark site.

If the page still shows the old site, wait 5 minutes and try again. A browser may also hold the old page: use a private window.

### 3.5 Step C: check everything

Tell Claude "DNS done" and the checks below are run for you, or do them yourself:

- [ ] `https://abdisawaritu.com` shows the new site with a valid lock, in a private window and on your phone using mobile data.
- [ ] `https://www.abdisawaritu.com` redirects to `https://abdisawaritu.com`.
- [ ] The old links work: `https://abdisawaritu.com/documents/Abdisa_Waritu_CV.pdf` opens your CV, `/index.html` and `/service-details.html` go to the new site.
- [ ] `https://abdisawaritu.com/sitemap.xml` lists `https://abdisawaritu.com`, and the page source has `<link rel="canonical" href="https://abdisawaritu.com">` (see D1 if it still names `vercel.app`).
- [ ] Email still works both ways, `https://webmail.abdisawaritu.com` opens, and `https://forum.abdisawaritu.com` shows the forum.
- [ ] Send one message through the contact form and check that it arrives.
- [ ] The dark theme is the first view, and the theme button switches to light.

### 3.6 Step D: after the switch

1. **Set the address.** Vercel, Settings, Environment Variables, add `SITE_URL` = `https://abdisawaritu.com` for Production, then Redeploy the latest deployment. This makes the canonical link, share address and sitemap use your domain.
2. Update the website field of your **GitHub**, **LinkedIn**, **X** and **Telegram** profiles and your email signature. Your CV already links to the domain.
3. Optional: add the site to **Google Search Console** (it asks for one TXT record in the same Zone Editor) and submit `https://abdisawaritu.com/sitemap.xml`.
4. After a week without problems: raise the TTL of the `abdisawaritu.com` and `www` records back to `14400`.
5. cPanel may report that AutoSSL could not validate `abdisawaritu.com` or `www`. That is expected and harmless, because those names no longer point at GojoHost. `mail`, `webmail`, `cpanel` and `forum` are unaffected.

### 3.7 Removing the old website

Do this at least a week after the switch, when everything above is confirmed, and only after the backup of step 3.2 exists.

1. cPanel, Files, File Manager, open `public_html`.
2. Delete only the old portfolio's files: `index.html`, `service-details.html`, the folders `assets`, `documents` and, if present, `forms`.
3. **Keep:** the folder that is the document root of `forum.abdisawaritu.com` (cPanel, Domains shows it; it is often `public_html/forum`), `.well-known`, `cgi-bin`, and every other folder you do not recognise. When unsure, move a folder into a new folder `old-portfolio-backup` instead of deleting it.
4. **Never delete** the domain in cPanel, the email accounts, the databases, or the DNS zone.

### 3.8 Going back (rollback)

If something important breaks in the first days, in Zone Editor: edit the A record `abdisawaritu.com` back to `65.108.143.43`, delete the extra A `64.29.17.1`, and edit the CNAME `www` back to `abdisawaritu.com`. With a 300-second TTL the old site is back in about 5 to 10 minutes. Email is not affected either way. (HTTPS on the old server keeps working while its certificate is valid, up to about 90 days after the switch.) Nothing in Vercel has to change.

### 3.9 What not to do

- Do not change the name servers at the registrar, and do not pick "Vercel name servers".
- Do not do step B before step A.
- Do not delete `mail`, `MX`, `TXT` or the A records of `forum`, `webmail`, `cpanel`, `whm`, `ftp`.
- Do not remove the domain from the cPanel account.
- Do not share your Vercel, GitHub, cPanel or registrar passwords or codes with anyone, including Claude.

### 3.10 If something looks wrong

| You see | Likely cause | What to do |
| --- | --- | --- |
| Old site on `abdisawaritu.com` | The change has not spread yet, or the browser has the old page | Wait 5 to 10 minutes, use a private window |
| "Invalid Configuration" in Vercel | An old A record is still there, or the new records were mistyped | Compare with step B; remove any other A record named `abdisawaritu.com` |
| Browser says the connection is not private | The certificate is still being issued | Wait a few minutes; Vercel issues it after the records are right |
| Email stopped arriving | MX still points at the name that is now Vercel | Redo step A, then wait for the TTL |
| Email program cannot connect | It uses `abdisawaritu.com` as the server | Change the server to `mail.abdisawaritu.com` |
| `forum.abdisawaritu.com` is down | The forum record was changed | Restore the A record `forum` to `65.108.143.43` |
| Contact form says it could not send | Formspree may restrict the domain | Check the form's allowed domains in your Formspree account |

## 4. Reference

| Item | Value |
| --- | --- |
| GitHub repository | `abdisawaritu/abdisa-portfolio`, production branch `main` |
| Vercel project | `abdisa-portfolio` (Hobby account `abdisawaritu4-3466`) |
| Production address today | `https://abdisa-portfolio-phi.vercel.app` |
| Framework settings | Next.js preset, build `npm run build`, default output, Node.js chosen by Vercel |
| Environment variables | `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (Production, Preview). `SITE_URL` to add in step D1 |
| Old addresses kept alive | `/documents/Abdisa_Waritu_CV.pdf`, `/index.html`, `/service-details.html` (308 redirects in `next.config.ts`) |
| Security headers | Set in `next.config.ts`. Vercel adds HSTS for the custom name only, not for the other subdomains |
