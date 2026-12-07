# Updating June 16 Veterans-Forum after GoDaddy launch

This site is static HTML/CSS/JavaScript. You can add content without a developer, but the changes are made by editing a small text file and uploading it through GoDaddy File Manager (or FTP/SFTP). There is no admin login or public image-upload form in this version.

## Add a gallery image

1. Open GoDaddy > Web Hosting > cPanel > File Manager.
2. Open the correct website document root (usually `public_html`).
3. Upload the image into `assets/`, using a simple filename such as `youth-mentorship-2027.jpg`.
4. Download `gallery-data.js` from the site, open it in a text editor, and copy an existing object in `window.JVF_GALLERY_ITEMS`.
5. Change the six fields (`image`, `category`, `tag`, `title`, `description`, `alt`). Use `recognition` or `community` for `category`.
6. Save and upload the updated `gallery-data.js` back into the website root, replacing the old one.
7. Refresh the Gallery page. If you do not see the update, hard-refresh the browser or clear its cache.

## Add an event

1. Open `events-data.js`.
2. Add an object inside `window.JVF_EVENTS`, for example:

```js
{ date: '2027-06-16', title: 'June 16 Commemoration', type: 'Heritage', location: 'Pretoria' },
```

3. Use the real, confirmed date in `YYYY-MM-DD` format. Save and upload the updated `events-data.js` to the website root.

## Update podcast/video links

Edit `media.html` and replace the labelled placeholders with the Forum's approved video URLs. Upload only the updated `media.html` file.

## Safety and maintenance

- Back up the current file before replacing it.
- Never publish private personal details, unapproved photographs, or unconfirmed event information.
- Do not put bank account details or sensitive login information into website files.
- Static hosting has no password-protected contributor dashboard. If multiple people need to submit updates, have them send content to an authorised administrator for review and publication.
