// Fragmentos y retratos acreditados en el diálogo de la sala.
(() => {
  const tracks = [
    {
      id: 'beethoven', title: 'Sinfonía', number: 'n.º 5', name: 'Sinfonía n.º 5',
      given: 'Ludwig van', family: 'Beethoven', catalog: 'Op. 67', movement: 'Allegro con brio',
      part: 'Primer movimiento', context: 'Viena, 1808',
      note: 'Tres notas cortas y una larga. Después de una pausa, la orquesta repite el mismo ritmo un poco más grave.',
      cue: 'Prueba a cantar «ta, ta, ta, taaa». Escucha cuánto dura la última nota antes de que empiece el siguiente grupo.'
    },
    {
      id: 'bach', title: 'Suite para violonchelo', number: 'n.º 1', name: 'Suite para violonchelo n.º 1',
      given: 'Johann Sebastian', family: 'Bach', catalog: 'BWV 1007', movement: 'Preludio',
      part: 'Preludio', context: 'Hacia 1720',
      note: 'Suena un solo violonchelo. Empieza con una nota grave y enseguida sube. Las notas van y vienen como una ola.',
      cue: 'Sigue la nota más grave. Intenta tararearla mientras las demás suben y bajan.'
    },
    {
      id: 'mozart', title: 'Serenata', number: 'n.º 13', name: 'Pequeña serenata nocturna',
      given: 'Wolfgang Amadeus', family: 'Mozart', catalog: 'K. 525', movement: 'Allegro',
      part: 'Primer movimiento', context: 'Viena, 1787',
      note: 'Los instrumentos empiezan juntos con una melodía que sube a saltos. Un momento después se oye una respuesta más ligera y rápida.',
      cue: 'Mueve la mano hacia arriba cuando suba la melodía. Fíjate en el momento en que cambia de dirección.'
    }
  ];
  const get = id => document.getElementById(id);
  const clip = get('clip');
  const play = get('play-clip');
  const seek = get('seek');
  const rows = get('program-list');
  const feature = document.querySelector('.feature');
  let current = 0;
  const number = n => String(n).padStart(2, '0');
  const clock = seconds => '0:' + number(Math.min(30, Math.floor(seconds || 0)));

  function updatePlayer() {
    const playing = !clip.paused && !clip.ended;
    feature.classList.toggle('is-playing', playing);
    play.querySelector('span').textContent = playing ? 'Pausar' : clip.ended ? 'Volver a escuchar' : clip.currentTime ? 'Continuar' : 'Escuchar fragmento';
    get('time-display').textContent = clock(clip.currentTime) + ' / 0:30';
    seek.value = clip.currentTime;
    seek.disabled = !Number.isFinite(clip.duration);
    seek.style.setProperty('--played', (Number(seek.value) / Number(seek.max) * 100) + '%');
    seek.setAttribute('aria-valuetext', clock(clip.currentTime) + ' de 30 segundos');
  }

  function updateSaved() {
    const saved = getFavs().some(item => item.key === 'Obra:' + favoriteTitle());
    const btn = get('save-track');
    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', saved ? 'Quitar obra de mi colección' : 'Guardar obra en mi colección');
    btn.title = btn.getAttribute('aria-label');
  }

  function favoriteTitle() {
    const t = tracks[current];
    return t.name + ' — ' + t.family;
  }

  function selectTrack(index) {
    current = (index + tracks.length) % tracks.length;
    const t = tracks[current];
    const serial = number(current + 1);
    clip.pause();
    clip.src = 'assets/' + t.id + '.mp3';
    clip.load();
    get('audio-status').textContent = '';
    get('sheet-name').textContent = t.title;
    get('sheet-number').textContent = t.number;
    get('sheet-part').textContent = t.part;
    get('sheet-composer').textContent = t.given + ' ' + t.family;
    get('sheet-context').textContent = t.context;
    get('sheet-movement').textContent = t.id === 'bach' ? t.catalog : t.movement;
    get('listening-note').textContent = t.note;
    get('sheet-cue').textContent = t.cue;
    get('portrait').src = 'assets/' + t.id + '.jpg';
    get('cover-given').textContent = t.given;
    get('cover-family').textContent = t.family;
    get('cover-work').textContent = t.name + ' · ' + t.catalog;
    get('sleeve-number').textContent = 'F—' + serial;
    get('record-position').textContent = 'Disco ' + serial + ' / ' + number(tracks.length);
    get('artist-link').textContent = 'Conocer a ' + t.family + ' →';
    Array.from(rows.children).forEach((row,i) => row.setAttribute('aria-pressed', String(i === current)));
    updatePlayer();
    updateSaved();
  }

  tracks.forEach((t, i) => {
    const row = document.createElement('button');
    row.className = 'program-row';
    row.innerHTML = '<span class="track-index">' + number(i+1) + '</span><img alt="" width="54" height="60" src="assets/' + t.id + '.jpg"><span class="program-work"><strong>' + t.name + '</strong><small>' + t.family + ' · ' + t.movement + '</small></span><span class="row-indicator" aria-hidden="true">↗</span>';
    row.onclick = () => {
      selectTrack(i);
      get('work-title').scrollIntoView({block:'center'});
      play.focus({preventScroll:true});
    };
    rows.append(row);
  });

  play.addEventListener('click', async () => {
    if (!clip.paused) { clip.pause(); return; }
    const track = current;
    if (clip.ended) clip.currentTime = 0;
    try {
      get('audio-status').textContent = '';
      await clip.play();
      if (current !== track) return;
      updatePlayer();
    } catch (error) {
      if (error.name !== 'AbortError' && current === track) get('audio-status').textContent = 'No se pudo reproducir el fragmento. Intenta escucharlo de nuevo.';
    }
  });
  ['loadedmetadata','emptied','play','pause','ended','timeupdate'].forEach(type => clip.addEventListener(type, updatePlayer));
  seek.addEventListener('input', () => { if (Number.isFinite(clip.duration)) clip.currentTime = Number(seek.value); });
  get('previous-track').onclick = () => selectTrack(current - 1);
  get('next-track').onclick = () => selectTrack(current + 1);
  get('save-track').onclick = () => saveFavorite('Obra', favoriteTitle(), tracks[current].catalog);
  document.addEventListener('collectionchange', updateSaved);
  get('artist-link').onclick = () => {
    showTab('compositores');
    filtrarComp('todos', document.querySelector('.cfbtn'));
    selComp(tracks[current].id);
  };

  const radio = get('station-audio');
  const radioConsole = get('radio-console');
  const stations = Array.from(document.querySelectorAll('.radio-stations button'));
  const status = get('station-status');
  const signalError = 'Se perdió la señal. Elige la estación de nuevo para reconectar.';
  stations.forEach(button => {
    button.addEventListener('click', async () => {
      const stream = button.dataset.stream;
      radioConsole.hidden = false;
      get('station-name').textContent = button.querySelector('strong').textContent;
      stations.forEach(row => row.setAttribute('aria-pressed', String(row === button)));
      if (radio.src !== stream || radio.error || radio.ended) radio.src = stream;
      radioConsole.scrollIntoView({block:'nearest'});
      try {
        await radio.play();
      } catch (error) {
        if (error.name !== 'AbortError' && radio.src === stream) status.textContent = signalError;
      }
    });
  });
  function updateRadioStatus(event) {
    if (!radio.hasAttribute('src')) {
      radioConsole.hidden = true;
      stations.forEach(row => row.setAttribute('aria-pressed', 'false'));
      return;
    }
    if (radio.error || radio.ended) status.textContent = signalError;
    else if (radio.paused) status.textContent = 'En pausa';
    else if (event.type === 'waiting' || radio.readyState < radio.HAVE_FUTURE_DATA) status.textContent = 'Conectando con la estación…';
    else status.textContent = 'Al aire';
  }
  ['emptied','loadstart','play','playing','waiting','pause','ended','error'].forEach(type => radio.addEventListener(type, updateRadioStatus));

  const nav = Array.from(document.querySelectorAll('.nb[data-tab]'));
  const select = get('section-select');
  nav.forEach(button => {
    select.add(new Option(button.textContent, button.dataset.tab));
    button.onclick = () => showTab(button.dataset.tab);
  });
  select.onchange = () => showTab(select.value);
  function navigateFromLocation() {
    const id = location.hash.slice(1);
    if (id === 'chat') history.replaceState(null, '', '#escucha');
    showTab(nav.some(b => b.dataset.tab === id) ? id : 'escucha');
  }
  window.addEventListener('hashchange', navigateFromLocation);
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', e => {
    if (e.target === dialog && !e.target.closest('.dialog-head')) {
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
    }
  }));
  document.addEventListener('keydown', e => {
    if (e.target.matches('.comp-card, .fc') && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      e.target.click();
    }
  });
  updateThemeButton();
  let featuredDay;
  let midnightTimer;
  function refreshDailyTrack() {
    const now = new Date();
    // Count local calendar dates equally, even when a day lasts 23 or 25 hours.
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    if (day !== featuredDay && (clip.paused || clip.ended)) {
      featuredDay = day;
      const index = (day % tracks.length + tracks.length) % tracks.length;
      if (!clip.hasAttribute('src') || index !== current) selectTrack(index);
    }
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    clearTimeout(midnightTimer);
    midnightTimer = setTimeout(refreshDailyTrack, midnight - now);
  }
  clip.addEventListener('ended', refreshDailyTrack);
  window.addEventListener('pageshow', refreshDailyTrack);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDailyTrack();
  });
  refreshDailyTrack();
  navigateFromLocation();
})();
