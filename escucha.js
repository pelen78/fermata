function player(i) {
  const t = tracks[i];
  const b = waves[t.id]
    .map(
      (a, j) =>
        '<rect class="bar" x="' +
        j * 4 +
        '" y="' +
        (50 - a / 2) +
        '" width="2.5" height="' +
        a +
        '" rx="1.2"/>',
    )
    .join('');
  return (
    '<div class="player" data-track="' +
    i +
    '"><button class="round play" data-play="' +
    i +
    '" aria-label="Reproducir fragmento">' +
    icon('play') +
    '</button><div class="wave"><svg aria-hidden="true" viewBox="0 0 428 100" preserveAspectRatio="none">' +
    b +
    '</svg><input type="range" aria-label="Posición del fragmento en segundos" min="0" step="0.1" max="30" value="0"></div><div class="clock"><time>0:00</time><span>/</span><span>0:30</span></div></div>'
  );
}
function syncAudio() {
  const live = !music.paused && !music.ended;
  $$('.player').forEach((p) => {
    const active = +p.dataset.track === current,
      pos = active ? Math.min(30, music.currentTime || 0) : 0,
      btn = $('button', p),
      playing = active && live;
    if (btn.dataset.running !== String(playing)) {
      btn.dataset.running = playing;
      btn.innerHTML = icon(playing ? 'pause' : 'play');
      btn.setAttribute(
        'aria-label',
        playing ? 'Pausar fragmento' : pos > 29.9 ? 'Repetir fragmento' : 'Reproducir fragmento',
      );
    }
    $('time', p).textContent = '0:' + String(Math.floor(pos + 0.019)).padStart(2, '0');
    $('input', p).value = pos;
    $('input', p).setAttribute('aria-valuetext', $('time', p).textContent + ' de 30 segundos');
    const n = Math.round((pos / 30) * 107);
    if (p.dataset.n !== String(n)) {
      $$('.bar', p).forEach((el, i) => el.classList.toggle('played', i < n));
      p.dataset.n = n;
    }
  });
  const cues = $$('.cue');
  cues.forEach((el, i) => {
    let on =
      +el.dataset.listen === current &&
      music.currentTime >= +el.dataset.at &&
      (!cues[i + 1] || music.currentTime < +cues[i + 1].dataset.at);
    el.setAttribute('aria-current', String(on));
  });
}
function useTrack(i) {
  if (i !== current) {
    music.pause();
    current = i;
    music.src = 'media/' + tracks[i].id + '.mp3';
    music.load();
  }
}
function startMusic() {
  stopRadio();
  music.play().catch((e) => {
    if (e.name !== 'AbortError') message('No se pudo reproducir. Intenta de nuevo.');
  });
}
function play(i) {
  useTrack(i);
  if (!music.paused) music.pause();
  else {
    if (music.ended || music.currentTime >= 29.95) music.currentTime = 0;
    startMusic();
  }
  syncAudio();
}
function showSlide(i) {
  const refocus = document.activeElement.closest('#featureCopy button')
    ? '.hero-author'
    : document.activeElement.closest('#mainPlayer button')
      ? '#mainPlayer button'
      : null;
  slide = (i + tracks.length) % tracks.length;
  const t = tracks[slide];
  if (slide !== current) useTrack(slide);
  $('.hero').dataset.slide = slide;
  $$('.scenes img').forEach((img, j) => img.classList.toggle('active', slide === j));
  const el = $('#featureCopy');
  el.classList.remove('reveal');
  el.innerHTML =
    '<h1>' +
    t.display +
    '</h1><button class="hero-author" data-open="person:' +
    t.id +
    '">' +
    t.name +
    '</button><p>' +
    t.text +
    '</p>';
  $('#featureLabel').textContent = slide === featuredTrack ? 'Obra del día' : 'Escucha guiada';
  requestAnimationFrame(() => el.classList.add('reveal'));
  $('#mainPlayer').innerHTML = player(slide);
  $('#guideButton').dataset.open = 'listen:' + slide;
  $('#featureSave').dataset.save = 'listen:' + slide;
  $$('#dots button').forEach((el, j) => el.setAttribute('aria-current', String(j === slide)));
  syncSaved();
  syncAudio();
  if (refocus) $(refocus).focus({ preventScroll: true });
}
function trackPage(i) {
  const t = tracks[i];
  return (
    topLine('Guía de escucha', t.title, 'listen:' + i) +
    '<button class="byline" data-open="person:' +
    t.id +
    '">' +
    t.name +
    '</button><div class="hint">' +
    t.stamp +
    '</div><div class="lightPlayer">' +
    player(i) +
    '</div><p class="lead">' +
    t.intro +
    '</p><h3>Qué escuchar</h3><p class="hint">Toca un momento para escucharlo de nuevo.</p><div class="cues">' +
    t.notes
      .map(
        ([n, title, copy]) =>
          '<button class="cue" data-at="' +
          n +
          '" data-listen="' +
          i +
          '"><time>0:' +
          String(n).padStart(2, '0') +
          '</time><span><strong>' +
          title +
          '</strong>' +
          copy +
          '</span></button>',
      )
      .join('') +
    '</div><p class="lead">' +
    t.read +
    '</p>' +
    listeningExtras(i) +
    '<h3>Conoce al compositor</h3>' +
    bioRow(getPerson(t.id))
  );
}
function storyPage(i) {
  const s = stories[i];
  return (
    topLine(s.category + ' · 1 min de lectura', s.title, 'story:' + i) +
    '<div class="hint">' +
    s.subtitle +
    '</div><img class="banner-art" src="media/' +
    s.image +
    '.jpg" alt="' +
    (i ? 'Nenúfares, de Claude Monet' : 'Bailarinas azules, de Edgar Degas') +
    '"><div class="reading">' +
    s.paragraphs.map((p) => '<p>' + p + '</p>').join('') +
    '</div><div class="reading-actions">' +
    link(spotify(s.query), 'Buscar en Spotify', 'solid') +
    (s.href ? link(s.href, 'Ver el ballet en YouTube') : youtube(s.query)) +
    '</div><h3>Sobre el compositor</h3>' +
    bioRow(getPerson(s.artist)) +
    '<p class="source">Más información en ' +
    link(s.more, s.source) +
    '</p>'
  );
}

function listeningExtras(i) {
  const a = listeningNotes[i],
    t = tracks[i];
  return `<details class="more"><summary>Notas de escucha</summary>
  <p class="hint">${a.title} ${a.number} · ${a.part} · ${a.context}</p><p>${a.note}</p><p class="aside">${a.cue}</p></details>
  <div class="reading-actions">${link(spotify(t.query), 'Buscar la obra completa en Spotify', 'solid')}${youtube(t.query)}</div>`;
}

let featuredDay, featuredTrack, midnightTimer;
// Se cuentan días del calendario local, incluso cuando cambia el horario.
function refreshDailyTrack() {
  const now = new Date(),
    day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
  if (day !== featuredDay && (music.paused || music.ended) && !panel.open) {
    featuredDay = day;
    featuredTrack = ((day % tracks.length) + tracks.length) % tracks.length;
    const requested = current < 0 ? idTrack(location.hash.slice(1)) : -1;
    showSlide(requested < 0 ? featuredTrack : requested);
  }
  clearTimeout(midnightTimer);
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  midnightTimer = setTimeout(refreshDailyTrack, midnight - now);
}

let station = -1,
  radioTimer,
  radioStatus = '';
function radioPage() {
  return (
    topLine('Sala de escucha', 'Radio en vivo') +
    `<p class="hint">Elige una estación. Puedes seguir escuchando mientras lees.</p>
 <div id="liveNote" role="status"></div><div id="console" role="group" aria-label="Radio clásica en vivo" hidden>
 <strong id="tuned"></strong><span class="hint" role="status" id="signal"></span>
 <div class="volume"><button class="round" data-do="radio-pause"></button>
 <label for="level">Volumen</label><input id="level" type="range" min="0" max="1" value="${broadcast.volume}" step="0.05">
 <button class="round" aria-label="Detener radio" data-do="stop">${icon('stop')}</button></div></div><div role="group" aria-label="Elige una estación y escucha su programación aquí mismo.">` +
    stations
      .map(([n, c], i) => {
        const [origin, copy] = stationNotes[n];
        return `<button class="list-item station" data-radio="${i}" aria-controls="broadcast">${icon('radio')}<span><strong>${n}</strong><small>${origin}</small><small>${copy}</small></span><span class="radioIcon">${icon('play')}</span></button>`;
      })
      .join('') +
    '</div>'
  );
}
function syncRadio(status = radioStatus) {
  radioStatus = status;
  const bar = $('#radioBar'),
    tuned = station >= 0;
  bar.hidden = !tuned;
  document.body.classList.toggle('live-on', tuned);
  if (tuned)
    bar.innerHTML =
      icon('radio') +
      '<button data-open="radio">' +
      stations[station][0] +
      ' · ' +
      status +
      '</button><button class="round" aria-label="Detener radio" data-do="stop">' +
      icon('stop') +
      '</button>';
  const box = $('#console');
  if (!box) return;
  box.hidden = !tuned;
  if (tuned) {
    $('#tuned').innerHTML = link(stations[station][3], stations[station][0]);
    $('#signal').textContent = status;
    const b = $('[data-do="radio-pause"]');
    b.innerHTML = icon(broadcast.paused ? 'play' : 'pause');
    b.setAttribute('aria-label', broadcast.paused ? 'Escuchar' : 'Pausar');
  }
  $$('.station').forEach((el, i) => {
    el.setAttribute('aria-pressed', String(station === i));
    $('.radioIcon', el).innerHTML = icon(station === i ? 'stop' : 'play');
  });
}
function stopRadio() {
  clearTimeout(radioTimer);
  station = -1;
  broadcast.pause();
  if (broadcast.hasAttribute('src')) {
    broadcast.removeAttribute('src');
    broadcast.load();
  }
  syncRadio('');
}
function unavailable(i) {
  if (i !== station || i < 0) return;
  stopRadio();
  const msg = 'Se perdió la señal. Elige la estación de nuevo para reconectar.';
  if ($('#liveNote')) $('#liveNote').innerHTML = msg + ' ' + link(stations[i][3], 'Abrir la emisora');
  else message(msg);
}
function resumeRadio() {
  const chosen = station;
  music.pause();
  clearTimeout(radioTimer);
  radioTimer = setTimeout(() => unavailable(chosen), 15000);
  broadcast.play().catch((e) => {
    if (e.name !== 'AbortError') unavailable(chosen);
  });
  syncRadio('Conectando…');
}
function playRadio(i) {
  if (i === station) return stopRadio();
  stopRadio();
  station = i;
  $('#liveNote').textContent = '';
  broadcast.src = stations[i][2];
  resumeRadio();
  $('#console').scrollIntoView({ block: 'nearest' });
}
function setupAudio() {
  // La edición publicada de Fermata empieza por WQXR.
  stations.sort(([a], [b]) => Object.keys(stationNotes).indexOf(a) - Object.keys(stationNotes).indexOf(b));
  for (const e of ['timeupdate', 'play', 'pause', 'ended', 'loadedmetadata', 'seeked'])
    music.addEventListener(e, syncAudio);
  music.addEventListener('play', () => {
    if (station >= 0) stopRadio();
  });
  broadcast.addEventListener('play', () => {
    if (!broadcast.paused) music.pause();
  });
  broadcast.addEventListener('playing', () => {
    clearTimeout(radioTimer);
    if (station >= 0) syncRadio('En vivo');
  });
  broadcast.addEventListener('waiting', () => {
    if (station >= 0 && !broadcast.paused) syncRadio('Conectando…');
  });
  broadcast.addEventListener('pause', () => {
    if (station >= 0 && broadcast.paused) {
      clearTimeout(radioTimer);
      syncRadio('En pausa');
    }
  });
  broadcast.addEventListener('error', () => {
    if (broadcast.error) unavailable(station);
  });
  broadcast.addEventListener('ended', () => unavailable(station));
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.closest('.wave')) {
      useTrack(+t.closest('.player').dataset.track);
      music.currentTime = Number(t.value);
      syncAudio();
    }
    if (t.id === 'level') broadcast.volume = Number(t.value);
  });
  music.addEventListener('ended', refreshDailyTrack);
  window.addEventListener('pageshow', refreshDailyTrack);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDailyTrack();
  });
  refreshDailyTrack();
}
