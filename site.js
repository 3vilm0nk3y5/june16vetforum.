// June 16 Veterans-Forum static site interactions.
// Content is kept in separate editable files: events-data.js and gallery-data.js.
const EVENTS = Array.isArray(window.JVF_EVENTS) ? window.JVF_EVENTS : [];

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

(function calendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;
  const monthTitle = document.getElementById('calendar-month');
  const prev = document.getElementById('calendar-prev');
  const next = document.getElementById('calendar-next');
  const todayButton = document.getElementById('calendar-today');
  const now = new Date();
  let view = new Date(now.getFullYear(), now.getMonth(), 1);
  const weekdayNames = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const eventMap = new Map();
  EVENTS.forEach(event => eventMap.set(event.date, [...(eventMap.get(event.date) || []), event]));

  function render() {
    const yearNum = view.getFullYear();
    const monthNum = view.getMonth();
    monthTitle.textContent = view.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' });
    grid.innerHTML = '';
    weekdayNames.forEach(day => {
      const el = document.createElement('div');
      el.className = 'calendar-day-name';
      el.textContent = day;
      grid.appendChild(el);
    });
    const firstDay = new Date(yearNum, monthNum, 1).getDay();
    const daysInMonth = new Date(yearNum, monthNum + 1, 0).getDate();
    const previousMonthDays = new Date(yearNum, monthNum, 0).getDate();
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    for (let cell = 0; cell < totalCells; cell++) {
      let date, outside = false;
      if (cell < firstDay) {
        date = new Date(yearNum, monthNum - 1, previousMonthDays - firstDay + cell + 1);
        outside = true;
      } else if (cell >= firstDay + daysInMonth) {
        date = new Date(yearNum, monthNum + 1, cell - firstDay - daysInMonth + 1);
        outside = true;
      } else {
        date = new Date(yearNum, monthNum, cell - firstDay + 1);
      }
      const key = [date.getFullYear(), String(date.getMonth()+1).padStart(2,'0'), String(date.getDate()).padStart(2,'0')].join('-');
      const dayEvents = eventMap.get(key);
      const el = document.createElement('div');
      el.className = 'calendar-day' + (outside ? ' outside' : '') + (date.toDateString() === now.toDateString() ? ' today' : '') + (dayEvents ? ' has-event' : '');
      const number = document.createElement('span');
      number.className = 'day-num';
      number.textContent = date.getDate();
      el.appendChild(number);
      if (dayEvents) {
        el.title = dayEvents.map(e => e.title + (e.location ? ' · ' + e.location : '')).join('\n');
        el.setAttribute('aria-label', `${date.toDateString()}: ${dayEvents.map(e => e.title).join(', ')}`);
      }
      grid.appendChild(el);
    }
  }
  prev?.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth()-1, 1); render(); });
  next?.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth()+1, 1); render(); });
  todayButton?.addEventListener('click', () => { view = new Date(now.getFullYear(), now.getMonth(), 1); render(); });
  render();

  const box = document.getElementById('event-empty');
  const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  const upcoming = EVENTS.filter(event => event.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  if (box && upcoming.length) {
    const list = document.createElement('div');
    list.className = 'event-list';
    upcoming.forEach(event => {
      const card = document.createElement('article');
      const when = document.createElement('span');
      when.className = 'eyebrow';
      when.textContent = new Date(event.date + 'T00:00:00').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });
      const title = document.createElement('h3');
      title.textContent = event.title;
      const detail = document.createElement('p');
      detail.textContent = [event.type, event.location].filter(Boolean).join(' · ');
      card.append(when, title, detail);
      list.appendChild(card);
    });
    box.replaceWith(list);
  }
})();

// Gallery cards are built from gallery-data.js; captions and image paths stay editable there.
(function galleryExperience() {
  const gallery = document.getElementById('social-gallery');
  if (!gallery) return;
  const items = Array.isArray(window.JVF_GALLERY_ITEMS) ? window.JVF_GALLERY_ITEMS : [];
  const count = document.querySelector('.gallery-count strong');

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  items.forEach((item, index) => {
    const card = make('article', 'social-card' + (index % 2 ? ' social-card-offset' : ''));
    card.dataset.galleryCard = '';
    card.dataset.category = item.category || 'community';

    const open = make('button', 'social-card-open');
    open.type = 'button';
    open.dataset.galleryOpen = '';
    open.dataset.full = item.image || '';
    open.dataset.title = item.title || '';
    open.dataset.description = item.description || '';

    const image = make('img');
    image.src = item.image || '';
    image.alt = item.alt || item.title || 'June 16 Veterans-Forum gallery image';
    image.loading = 'lazy';
    open.appendChild(image);
    const view = make('span', 'social-card-view', 'View image ↗');
    open.appendChild(view);

    const copy = make('div', 'social-card-copy');
    copy.appendChild(make('span', 'social-card-tag', item.tag || 'FORUM STORY'));
    copy.appendChild(make('h3', '', item.title || 'Forum story'));
    copy.appendChild(make('p', '', item.description || 'A moment shared by the June 16 Veterans-Forum.'));

    card.append(open, copy);
    gallery.appendChild(card);
  });

  let cards = [...gallery.querySelectorAll('[data-gallery-card]')];
  if (count) count.textContent = String(cards.length).padStart(2, '0');
  if (!cards.length) {
    gallery.appendChild(make('p', 'gallery-empty', 'New Forum photographs will be added here.'));
  }

  const filters = [...document.querySelectorAll('[data-gallery-filter]')];
  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      const selected = filter.dataset.galleryFilter;
      filters.forEach(button => {
        const active = button === filter;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
      if (count) count.textContent = String(cards.filter(card => !card.hidden).length).padStart(2, '0');
    });
  });

  const dialog = document.getElementById('gallery-lightbox');
  const image = document.getElementById('gallery-lightbox-image');
  const title = document.getElementById('gallery-lightbox-title');
  const description = document.getElementById('gallery-lightbox-description');
  const close = dialog?.querySelector('[data-gallery-close]');
  if (!dialog || !image || !title || !description || typeof dialog.showModal !== 'function') return;
  gallery.querySelectorAll('[data-gallery-open]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      image.src = trigger.dataset.full;
      image.alt = trigger.querySelector('img')?.alt || trigger.dataset.title || 'Gallery image';
      title.textContent = trigger.dataset.title || '';
      description.textContent = trigger.dataset.description || '';
      dialog.showModal();
    });
  });
  close?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
})();
