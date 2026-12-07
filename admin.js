// Forum admin: publishes gallery photos and events by committing to the GitHub repository.
// No access key is stored in this file or anywhere in the repository.
const REPO = '3vilm0nk3y5/june16vetforum.'; // the full stop is part of the repository name
const BRANCH = 'main';
const API = 'https://api.github.com/repos/' + REPO;
const FILES = {
  events: { path: 'events-data.js', name: 'JVF_EVENTS' },
  gallery: { path: 'gallery-data.js', name: 'JVF_GALLERY_ITEMS' },
};
const KEY = 'jvf-admin-key';
const $ = id => document.getElementById(id);
let token = '';

try { token = sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || ''; } catch (e) {}

function status(message, isError) {
  const el = $('status');
  el.hidden = !message;
  el.textContent = message;
  el.classList.toggle('error', !!isError);
}

async function github(path, options = {}) {
  const response = await fetch(API + path, {
    ...options,
    cache: 'no-store',
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' },
  });
  if (!response.ok) {
    const error = new Error(
      response.status === 401 ? 'That access key is wrong or has expired.' :
      response.status === 403 || response.status === 404 ? 'This access key is not allowed to edit the website.' :
      'GitHub could not save the change (error ' + response.status + '). Please try again.');
    error.status = response.status;
    throw error;
  }
  return response.json();
}
const send = (path, method, body) => github(path, { method, body: JSON.stringify(body) });

async function readList(file, ref) {
  const data = await github(`/contents/${file.path}?ref=${ref}`);
  const bytes = Uint8Array.from(atob(data.content.replace(/\n/g, '')), c => c.charCodeAt(0));
  const text = new TextDecoder().decode(bytes);
  const match = text.match(new RegExp('^window\\.' + file.name + '\\s*=\\s*([\\s\\S]*?);\\s*$', 'm'));
  try { return JSON.parse(match[1]); }
  catch (e) { throw new Error(file.path + ' was edited by hand and can no longer be read. Ask the administrator to fix it.'); }
}

const writeList = (file, list) =>
  `// Managed by admin.html. If editing by hand, keep strict JSON: double quotes, no trailing commas.\nwindow.${file.name} = ${JSON.stringify(list, null, 2)};\n`;

// One commit per change. If someone else published at the same moment, start again from the new version.
async function commit(file, message, change, extra = []) {
  for (let attempt = 1; ; attempt++) {
    const head = (await github('/git/ref/heads/' + BRANCH)).object.sha;
    const base = (await github('/git/commits/' + head)).tree.sha;
    const list = change(await readList(file, head));
    const tree = await send('/git/trees', 'POST', {
      base_tree: base,
      tree: [{ path: file.path, mode: '100644', type: 'blob', content: writeList(file, list) }, ...extra],
    });
    const next = await send('/git/commits', 'POST', { message, tree: tree.sha, parents: [head] });
    try {
      await send('/git/refs/heads/' + BRANCH, 'PATCH', { sha: next.sha });
      return list;
    } catch (error) {
      if (error.status !== 422 || attempt === 3) throw error;
    }
  }
}

// Shrinks large phone photos. Re-drawing also removes hidden data such as GPS location.
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => { throw new Error('This picture format cannot be read. Please use a JPG or PNG.'); });
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.85).split(',')[1];
  } finally {
    URL.revokeObjectURL(url);
  }
}

function row(text, onRemove, thumbnail) {
  const item = document.createElement('li');
  if (thumbnail) {
    const image = document.createElement('img');
    image.src = thumbnail;
    image.alt = '';
    item.appendChild(image);
  }
  const label = document.createElement('span');
  label.textContent = text;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Remove';
  button.addEventListener('click', () => {
    if (confirm('Remove "' + text + '" from the website?')) run(button, onRemove);
  });
  item.append(label, button);
  return item;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function showEvents(events) {
  $('event-list').replaceChildren(...events.map(event => row(`${event.date} · ${event.title}`, async () => {
    showEvents(await commit(FILES.events, 'Remove event: ' + event.title, list => list.filter(e => !same(e, event))));
  })));
}

function showPhotos(photos) {
  $('photo-list').replaceChildren(...photos.map(photo => row(photo.title, async () => {
    // Only delete image files that this page uploaded.
    const extra = photo.image.startsWith('assets/uploads/')
      ? [{ path: photo.image, mode: '100644', type: 'blob', sha: null }] : [];
    showPhotos(await commit(FILES.gallery, 'Remove photo: ' + photo.title, list => list.filter(p => !same(p, photo)), extra));
  }, photo.image)));
}

// Disables the button while working, so nothing is published twice.
async function run(button, task) {
  button.disabled = true;
  status('Working… please wait.');
  try {
    await task();
    status('Done. The website will update in a few minutes.');
  } catch (error) {
    status(error.message, true);
  } finally {
    button.disabled = false;
  }
}

async function open() {
  const repo = await github('');
  if (!repo.permissions?.push) throw new Error('This access key is not allowed to edit the website.');
  showEvents(await readList(FILES.events, BRANCH));
  showPhotos(await readList(FILES.gallery, BRANCH));
  $('login').hidden = true;
  $('panel').hidden = false;
}

$('login-form').addEventListener('submit', async e => {
  e.preventDefault();
  token = $('token').value.trim();
  status('Signing in…');
  try {
    await open();
    try { ($('remember').checked ? localStorage : sessionStorage).setItem(KEY, token); } catch (err) {}
    $('token').value = '';
    status('');
  } catch (error) {
    status(error.message, true);
  }
});

$('logout').addEventListener('click', () => {
  try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch (e) {}
  location.reload();
});

$('photo-file').addEventListener('change', () => {
  const file = $('photo-file').files[0];
  const preview = $('photo-preview');
  preview.hidden = !file;
  if (file) preview.src = URL.createObjectURL(file);
});

$('photo-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  run(e.submitter, async () => {
    const content = await shrink($('photo-file').files[0]);
    const title = $('photo-title').value.trim();
    const category = $('photo-category').value;
    const path = `assets/uploads/photo-${Date.now()}.jpg`;
    const blob = await send('/git/blobs', 'POST', { content, encoding: 'base64' });
    const photo = {
      image: path, category,
      tag: category === 'recognition' ? 'RECOGNITION' : 'FORUM & PEOPLE',
      title, description: $('photo-description').value.trim(), alt: title,
    };
    const list = await commit(FILES.gallery, 'Add photo: ' + title, old => [photo, ...old],
      [{ path, mode: '100644', type: 'blob', sha: blob.sha }]);
    form.reset();
    $('photo-preview').hidden = true;
    showPhotos(list);
    // The new picture is not live yet, so its thumbnail uses the local copy.
    const thumbnail = $('photo-list').querySelector('img');
    if (thumbnail) thumbnail.src = 'data:image/jpeg;base64,' + content;
  });
});

$('event-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  run(e.submitter, async () => {
    const event = {
      date: $('event-date').value,
      title: $('event-title').value.trim(),
      type: $('event-type').value.trim(),
      location: $('event-location').value.trim(),
    };
    showEvents(await commit(FILES.events, 'Add event: ' + event.title,
      list => [...list, event].sort((a, b) => a.date.localeCompare(b.date))));
    form.reset();
  });
});

if (token) open().catch(error => status(error.message, true));
