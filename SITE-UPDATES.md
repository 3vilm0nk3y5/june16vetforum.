# Updating June 16 Veterans-Forum after GoDaddy launch

This site is static HTML/CSS/JavaScript. You can add content without a developer, Photos and events can also be added through `admin.html` (see below).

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

## Update podcast/video links

Edit `media.html` and replace the labelled placeholders with the Forum's approved video URLs. Upload only the updated `media.html` file.

## Safety and maintenance

- Back up the current file before replacing it.
- Never publish private personal details, unapproved photographs, or unconfirmed event information.
- Do not put bank account details or sensitive login information into website files.
- Only trusted editors should hold the admin access key. Everyone else should send content to them for review.
