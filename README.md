# June 16 Veterans-Forum Website

A responsive multi-page static website for the June 16 Veterans-Forum. It uses plain HTML, CSS and JavaScript, with no Node.js, database, PHP or build process required.

## Pages included

- `index.html` — Home
- `about.html` — Story, mission, vision, beneficiaries and team
- `programmes.html` — Programme priorities
- `events.html` — Interactive calendar, ready for confirmed event entries
- `gallery.html` — Responsive social-style photo gallery with filters and lightbox
- `media.html` — Podcast and video area for approved Jabu Shabangu media links
- `get-involved.html` — Participation, partnership and donation information
- `contact.html` — Contact information page

## Important files

- `styles.css` — Shared design system for all pages
- `home.css` — Additional homepage styling; keep it beside `index.html`
- `site.js` — Shared navigation, events calendar and gallery interactions
- `gallery-data.js` — Photo gallery entries
- `events-data.js` — Confirmed calendar entries
- `assets/` — Logo, banner, flag, team portraits and supplied gallery photographs

## GoDaddy deployment

This package is intended for GoDaddy **Web Hosting with cPanel** or equivalent static hosting.

1. Back up your current website files.
2. Open cPanel File Manager and enter the domain's document root (usually `public_html` for the primary domain).
3. Upload this ZIP and extract it directly into that folder.
4. Confirm that `index.html`, `styles.css`, `home.css`, `site.js`, the other HTML pages and the `assets/` folder are all directly in that folder. Do not leave them nested one level below the document root.
5. Hard-refresh your website or clear your browser cache.

**Do not upload `index.html` by itself.** The pages depend on the shared stylesheets, JavaScript and local assets. The separate `UPLOAD-GUIDE.txt` includes quick checks if the website still appears unstyled.

GoDaddy Websites + Marketing is a different product and does not use the `public_html` upload workflow. Confirm the hosting product before replacing an existing site.

## Brand and content

The design follows the supplied June 16 Veterans-Forum brand manual, using the black and red brand identity with green and gold Pan-African accents requested for the website. The small South African flag is included as a local SVG with a subtle waving animation.

The website message is: **Empowering the youth. Preserving the legacy. Building the community.**

The Forum information is drawn from the supplied brief: formed in August 2025; based in Pretoria, Gauteng; and intended to serve June 16 veterans, their beneficiaries, disadvantaged communities and youth throughout South Africa. The mission and vision use the wording supplied in the brief.

## Add photos and events (admin page)

1. Open `admin.html` on the live website (add `/admin.html` to the site address).
2. Sign in with the access key.
3. Fill in the photo or event form and press Publish. The site updates in a few minutes.

### Creating the access key (repository owner only)

1. GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token.
2. Repository access: **Only select repositories**, then `june16vetforum.` (with the full stop).
3. Permissions > Repository permissions > **Contents: Read and write**.
4. Set an expiry date, generate, and copy the key.

The key can change any file in this repository. Share it only with trusted editors, never put it in a website file, and delete it on GitHub if it leaks.
If the repository is renamed or moved, update `REPO` at the top of `admin.js`.

## Complete before launch

Confirm the official email address, telephone number, leadership names and roles, media URLs, event dates and approved donation instructions. The contact page is informational and does not currently send form submissions to a server. The media page contains placeholders until approved video or podcast links are provided.
