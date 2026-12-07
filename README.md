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

## Update the gallery

1. Upload a new photograph to `assets/`.
2. Open `gallery-data.js` and copy an existing item object.
3. Change the image filename, category, tag, title, description and alt text.
4. Save and upload the updated `gallery-data.js`.

Use `recognition` or `community` as the category. Existing photographs and captions are maintained in this same file.

## Update the calendar

Open `events-data.js` and add confirmed events to `window.JVF_EVENTS`. Use dates in `YYYY-MM-DD` format. Example:

```js
window.JVF_EVENTS = [
  { date: '2027-06-16', title: 'June 16 Commemoration', type: 'Heritage', location: 'Pretoria' }
];
```

The events list is intentionally empty until real dates and venues are confirmed.

## Complete before launch

Confirm the official email address, telephone number, leadership names and roles, media URLs, event dates and approved donation instructions. The contact page is informational and does not currently send form submissions to a server. The media page contains placeholders until approved video or podcast links are provided.
