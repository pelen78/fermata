const $ = (s, root = document) => root.querySelector(s),
  $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icons = {
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  search: '<circle cx="10.8" cy="10.8" r="7.7"/><path d="m16.5 16.5 5 5"/>',
  radio:
    '<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M7.5 7.4a6.5 6.5 0 0 0 0 9.2m9-9.2a6.5 6.5 0 0 1 0 9.2M4.4 4.4a10.8 10.8 0 0 0 0 15.2m15.2-15.2a10.8 10.8 0 0 1 0 15.2"/>',
  sound: '<path d="M1.8 10v4M5.2 7v10M8.6 3v18M12 8v8M15.4 5v14M18.8 7v10M22.2 10v4"/>',
  save: '<path d="M5.5 4q0-1.6 1.6-1.6h9.8q1.6 0 1.6 1.6v17.2l-6.5-4-6.5 4Z"/>',
  play: '<path d="M6.8 4.4c0-1.4.9-1.9 2.1-1.2l12 7.5c1.2.8 1.2 1.8 0 2.6l-12 7.5c-1.2.7-2.1.2-2.1-1.2Z" stroke="none" fill="currentColor"/>',
  pause: '<path d="M7.5 5v14m9-14v14" stroke-width="4.6" />',
  book: '<path d="M12 5.3c-2.7-2-6.4-2.3-10-1v15c3.6-1.3 7.3-1 10 1 2.7-2 6.4-2.3 10-1v-15c-3.6-1.3-7.3-1-10 1Zm0 0v14.5"/>',
  shuffle:
    '<path d="M3 5h2c5 0 8 14 13 14h3m-3.5-3.5L21 19l-3.5 3.3M3 19h2c1.7 0 3.3-1.8 4.8-4.1m4.1-6C15.3 6.6 16.4 5 18 5h3m-3.5-3.3L21 5l-3.5 3.5"/>',
  clock: '<circle cx="12" cy="12" r="9.3"/><path d="M12 6.1V12l4.1 2.5"/>',
  pen: '<path d="M4.5 19.5C3 12 14 .7 22 2c.2 4-1.9 8-5.3 11.5l-5 .5 2.5 1.7a18 18 0 0 1-9.7 3.8ZM2 22 15 9"/>',
  notes:
    '<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="5.8" cy="18" rx="3.2" ry="2.7"/><ellipse cx="17.8" cy="16" rx="3.2" ry="2.7"/>',
  globe:
    '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19M4.7 6c4 2 10.6 2 14.6 0M4.7 18c4-2 10.6-2 14.6 0"/>',
  pages: '<path d="M5 2h11l4 4v16H5zM9 8h4M9 12h7M9 16h7"/>',
  game: '<path d="M12 6C8 6 5 3 3 10L1.5 17C1 21 4 21 7.4 17h9.2c3.4 4 6.4 4 5.9 0L21 10c-2-7-5-4-9-4ZM5 11h5M7.5 8.5v5M15.5 12h.1M18 10h.1"/>',
  moon: '<path d="M21 13.6A9.4 9.4 0 0 1 10.4 3 9.3 9.3 0 1 0 21 13.6Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20m0-16-1.5 1.5M5.5 18.5 4 20"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
};
function icon(name, fill = false) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
    (fill ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
    icons[name] +
    '</svg>'
  );
}
$$('[data-i]').forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const music = $('#music'),
  broadcast = $('#broadcast'),
  panel = $('#panel'),
  inner = $('#inner');
let slide = 0,
  current = -1,
  stack = [],
  toastTimer;
const getPerson = (id) => directory.find((p) => p.id === id);
const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const idTrack = (id) => tracks.findIndex((t) => t.id === id);
const getStored = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('fermata.' + key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const saveStored = (key, value) => {
  try {
    localStorage.setItem('fermata.' + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
function message(str) {
  clearTimeout(toastTimer);
  let el = panel.open ? $('#alert') : $('#toast');
  el.textContent = str;
  el.classList.add('show');
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}
const storyCard = (s, i) =>
  '<button class="story" data-open="story:' +
  i +
  '"><span class="art"><img loading="lazy" src="media/' +
  s.image +
  '.jpg" alt=""></span><span><span class="kicker">' +
  s.category +
  ' · 1 min de lectura</span><strong>' +
  s.title +
  '</strong><small>' +
  s.subtitle +
  '</small></span></button>';
const menuRow = (q) => '<button data-open="' + q[0] + '">' + icon(q[1]) + q[2] + '</button>';
function decoder(idx) {
  return (
    '<div class="keys">' +
    keys
      .map(([key], j) => '<button data-key="' + j + '" aria-pressed="' + (idx === j) + '">' + key + '</button>')
      .join('') +
    '</div><p class="explain" aria-live="polite"><strong>' +
    keys[idx][1] +
    '</strong>' +
    keys[idx][2] +
    '</p>'
  );
}
const entry = (id, title, note = '', img = '', ico = '') =>
  '<button class="list-item" data-open="' +
  id +
  '">' +
  (img ? '<img class="thumb" src="media/' + img + '.jpg" alt="">' : ico ? icon(ico) : '') +
  '<span><strong>' +
  title +
  '</strong>' +
  (note ? '<small>' + note + '</small>' : '') +
  '</span>' +
  icon('right') +
  '</button>';
function topLine(label, title, key = '') {
  return (
    '<div class="kicker">' +
    label +
    '</div><div class="title-row"><h2 id="panelTitle">' +
    title +
    '</h2></div>' +
    (key ? '<button class="inline bookmark" data-save="' + key + '"></button>' : '')
  );
}
const spotify = (q) => 'https://open.spotify.com/search/' + encodeURIComponent(q);
function link(url, label, css = 'link') {
  return (
    '<a class="' + css + '" target="_blank" rel="noopener noreferrer" href="' + url + '">' + label + '</a>'
  );
}
function options(arr, tag, index) {
  return (
    '<div class="chips">' +
    arr
      .map(
        (name, j) =>
          '<button class="chip" data-choice="' +
          tag +
          ':' +
          j +
          '" aria-pressed="' +
          (index === j) +
          '">' +
          name +
          '</button>',
      )
      .join('') +
    '</div>'
  );
}
function credits() {
  const wiki = 'https://commons.wikimedia.org/wiki/File:',
    cc = link('https://creativecommons.org/licenses/by-sa/2.0/', 'CC BY-SA 2.0');
  const arts = [
    [
      'Canaletto · El Gran Canal de Venecia',
      'The_Grand_Canal%2C_Venice_by_Canaletto%2C_Grasset_Collection.jpg',
    ],
    ['Barbara Krafft · Mozart', 'Barbara_Krafft_-_Portr%C3%A4t_Wolfgang_Amadeus_Mozart_(1819).jpg'],
    [
      'William Michael Harnett · The Old Violin',
      'William_Michael_Harnett,_The_Old_Violin,_1886,_NGA_79531.jpg',
    ],
    ['Abraham Ortelius · Europae', 'Theatrum_Orbis_Terrarum_-_Europae.jpg'],
    ['Edgar Degas · Bailarinas azules', 'Edgar_Degas_-_Blue_Dancers_%281898_Pushkin_Museum%29.jpg'],
    ['Claude Monet · Nenúfares', 'Nymph%C3%A9as_%281906%29_Claude_Monet_%28W_1686%29.jpg'],
    ['Joseph Karl Stieler · Beethoven', 'Beethoven.jpg'],
    ['Elias Gottlob Haussmann · Bach', 'Johann_Sebastian_Bach.jpg'],
    ['Joseph Lange · Mozart', 'Mozart-Lange.jpg'],
  ];
  return (
    topLine('Fermata', 'Créditos') +
    '<div class="refs"><p>Selección musical y directorio basados en ' +
    link('https://pelen78.github.io/fermata/', 'Fermata, guía de música clásica') +
    '. Las tres ilustraciones panorámicas se crearon con IA para esta maqueta.</p><h3>Grabaciones</h3><p>Se reproducen los fragmentos de 30 segundos con fundido final de Fermata. Cada uno mantiene la licencia de la grabación de origen.</p><p>' +
    link(
      wiki + 'Ludwig_van_Beethoven_-_Symphonie_5_c-moll_-_1._Allegro_con_brio.ogg',
      'Beethoven · Sinfonía n.º 5',
    ) +
    '. Orquesta Sinfónica de Fulda, dirección de Simon Schindler. ' +
    cc +
    '.</p><p>' +
    link(wiki + 'Bach_Cello_Suite_1_Prelude_(BWV_1007)_Played_by_Chris.ogg', 'Bach · Preludio') +
    '. Violonchelo de Fopseh. ' +
    link('https://creativecommons.org/publicdomain/zero/1.0/', 'CC0') +
    '.</p><p>' +
    link(wiki + 'Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg', 'Mozart · Pequeña serenata nocturna') +
    '. Advent Chamber Orchestra, dirección de Roxanna Pavel Goldstein. ' +
    cc +
    '.</p><h3>Imágenes de dominio público</h3>' +
    arts.map(([n, u]) => '<p>' + link(wiki + u, n) + '</p>').join('') +
    '<h3>Tipografías</h3><p>' +
    link('fonts/OFL-newsreader.txt', 'Newsreader') +
    ' y ' +
    link('fonts/OFL-dmsans.txt', 'DM Sans') +
    ' · SIL Open Font License.</p></div>'
  );
}

function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  const label = dark ? 'Modo claro' : 'Modo oscuro';
  const symbol = icon(dark ? 'sun' : 'moon');
  $('#theme').innerHTML = symbol + label;
  const b = $('[data-do="panel-theme"]');
  b.setAttribute('aria-label', label);
  b.innerHTML = symbol;
  $('meta[name="theme-color"]').content = dark ? '#0e1824' : '#faf9f5';
}
function restoreTheme() {
  let value;
  try {
    value = localStorage.getItem('claveTheme');
  } catch {}
  setTheme(value ? value === 'dark' : getStored('dark', false));
}
function changeTheme() {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try {
    localStorage.setItem('claveTheme', dark ? 'dark' : 'light');
  } catch {}
  saveStored('dark', dark);
}

const routes = {
  eras: 'era',
  formas: 'form',
  compositores: 'composers',
  nombres: 'decode',
  mapa: 'map',
  juegos: 'game',
  radio: 'radio',
  chat: 'search',
  coleccion: 'saved',
  historias: 'stories',
  programa: 'program',
  obras: 'works',
  creditos: 'credits',
};
const historyTrail = [];
const menuItems = [...guideItems, ...extraSections];

function build(key) {
  const [type, id] = key.split(':');
  switch (type) {
    case 'menu':
      return (
        topLine('Fermata', 'Menú') +
        [
          ...menuItems,
          ['game', 'game', 'Juegos'],
          ['radio', 'radio', 'Radio en vivo'],
          ['saved', 'save', 'Mi colección'],
          ['credits', 'pages', 'Créditos'],
        ]
          .map(([a, b, c]) => entry(a, c, '', '', b))
          .join('')
      );
    case 'saved':
      return savedPage();
    case 'search':
      return searchPage();
    case 'youtube':
      return videoPage();
    case 'listen':
      return trackPage(+id);
    case 'person':
      return personPage(id);
    case 'work':
      return workPage(key);
    case 'works':
      return worksPage();
    case 'program':
      return programPage();
    case 'story':
      return storyPage(+id);
    case 'stories':
      return topLine('Lecturas', 'Historias para escuchar') + stories.map(storyCard).join('');
    case 'radio':
      return radioPage();
    case 'game':
      return gamesPage();
    case 'credits':
      return credits();
    case 'decode':
      return readingPage();
    default:
      return section(type, id);
  }
}
function draw(reset = true) {
  const key = stack.at(-1);
  $('.back', panel).hidden = stack.length < 2;
  $('.mark', panel).hidden = stack.length > 1;
  inner.innerHTML = build(key);
  $('#alert').classList.remove('show');
  if (key === 'search') setupSearch();
  if (key === 'youtube') loadVideos();
  if (key === 'decode') showReadingAnswer();
  syncSaved();
  syncAudio();
  syncRadio();
  if (!panel.open) {
    panel.showModal();
    document.body.classList.add('locked');
  }
  if (reset) {
    panel.scrollTop = 0;
    const title = $('#panelTitle');
    title.tabIndex = -1;
    (key === 'search' ? $('#find') : title).focus({ preventScroll: true });
  }
}
function openPage(key, fromLocation = false) {
  const prev = stack.at(-1);
  if (prev === key) return;
  if (prev) {
    historyTrail.push({
      scroll: panel.scrollTop,
      focus: $$('button,a,input,summary', inner).indexOf(document.activeElement),
      details: $$('details', inner).map((d) => d.open),
    });
  }
  if (key === 'search') searchTerm = '';
  if (key === 'game') beginGames();
  if (key === 'decode') {
    reading.example = 0;
    reading.part = Number($('#decode [aria-pressed=true]').dataset.key);
  }
  if (key.startsWith('listen:')) {
    const track = Number(key.split(':')[1]);
    if (track !== slide) showSlide(track);
  }
  if (!fromLocation && (!prev || prev === 'menu')) {
    const hash = Object.keys(routes).find((h) => routes[h] === key);
    if (hash) {
      // Tras volver al menú móvil solo hay que sustituir la sección anterior.
      const replace = prev === 'menu' && history.state?.fermataPanel;
      if (replace) history.replaceState({ fermataPanel: true }, '', '#' + hash);
      else history.pushState({ fermataPanel: true }, '', '#' + hash);
    }
  }
  if (!$('#drop').hidden) $('[data-do="explore"]').focus({ preventScroll: true });
  hideMenu();
  stack.push(key);
  draw();
}
function back() {
  if (stack.length < 2) return closePage();
  if (stack.pop() === 'game') stopChallenge();
  const previous = historyTrail.pop();
  draw();
  $$('details', inner).forEach((el, i) => (el.open = previous.details[i]));
  panel.scrollTop = previous.scroll;
  $$('button,a,input,summary', inner)[previous.focus]?.focus({ preventScroll: true });
}
function closePage(navigating = false) {
  if (stack.includes('game')) stopChallenge();
  if (panel.open) panel.close();
  stack = [];
  historyTrail.length = 0;
  inner.replaceChildren();
  document.body.classList.remove('locked');
  if (current !== slide) showSlide(current);
  refreshDailyTrack();
  if (!navigating && Object.hasOwn(routes, location.hash.slice(1))) {
    if (history.state?.fermataPanel) history.back();
    else history.replaceState(null, '', '#escucha');
  }
}
function navigate() {
  const hash = location.hash.slice(1);
  if (panel.open) closePage(true);
  if (Object.hasOwn(routes, hash)) openPage(routes[hash], true);
  else if (idTrack(hash) >= 0) showSlide(idTrack(hash));
  else if (hash === 'escucha' || hash === 'inicio') window.scrollTo(0, 0);
}
function choose(key) {
  stack[stack.length - 1] = key;
  draw(false);
  const target = $('.chip[aria-pressed=true]', inner) || $('.compare', inner);
  target.focus({ preventScroll: true });
  if (
    target.getBoundingClientRect().top > panel.getBoundingClientRect().bottom ||
    target.getBoundingClientRect().top < $('.dialog-nav').getBoundingClientRect().bottom
  )
    target.scrollIntoView({ block: 'center' });
}
function surprise(onlyWorks = false) {
  const last = getStored('last', null);
  const choices = [...catalogue.keys()].filter(
    (k) =>
      (onlyWorks ? k.startsWith('work:') : /^(work|story|listen|person):/.test(k)) &&
      k !== 'listen:' + slide &&
      k !== last &&
      k !== stack.at(-1),
  );
  const pick = choices[Math.floor(Math.random() * choices.length)];
  saveStored('last', pick);
  if (stack.at(-1)?.startsWith('work:')) {
    stack[stack.length - 1] = pick;
    draw();
  } else openPage(pick);
}
function action(s) {
  switch (s) {
    case 'close':
      return closePage();
    case 'back':
      return back();
    case 'start':
      hideMenu();
      if (location.hash) history.replaceState(null, '', '#escucha');
      return window.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    case 'explore':
      $('#drop').hidden = !$('#drop').hidden;
      return $('[data-do="explore"]').setAttribute('aria-expanded', String(!$('#drop').hidden));
    case 'prev':
      return showSlide(slide - 1);
    case 'next':
      return showSlide(slide + 1);
    case 'stop':
      return stopRadio();
    case 'radio-pause':
      return broadcast.paused ? resumeRadio() : broadcast.pause();
    case 'surprise':
      return surprise();
    case 'another':
      return surprise(true);
    case 'theme':
    case 'panel-theme':
      return changeTheme();
    case 'language':
      return changeLanguage();
    case 'compare':
      return choose(stack.at(-1) === 'era:-1' ? 'era:2' : 'era:-1');
  }
}
panel.addEventListener('cancel', (ev) => {
  ev.preventDefault();
  closePage();
});
panel.addEventListener('click', (ev) => {
  const r = panel.getBoundingClientRect();
  if (
    ev.target === panel &&
    (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)
  )
    closePage();
});
function hideMenu() {
  $('#drop').hidden = true;
  $('[data-do="explore"]').setAttribute('aria-expanded', 'false');
}
document.addEventListener('click', (ev) => {
  if (!ev.target.closest('.navmore')) hideMenu();
  const b = ev.target.closest('button,[data-do]');
  if (!b) return;
  const d = b.dataset;
  if (d.do) {
    ev.preventDefault();
    return action(d.do);
  }
  if (d.open) return openPage(d.open);
  if (d.save) return toggleSave(d.save);
  if (d.play != null) return play(+d.play);
  if (d.slide != null) return showSlide(+d.slide);
  if (d.at != null) {
    useTrack(+d.listen);
    music.currentTime = +d.at;
    startMusic();
    syncAudio();
    return;
  }
  if (d.key != null) {
    const el = b.parentElement.parentElement;
    el.innerHTML = decoder(+d.key);
    $$('button', el)[+d.key].focus({ preventScroll: true });
    return;
  }
  if (d.choice) return choose(d.choice);
  if (d.program != null) {
    closePage();
    showSlide(+d.program);
    $('#mainPlayer button').focus();
    return;
  }
  if (d.remove != null) {
    updateCollection(saved[+d.remove].key);
    ($$('[data-remove]')[Math.min(+d.remove, saved.length - 1)] || $('[data-do=close]')).focus();
    return;
  }
  if (d.radio != null) return playRadio(+d.radio);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#drop').hidden) {
    hideMenu();
    $('[data-do="explore"]').focus();
  }
  if (e.target.tagName === 'INPUT' || panel.open) return;
  if (e.key === '/') {
    e.preventDefault();
    openPage('search');
  }
  if (e.target.closest('.hero') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    showSlide(slide + (e.key === 'ArrowLeft' ? -1 : 1));
  }
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.navmore')) hideMenu();
});
let finger;
$('.hero').addEventListener(
  'touchstart',
  (e) => {
    finger = e.target.closest('.wave,button') ? null : e.touches[0];
  },
  { passive: true },
);
$('.hero').addEventListener(
  'touchend',
  (e) => {
    if (!finger) return;
    let x = e.changedTouches[0].clientX - finger.clientX,
      y = e.changedTouches[0].clientY - finger.clientY;
    if (Math.abs(x) > 60 && Math.abs(y) < 50) showSlide(slide + (x < 0 ? 1 : -1));
    finger = null;
  },
  { passive: true },
);
createCatalogue();
setupCollection();
restoreTheme();
$('#drop').innerHTML =
  menuItems.map(menuRow).join('') +
  '<button data-do="language">' +
  icon('globe') +
  '<span data-verbatim id="switch-language"></span></button>';
syncLanguageButton();
$('#stories').innerHTML = stories.map(storyCard).join('');
$('#dots').innerHTML = tracks
  .map((t, i) => '<button data-slide="' + i + '" aria-label="Mostrar ' + t.title + '"></button>')
  .join('');
$('#decode').innerHTML = decoder(0);
setupAudio();
window.addEventListener('hashchange', navigate);
navigate();
