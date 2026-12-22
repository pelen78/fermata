// Cada juego conserva su partida al cambiar de pestaña o de idioma.
const gameNames = ['Reto musical', 'Quiz', '¿Quién soy?', 'Puzzle de nombres'];
const rounds = [];
let gameMode = 0;
function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function newRound(mode) {
  const questions = [
    () => quiz.map(([q, opts, ans, exp, track]) => ({ q, opts, ans, exp, track })),
    () => shuffled(quizPreguntas).slice(0, 10),
    () => shuffled(COMPOSITORES).slice(0, 8),
    () => shuffled(pzPuzzles),
  ][mode]();
  return { questions, index: 0, score: 0, answer: null, hints: 1, pieces: null, slots: [], guess: '' };
}
function stopChallenge() {
  if (gameMode !== 0) return;
  music.pause();
  music.currentTime = 0;
}
function beginGames() {
  gameMode = 0;
  stopChallenge();
  rounds[gameMode] ??= newRound(gameMode);
}
function gameNav() {
  return (
    '<div class="chips">' +
    gameNames
      .map(
        (name, i) => `<button class="chip" data-mode="${i}" aria-pressed="${gameMode === i}">${name}</button>`,
      )
      .join('') +
    '</div>'
  );
}
function gameResult(round) {
  const { score, questions } = round,
    n = questions.length;
  const message = [
    score === n ? '¡Oído de primera!' : 'Vuelve a escuchar los fragmentos y prueba otra vez.',
    score >= 9
      ? 'Excelente! Eres un experto en música clásica'
      : score >= 7
        ? 'Muy bien! Tienes una base sólida'
        : score >= 5
          ? 'Bien! Sigue explorando la guía'
          : 'Sigue leyendo la guía y vuelve a intentarlo',
    score >= 6
      ? 'Excelente! Conoces bien a los compositores'
      : score >= 4
        ? 'Muy bien! Sigue explorando'
        : 'Revisa la sección de Compositores y vuelve a intentarlo',
    score >= 5
      ? 'Experto en nomenclatura clásica'
      : score >= 3
        ? 'Bien! Ya entiendes el sistema'
        : 'Revisa la sección ¿Cómo leer una obra? y vuelve',
  ][gameMode];
  return (
    topLine('Juegos', 'Resultado del reto') +
    gameNav() +
    `<div class="empty"><h3>${score} de ${n} aciertos</h3><p>${message}</p></div><button class="solid" data-game="again">Volver a jugar</button>`
  );
}
function multipleChoice(q, r) {
  const isDone = r.answer !== null;
  return `<p class="lead">${q.q}</p>${q.track != null ? '<div class="lightPlayer">' + player(q.track) + '</div>' : ''}
 <div class="answers">${q.opts
   .map((o, j) => {
     const correct = isDone && q.ans === j,
       miss = r.answer === j && !correct;
     return `<button class="choice ${correct ? 'hit' : miss ? 'miss' : ''}" data-answer="${j}" ${isDone ? 'disabled' : ''}><span>${o}</span>${correct ? icon('check') : ''}</button>`;
   })
   .join('')}</div>`;
}
function guessPage(c, r) {
  const clues = getPistas(c);
  return (
    `<p class="hint">Adivina quién es. Si necesitas ayuda, puedes revelar otra pista.</p>
  <ol class="clues">${clues
    .slice(0, r.hints)
    .map((p) => '<li>' + p + '</li>')
    .join('')}</ol>` +
    (r.answer === null
      ? `<form id="guess" class="field-row"><input id="ad-inp" value="${escapeHtml(r.guess)}" placeholder="Escribe el nombre del compositor..." aria-label="Compositor" autocomplete="off" required>
  <button class="solid">Adivinar</button></form><div class="reading-actions">
  <button class="link" data-game="hint" ${r.hints >= clues.length ? 'disabled' : ''}>✦ Ver pista (${clues.length - r.hints} restantes)</button>
  <button class="link" data-game="skip">Saltar este compositor</button></div>`
      : '')
  );
}
function puzzlePage(q, r) {
  if (!r.pieces) {
    const parts = q.partes.map((p) => p.val);
    const others = [
      'Op. 48',
      'K. 551',
      'en fa mayor',
      'n.°3',
      'BWV 244',
      'Concierto para violín',
      'en mi bemol mayor',
    ];
    r.pieces = shuffled([...parts, ...shuffled(others.filter((x) => !parts.includes(x))).slice(0, 2)]);
  }
  const locked = r.answer !== null;
  return `<h3>Arma el nombre de la obra</h3><p class="hint">Toca las piezas en el orden correcto para formar el nombre completo.</p>
 <p class="lead">${q.comp}</p><div class="slots" aria-live="polite">${r.slots.map((j, i) => `<button class="chip" data-slot="${i}" title="Quitar" ${locked ? 'disabled' : ''}><span>${r.pieces[j]}</span>${locked ? '' : icon('close')}</button>`).join('') || '<span class="hint">Toca las piezas abajo para armarlas aquí</span>'}</div>
 ${
   locked
     ? ''
     : `<div class="chips">${r.pieces.map((val, j) => `<button class="chip" data-piece="${j}" aria-pressed="${r.slots.includes(j)}">${val}</button>`).join('')}</div>
 <button class="solid" data-game="check" ${r.slots.length !== q.partes.length ? 'disabled' : ''}>Comprobar</button>`
 }`;
}
function feedback(q, r) {
  const last = r.index === r.questions.length - 1;
  let content;
  if (gameMode < 2) {
    const label = r.answer === q.ans ? '¡Así es!' : 'La respuesta es';
    content = `<p><strong>${label}${r.answer === q.ans ? '' : ' <span>' + q.opts[q.ans] + '</span>.'}</strong> <span>${q.exp}</span></p>`;
  } else if (gameMode === 2) {
    content = `<p class="aside"><strong>${r.answer ? '¡Correcto!' : 'Era'}</strong> <span>${q.name}</span></p><p>${q.tagline}</p>`;
  } else {
    content = `<p><strong>${r.answer ? '¡Correcto! El nombre completo es' : 'No es correcto. El nombre correcto es'}</strong> <span>${q.titulo}</span></p>
  <p class="hint">Así se lee cada parte del nombre:</p><div class="nom-cat-grid">${q.partes.map((p) => `<div class="nom-cat"><small>${p.label}</small><strong>${p.val}</strong><span>${p.exp}</span></div>`).join('')}</div>`;
  }
  return (
    content +
    `<button class="solid" data-game="advance">${last ? 'Ver resultado' : gameMode < 2 ? 'Siguiente pregunta' : 'Siguiente'}</button>`
  );
}
function gamesPage() {
  const r = rounds[gameMode],
    q = r.questions[r.index];
  if (!q) return gameResult(r);
  const status = `<span>Pregunta ${r.index + 1} de ${r.questions.length}</span>`;
  return (
    topLine('Juegos · ' + status, gameNames[gameMode]) +
    gameNav() +
    (gameMode === 0
      ? ''
      : `<div class="game-score"><span>Puntaje:</span> ${r.score} / ${r.questions.length}</div>`) +
    [multipleChoice, multipleChoice, guessPage, puzzlePage][gameMode](q, r) +
    '<div id="response" aria-live="polite">' +
    (r.answer === null ? '' : feedback(q, r)) +
    '</div>'
  );
}
function grade(value) {
  const r = rounds[gameMode];
  if (r.answer !== null) return;
  r.answer = value;
  if (gameMode < 2 ? value === r.questions[r.index].ans : value) r.score++;
  draw(false);
  const response = $('#response');
  $('button', response).focus({ preventScroll: true });
  response.scrollIntoView({ block: 'nearest' });
}
document.addEventListener('submit', (ev) => {
  if (ev.target.id !== 'guess') return;
  ev.preventDefault();
  const r = rounds[2],
    name = toText(r.questions[r.index].name),
    guess = toText(r.guess);
  if (guess) grade(guess === name || guess === name.split(' ').at(-1) || name.endsWith(' ' + guess));
});
document.addEventListener('input', (ev) => {
  if (ev.target.id === 'ad-inp') rounds[2].guess = ev.target.value;
});
document.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-mode],[data-game],[data-answer],[data-piece],[data-slot]');
  if (!b) return;
  const d = b.dataset,
    r = rounds[gameMode],
    q = r.questions[r.index];
  if (d.mode != null) {
    if (gameMode === +d.mode) return;
    stopChallenge();
    gameMode = +d.mode;
    rounds[gameMode] ??= newRound(gameMode);
    draw();
    $('[data-mode][aria-pressed=true]').focus({ preventScroll: true });
    return;
  }
  if (d.answer != null) return grade(+d.answer);
  if (d.game === 'again') {
    rounds[gameMode] = newRound(gameMode);
    return draw();
  }
  if (d.game === 'advance') {
    stopChallenge();
    r.index++;
    r.hints = 1;
    r.slots = [];
    r.answer = r.pieces = null;
    r.guess = '';
    return draw();
  }
  if (r.answer !== null) return;
  if (d.game === 'skip') return grade(false);
  if (d.game === 'hint') {
    r.hints++;
    draw(false);
    const next = $('[data-game="hint"]:enabled') || $('#ad-inp');
    next.focus({ preventScroll: true });
    $('.clues li:last-child').scrollIntoView({ block: 'nearest' });
    return;
  }
  if (d.game === 'check') return grade(q.partes.every((part, i) => part.val === r.pieces[r.slots[i]]));
  const idx = d.slot != null ? r.slots[+d.slot] : +d.piece;
  if (r.slots.includes(idx)) r.slots.splice(r.slots.indexOf(idx), 1);
  else if (r.slots.length < q.partes.length) r.slots.push(idx);
  else return;
  draw(false);
  $('[data-piece="' + idx + '"]').focus({ preventScroll: true });
});
