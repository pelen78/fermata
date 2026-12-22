// Los textos breves de la maqueta acompañan las fichas completas de Fermata.
const directory = [];
const works = [];
const catalogue = new Map();
const favRoutes = new Map();
const countries = [...new Set(people.map((p) => p.country))].sort((a, b) => a.localeCompare(b, 'es'));
const extraSections = [
  ['program', 'sound', 'Sala de escucha'],
  ['works', 'notes', 'Obras'],
  ['search', 'search', 'Consulta musical'],
];

function addRecord(route, title, note = '', img = '', keywords = [], favorite = null) {
  const terms = [title, note, ...keywords].filter(Boolean);
  const bilingual = (text) => toText(text + ' ' + fermataEnglish(text.replace(/<[^>]*>/g, '')));
  const record = {
    route,
    title,
    note,
    img,
    heading: bilingual(title),
    text: terms.map(bilingual).join(' '),
    favorite,
  };
  catalogue.set(route, record);
  if (favorite) favRoutes.set(favorite.key, route);
  return record;
}
function favorite(type, title, desc = '') {
  return { key: type + ':' + title, type, title, desc };
}
function addWork(route, title, note, work, parent, query) {
  const w = { route, title, note, work, parent, query };
  works.push(w);
  addRecord(route, title, note, '', [work.d, work.t, 'Obra', query], favorite('Obra', title, work.d));
}

function createCatalogue() {
  tracks.forEach((t, i) => {
    const a = listeningNotes[i];
    addRecord(
      'listen:' + i,
      t.title,
      t.name + ' · 30 s',
      t.id,
      [t.stamp, t.query, t.text, a.note, a.cue, 'Obra'],
      favorite('Obra', a.name + ' — ' + a.family, a.catalog),
    );
  });
  stories.forEach((s, i) =>
    addRecord(
      'story:' + i,
      s.title,
      s.subtitle,
      s.image,
      [s.name, s.category, s.query, ...s.paragraphs],
      favorite('Historia', s.name, s.subtitle),
    ),
  );

  // Los 18 retratos extensos y las semblanzas de cada época comparten una sola ficha por persona.
  for (const p of people) {
    const original = COMPOSITORES.find((c) => c.id === p.id);
    const era = ERAS.findIndex((e) => e.id === original.era);
    directory.push({ ...p, era, original, brief: ERAS[era].comp.find((c) => toText(c.n) === toText(p.name)) });
  }
  ERAS.forEach((e, era) => {
    e.comp.forEach((c, j) => {
      if (!directory.some((p) => p.brief === c))
        directory.push({ id: e.id + '-' + j, name: c.n, era, life: c.y, bio: c.note, brief: c });
    });
    addRecord(
      'era:' + era,
      eras[era][0],
      'Época · ' + eras[era][1],
      '',
      [e.name, e.desc, eraFacts[e.id], ...e.caract, eras[era][2], eras[era][3]],
      favorite('Era', e.name, eraFacts[e.id]),
    );
  });
  for (const p of directory) {
    const c = p.original;
    const record = addRecord(
      'person:' + p.id,
      p.name,
      personNote(p),
      idTrack(p.id) >= 0 ? p.id : '',
      [
        'Compositor',
        c?.name,
        p.life,
        p.bio,
        c?.bio,
        c?.tagline,
        c?.curiosidad,
        p.brief?.note,
        ...(p.works || []),
        ...(c?.obras.map((o) => o.t) || []),
      ],
      favorite('Compositor', c?.name || p.name, c?.tagline || p.bio),
    );
    if (c)
      c.obras.forEach((o, i) =>
        addWork('work:' + p.id + '-' + i, o.t + ' · ' + c.name, p.name, o, record, c.name + ' ' + o.t),
      );
  }
  forms.forEach(([name, info, example], i) => {
    const f = FORMAS[i];
    const record = addRecord(
      'form:' + i,
      name,
      'Forma musical',
      '',
      [info, example, f?.desc, f?.sub, ...(f?.movs || [])],
      favorite('Forma', name, f?.sub || info),
    );
    f?.ejemplos.forEach((o, j) => addWork('work:' + f.id + '-' + j, o.t, name, o, record, o.t));
  });
  countries.forEach((name, i) => addRecord('map:' + i, name, 'Mapa musical'));
  paises.forEach((r, i) =>
    addRecord('region:' + i, r.name, 'Mapa musical', '', [r.sub, ...r.comp.flatMap((c) => [c.n, c.note])]),
  );
  [...guideItems, ...extraSections].forEach(([route, , title]) => {
    const topics =
      route === 'decode'
        ? [
            'Opus',
            'BWV',
            'Köchel',
            'movimiento',
            'movement',
            'tonalidad',
            'key',
            'catálogo',
            'catalogue',
            'tempo',
            'apodo',
            'nickname',
            'leer un título',
          ]
        : [];
    addRecord(route, title, 'Explora la guía', '', topics);
  });
  addRecord('radio', 'Radio en vivo', 'Emisoras de música clásica', '', [
    'Live Music',
    ...stations.flatMap(([name, country]) => [name, country, ...stationNotes[name]]),
  ]);
  addRecord('game', 'Juegos', 'Reto musical', '', ['Quiz', '¿Quién soy?', 'Puzzle de nombres']);
}
function toText(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\bn\.\s*[º°]?\s*(?=\d)/g, 'n ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
const recordRow = ({ route, title, note, img }) => entry(route, title, note, img);
const personNote = (p) => [eras[p.era][0], p.country || p.life].join(' · ');
const bioRow = (p) => recordRow(catalogue.get('person:' + p.id));
const bookmark = (route) => `<button class="inline bookmark" data-save="${route}"></button>`;
function youtube(query, href = '') {
  const url = href || 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
  return `<a href="${escapeHtml(url)}" class="link" data-youtube target="_blank" rel="noopener noreferrer">Buscar en YouTube</a>`;
}
function recordings(q, src = {}) {
  return `<div class="reading-actions">${link(src.sp || spotify(q), 'Buscar en Spotify', 'solid')}${youtube(q, src.yt)}</div>`;
}
function personPage(id) {
  const p = getPerson(id),
    t = idTrack(id),
    s = stories.findIndex((x) => x.artist === id),
    c = p.original;
  let html = topLine(eras[p.era][0], p.name, 'person:' + id) + `<div class="hint">${p.life}</div>`;
  if (t >= 0) html += `<img class="banner-art portrait" src="media/hero-${id}.webp" alt="">`;
  html += `<p class="lead">${p.bio}</p>`;
  if (t >= 0) html += entry('listen:' + t, tracks[t].title, 'Escucha guiada · 30 s', id);
  if (s >= 0) html += entry('story:' + s, stories[s].title, 'Historia · 1 min', stories[s].image);
  if (c) {
    html += `<details class="more"><summary>Biografía</summary>
    <p class="hint">${c.life}</p><p><strong>${c.tagline}</strong></p><p>${c.bio}</p>
    <p class="aside">${c.curiosidad}</p></details>
    <h3>Obras para empezar</h3><p class="hint">Elige un título para buscarlo en Spotify.</p>`;
    html += p.works.map((w) => link(spotify(p.name + ' ' + w), icon('notes') + w, 'artlink')).join('');
    html +=
      `<h3>Obras imprescindibles</h3>` +
      c.obras.map((o, j) => entry('work:' + id + '-' + j, o.t, o.d)).join('');
  }
  html += recordings(p.name, p.brief);
  return html + entry('era:' + p.era, 'Explorar ' + eras[p.era][0], eras[p.era][1], '', 'clock');
}
function workPage(route) {
  const w = works.find((w) => w.route === route);
  return (
    topLine('Obra', w.work.t, route) +
    `<div class="hint">${w.note}</div>
   <p class="lead">${w.work.d}</p>` +
    recordings(w.query, w.work) +
    '<h3>Ver ficha</h3>' +
    recordRow(w.parent) +
    '<button class="inline surprise another" data-do="another">' +
    icon('shuffle') +
    'Otra obra</button>'
  );
}
function exampleRow(example) {
  const t = tracks.findIndex(
    (t) => example.endsWith(' · ' + t.title) && example.startsWith(t.name.split(' ').pop()),
  );
  return t >= 0
    ? entry('listen:' + t, example, 'Escucha guiada · 30 s', tracks[t].id)
    : link(spotify(example), icon('notes') + example, 'artlink');
}
function eraPage(i) {
  const e = ERAS[i],
    a = eras[i];
  return `<article class="detail"><h3>${a[0]}</h3><div class="hint">${a[1]} · Fechas aproximadas</div>
 <p class="lead">${a[2]}</p>${bookmark('era:' + i)}<div class="kicker">Prueba con</div>${exampleRow(a[3])}
 <details class="more"><summary>Cómo suena</summary><p class="hint">${e.name} · ${e.years}</p>
 <p>${e.desc}</p><ul>${e.caract.map((c) => '<li>' + c + '</li>').join('')}</ul></details>
 <h3>Compositores clave</h3>${e.comp
   .map((c) => {
     const p = directory.find((p) => p.brief === c);
     return `<div class="era-person">${entry('person:' + p.id, p.name, c.y, idTrack(p.id) >= 0 ? p.id : '')}
   <p>${c.note}</p><div class="listening-links">${youtube(c.n, c.yt)}${link(c.sp || spotify(c.n), 'Spotify')}</div></div>`;
   })
   .join('')}</article>`;
}
function formPage(i) {
  const [name, info, example] = forms[i],
    f = FORMAS[i];
  const head = `<div class="detail"><h3>${name}</h3><p class="lead">${info}</p>${bookmark('form:' + i)}
   <div class="kicker">Prueba con</div>${exampleRow(example)}</div>`;
  if (!f) return head;
  const label =
    {
      sonata: 'Secciones de la forma sonata',
      opera: 'Elementos de la ópera',
      suite: 'Danzas típicas',
      requiem: 'Secciones del réquiem',
    }[f.id] || 'Estructura de movimientos';
  return (
    head +
    `<h3>${f.sub}</h3><p class="lead">${f.desc}</p>
 <details class="more"><summary>${label}</summary><ol>${f.movs.map((m) => '<li>' + m + '</li>').join('')}</ol>
 <p class="aside">${f.example}</p></details>` +
    (f.tempos?.length
      ? `<details class="more"><summary>Tempos italianos</summary><table>${f.tempos.map((row) => '<tr>' + row.map((t) => '<td>' + t + '</td>').join('') + '</tr>').join('')}</table></details>`
      : '') +
    '<h3>Escucha un ejemplo</h3>' +
    f.ejemplos.map((o, j) => entry('work:' + f.id + '-' + j, o.t, o.d)).join('')
  );
}
function mapPage(region, i) {
  const r = paises[i];
  const head =
    topLine('Explora la guía', 'Mapa musical') +
    '<p class="hint">Elige un país para encontrar a los compositores que nacieron allí.</p><img class="banner-art map-art" src="media/ortelius-c.jpg" alt="Mapa histórico de Europa de Abraham Ortelius">';
  const byCountry =
    options(countries, 'map', region ? -1 : i) +
    (region
      ? ''
      : '<h3>' +
        countries[i] +
        '</h3>' +
        directory
          .filter((p) => p.country === countries[i])
          .map(bioRow)
          .join(''));
  const byRegion =
    '<h3>Europa como red de estilos</h3><p class="hint">Selecciona una región para descubrir qué compositores nacieron o trabajaron allí.</p>' +
    options(
      paises.map((r) => r.name),
      'region',
      region ? i : -1,
    );
  if (!region) return head + byCountry + byRegion;
  return (
    head +
    byCountry +
    byRegion +
    `<h3>${r.name}</h3><div class="hint">${r.sub}</div>` +
    r.comp
      .map((c) => {
        const p = directory.find((p) => toText(p.name).endsWith(toText(c.n).split(' ').at(-1)));
        return `<div class="era-person">${p ? entry('person:' + p.id, c.n, c.y) : '<h3>' + c.n + '</h3><div class="hint">' + c.y + '</div>'}<p>${c.note}</p></div>`;
      })
      .join('')
  );
}
function section(type, choice) {
  const i = choice == null ? (type === 'era' ? 2 : 0) : +choice;
  if (type === 'composers')
    return (
      topLine('Directorio', 'Compositores') +
      options(['Todos', ...eras.map((e) => e[0])], type, i) +
      directory
        .filter((p) => !i || p.era === i - 1)
        .map(bioRow)
        .join('')
    );
  if (type === 'form')
    return (
      topLine('Explora la guía', 'Formas musicales') +
      options(
        forms.map((a) => a[0]),
        type,
        i,
      ) +
      formPage(i)
    );
  if (type === 'era')
    return (
      topLine('Explora la guía', 'Épocas musicales') +
      options(
        eras.map((a) => a[0]),
        type,
        i,
      ) +
      `<button class="link compare" data-do="compare" aria-expanded="${i === -1}">${i === -1 ? 'Ocultar todas las épocas' : 'Ver todas las épocas'}</button>` +
      (i === -1 ? eras.map((a, j) => eraPage(j)).join('') : eraPage(i))
    );
  return mapPage(type === 'region', i);
}
function programPage() {
  return (
    topLine('Fermata', 'Sala de escucha') +
    `<h3>Entiende la música clásica con palabras sencillas</h3>
 <p class="lead">Cada día te proponemos una obra. Escucha un fragmento de 30 segundos con una pista para saber en qué fijarte. También puedes conocer a los compositores, recorrer las épocas y jugar a adivinar quién escribió cada pieza.</p>
 <h3>En el programa</h3>` +
    tracks
      .map(
        (t, i) => `<button class="list-item" data-program="${i}" aria-pressed="${slide === i}">
 <img class="thumb" src="media/${t.id}.jpg" alt=""><span><strong>${t.title}</strong><small>${t.name} · ${listeningNotes[i].movement}</small></span>${icon('right')}</button>`,
      )
      .join('') +
    '<button class="inline surprise another" data-do="another">' +
    icon('shuffle') +
    'Obra sorpresa</button>'
  );
}
function worksPage() {
  return (
    topLine('Explora la guía', 'Obras') +
    '<button class="inline surprise" data-do="another">' +
    icon('shuffle') +
    'Obra sorpresa</button>' +
    works.map((w) => entry(w.route, w.work.t, w.note)).join('')
  );
}

// El formato público sigue siendo claveFavs. Los identificadores del prototipo
// se traducen a las mismas claves en ambos idiomas.
let saved = [],
  canWriteFavs = true;
function readCollection() {
  let list = [];
  try {
    list = JSON.parse(localStorage.getItem('claveFavs') || '[]');
    if (!Array.isArray(list)) throw new Error();
    canWriteFavs = true;
  } catch {
    canWriteFavs = false;
    return [];
  }
  const prototype = getStored('saved2', []);
  if (Array.isArray(prototype))
    for (const id of prototype) {
      const f = catalogue.get(id)?.favorite;
      if (f && !list.some((old) => old?.key === f.key)) list.push(f);
    }
  return list;
}
function syncSaved() {
  const cnt = $('#count');
  cnt.hidden = !saved.length;
  cnt.textContent = saved.length;
  $$('[data-save]').forEach((el) => {
    const key = catalogue.get(el.dataset.save).favorite.key;
    const on = saved.some((x) => x?.key === key);
    el.setAttribute('aria-pressed', String(on));
    el.innerHTML = icon('save', on) + (on ? 'Guardado' : 'Guardar');
    el.title = on ? 'Quitar de mi colección' : 'Guardar en mi colección';
  });
}
function setFavs(items) {
  saved = items;
  let persistent = false;
  try {
    if (canWriteFavs) {
      localStorage.setItem('claveFavs', JSON.stringify(saved));
      // Retirar la lista antigua únicamente después de guardar todos los campos.
      const old = getStored('saved2', []);
      if (Array.isArray(old) && old.length)
        saveStored(
          'saved2',
          old.filter((id) => !catalogue.get(id)?.favorite),
        );
      persistent = true;
    }
  } catch {}
  document.dispatchEvent(new Event('collectionchange'));
  return persistent;
}
function updateCollection(key, record = null) {
  const removing = saved.some((item) => item?.key === key);
  const items = removing ? saved.filter((item) => item?.key !== key) : [record, ...saved];
  const persistent = setFavs(items);
  message(
    !persistent
      ? 'Se conserva durante esta visita'
      : removing
        ? 'Quitado de Mi colección'
        : 'Guardado en Mi colección',
  );
}
function toggleSave(route) {
  const f = catalogue.get(route).favorite;
  updateCollection(f.key, f);
}
function savedPage() {
  const heading = topLine('Tu selección', 'Mi colección');
  if (!saved.length)
    return (
      heading +
      '<div class="empty">' +
      icon('save') +
      '<h3>¿Qué te gustaría volver a escuchar?</h3><p class="hint">Usa Guardar en una obra, una historia o un compositor para tenerlo aquí.</p></div>' +
      entry('listen:' + slide, tracks[slide].title, tracks[slide].name, tracks[slide].id)
    );
  return (
    heading +
    '<p class="hint">Tus favoritos se guardan en este navegador.</p>' +
    saved
      .map((item, i) => {
        const row = catalogue.get(favRoutes.get(item?.key)),
          title = escapeHtml(item?.title || item?.key);
        const info = row
          ? recordRow(row)
          : `<div class="list-item"><span><strong>${title}</strong><small>${escapeHtml(item?.type)} · ${escapeHtml(item?.desc)}</small></span></div>`;
        return `<div class="saved-row">${info}<button class="link" data-remove="${i}" aria-label="Quitar ${title}">Quitar</button></div>`;
      })
      .join('')
  );
}
function setupCollection() {
  saved = readCollection();
  document.addEventListener('collectionchange', () => {
    if (stack.at(-1) === 'saved') draw(false);
    else syncSaved();
  });
  window.addEventListener('storage', (e) => {
    if (e.key === 'claveFavs' || e.key === 'fermata.saved2' || e.key === null) {
      saved = readCollection();
      document.dispatchEvent(new Event('collectionchange'));
    }
  });
}
