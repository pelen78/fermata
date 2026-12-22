// Los ejemplos siguen el orden de los tres fragmentos de la sala de escucha.
const readingExamples = [
  {
    parts: [
      {
        text: 'Sinfonía',
        kind: 'Forma',
        question: '¿Qué tipo de música es?',
        explanation:
          'Una sinfonía es una obra para orquesta. Imagina un libro con capítulos. Aquí cada capítulo se llama movimiento. Esta sinfonía tiene cuatro y el fragmento que oyes abre el primero.',
      },
      {
        text: 'n.º 5',
        kind: 'Número',
        question: '¿Qué cuenta este número?',
        explanation:
          'Es la quinta de las nueve sinfonías numeradas de Beethoven. Solo estamos contando sus sinfonías. También escribió sonatas, conciertos y cuartetos, cada uno con su propia numeración.',
      },
      {
        text: 'en do menor',
        kind: 'Tonalidad',
        question: '¿Qué significa «do menor»?',
        explanation:
          'El do es la nota que se siente como un punto de llegada. «Menor» describe cómo se organizan las demás notas a su alrededor. Una obra puede cambiar de tonalidad. Esta empieza en do menor y termina en do mayor.',
      },
      {
        text: 'Op. 67',
        kind: 'Catálogo',
        question: '¿Para qué sirve el 67?',
        explanation:
          'Op. abrevia opus, que en latín significa «obra». El 5 cuenta sinfonías. El 67 identifica esta obra entre publicaciones de distintos géneros. Si buscas «Beethoven Op. 67», encontrarás la Quinta aunque el título esté en otro idioma.',
      },
      {
        text: 'I.',
        kind: 'Movimiento',
        question: '¿Qué parte suena?',
        explanation:
          'I es un uno romano. Indica el primer movimiento. Si la pista siguiente dice «II. Andante con moto», sigues en la Quinta de Beethoven y has pasado al segundo movimiento.',
      },
      {
        text: 'Allegro con brio',
        kind: 'Indicación de tempo',
        question: '¿Cómo se toca?',
        explanation:
          'Allegro pide un pulso rápido y con brio añade energía. Da tres golpes cortos con la mano y sostén el cuarto. ¿Oyes cómo vuelve ese gesto después de la pausa?',
      },
    ],
    summary:
      'Escuchas el comienzo rápido y enérgico de la Quinta sinfonía de Beethoven. Para encontrar la obra completa, busca «Beethoven Op. 67». Para oír solo este movimiento, añade «I. Allegro con brio».',
    challenge: '¿Cómo reconocerías el segundo movimiento de la misma sinfonía?',
    choices: [
      {
        text: 'Sinfonía n.º 2, Op. 36 · I',
        explanation:
          'El 2 después de «n.º» te lleva a otra sinfonía. Conserva el 5 y busca el número romano II.',
      },
      {
        text: 'Sinfonía n.º 5, Op. 67 · II',
        explanation: 'Exacto. Se mantienen el 5 y el 67. Solo cambia I por II porque avanzaste un movimiento.',
      },
      {
        text: 'Sinfonía n.º 5, Op. 67 · I',
        explanation:
          'Ya tienes la obra correcta. I señala el comienzo. Busca II para pasar al segundo movimiento.',
      },
    ],
    answer: 1,
    source: 'https://katalog.beethoven.de/cgi-bin/biblio/kat_en.pl?reccheck=61014&t_show=x',
  },
  {
    parts: [
      {
        text: 'Suite para violonchelo solo',
        kind: 'Forma',
        question: '¿Qué tipo de música es?',
        explanation:
          'Una suite reúne varias piezas. En esta, «para violonchelo solo» te dice quién toca. Aunque oigas una línea grave y otra aguda, ambas salen del mismo instrumento.',
      },
      {
        text: 'n.º 1',
        kind: 'Número',
        question: '¿Qué cuenta este número?',
        explanation:
          'Bach escribió seis suites para violonchelo solo. El 1 elige la primera del grupo. Dentro de ella hay varias partes y cada una puede ocupar una pista distinta.',
      },
      {
        text: 'en sol mayor',
        kind: 'Tonalidad',
        question: '¿Qué significa «sol mayor»?',
        explanation:
          'Sol es la nota central y mayor es el modo. Escucha la nota grave del principio e intenta tararearla mientras las demás suben y bajan. Si encuentras «G major» en una grabación, es la misma tonalidad.',
      },
      {
        text: 'BWV 1007',
        kind: 'Catálogo',
        question: '¿Qué significa BWV?',
        explanation:
          'Son las iniciales de Bach-Werke-Verzeichnis, el catálogo de las obras de Bach. Agrupa las piezas por género. BWV 1007 identifica la suite entera y BWV 1008 identifica la siguiente.',
      },
      {
        text: 'I.',
        kind: 'Movimiento',
        question: '¿Qué parte suena?',
        explanation:
          'El primer 1 del título elige la suite. El I romano elige la primera parte de esa suite. Piensa en dos preguntas distintas. ¿Qué libro abrí? ¿En qué capítulo estoy?',
      },
      {
        text: 'Preludio',
        kind: 'Nombre del movimiento',
        question: '¿Qué es un preludio?',
        explanation:
          'Es la pieza que abre la suite. Aquí la pista lleva un nombre en lugar de una indicación de velocidad. Después viene una danza llamada allemande. Las dos pertenecen a BWV 1007.',
      },
    ],
    summary:
      'Oyes el Preludio que abre la primera suite para violonchelo solo de Bach. Puedes buscarlo como «Bach BWV 1007 Preludio». Si quitas «Preludio», encontrarás también las danzas.',
    challenge: 'Quieres escuchar otra parte de esta misma suite. ¿Qué pista elegirías?',
    choices: [
      {
        text: 'BWV 1007 · II. Allemande',
        explanation:
          'Exacto. BWV 1007 sigue identificando la primera suite y II te lleva a la danza que sigue al Preludio.',
      },
      {
        text: 'BWV 1008 · I. Preludio',
        explanation: 'BWV 1008 indica otra suite. Mantén el 1007 y cambia de movimiento.',
      },
      {
        text: 'BWV 1007 · I. Preludio',
        explanation:
          'Esa es la pista que acabas de escuchar. Conserva el 1007 y busca el siguiente número romano.',
      },
    ],
    answer: 0,
    source: 'https://www.bachvereniging.nl/en/bwv/bwv-1007',
  },
  {
    parts: [
      {
        text: 'Serenata',
        kind: 'Forma',
        question: '¿Qué tipo de música es?',
        explanation:
          'Una serenata es música asociada a las veladas. Esta la tocan instrumentos de cuerda. Mozart la llamó Eine kleine Nachtmusik. En español también la encontrarás como Pequeña serenata nocturna.',
      },
      {
        text: 'n.º 13',
        kind: 'Número',
        question: '¿Qué cuenta este número?',
        explanation:
          'El 13 identifica esta pieza entre las serenatas de Mozart. Algunas grabaciones omiten ese número y usan el título en alemán. En ambos casos, K. 525 te permite reconocerla.',
      },
      {
        text: 'en sol mayor',
        kind: 'Tonalidad',
        question: '¿Qué significa «sol mayor»?',
        explanation:
          'Es la misma tonalidad que en la suite de Bach. Compara los dos comienzos. Bach hace ondular una línea de violonchelo. Mozart reúne varias cuerdas en un gesto decidido. Una misma tonalidad admite sonidos muy distintos.',
      },
      {
        text: 'K. 525',
        kind: 'Catálogo',
        question: '¿Qué significa K. 525?',
        explanation:
          'La K viene de Köchel, el apellido de quien organizó el catálogo de Mozart. También puedes ver «KV 525». Las dos abreviaturas identifican la misma serenata.',
      },
      {
        text: 'I.',
        kind: 'Movimiento',
        question: '¿Qué parte suena?',
        explanation:
          'El I romano señala el primer movimiento. La pista puede llamarse simplemente «I. Allegro». Para identificar la obra a la que pertenece, mira el nombre del compositor y el código K. 525.',
      },
      {
        text: 'Allegro',
        kind: 'Indicación de tempo',
        question: '¿Cómo se toca?',
        explanation:
          'Allegro pide que se toque con rapidez y viveza. Escucha cómo las cuerdas suben a saltos y cómo les responde una frase más ligera. ¿Puedes marcar el pulso con el pie?',
      },
    ],
    summary:
      'Oyes el primer movimiento de la Pequeña serenata nocturna de Mozart. Puedes encontrar la misma música buscando «Eine kleine Nachtmusik» o «Mozart K. 525».',
    challenge: 'El título está en otro idioma. ¿Qué dato basta para encontrar la misma obra de Mozart?',
    choices: [
      {
        text: 'Sol mayor',
        explanation:
          'Distintas obras comparten esta tonalidad. La primera suite para violonchelo de Bach también está en sol mayor.',
      },
      {
        text: 'Allegro',
        explanation:
          'Allegro indica la velocidad de la música. Muchas obras tienen un movimiento con esa indicación.',
      },
      {
        text: 'K. 525',
        explanation: 'Exacto. La pieza conserva el número K. 525 tanto en alemán como en español o inglés.',
      },
    ],
    answer: 2,
    source: 'https://kv.mozarteum.at/en/work/eine-kleine-nachtmusik-a-little-night-music-6049',
  },
];

const reading = { example: 0, part: 0, answers: [] };

function readingPage() {
  const { example, part } = reading;
  const lesson = readingExamples[example];
  const word = (p, i) =>
    `<button class="word" data-part="${i}" aria-pressed="${part === i}" aria-controls="meaning">${p.text}</button>`;
  const words = lesson.parts.map(word);
  return (
    topLine('Guía práctica', 'Cómo leer una obra') +
    `<p class="hint">Elige un compositor y toca cada parte del título.</p>
 <div class="chips examples" role="group" aria-label="Elige un ejemplo">
 ${listeningNotes.map((n, i) => `<button class="chip" aria-pressed="${i === example}" data-example="${i}">${n.family}</button>`).join('')}
 </div>
 <section id="reading-example" aria-label="${tracks[example].name}">
  <div class="title-parts">
   <div class="kicker">Obra completa</div>
   <div class="title-words">${words.slice(0, 4).join(' ')}</div>
   <div class="kicker">Pista del disco</div>
   <div class="title-words">${words.slice(4).join(' ')}</div>
  </div>
  <div id="meaning" aria-live="polite" aria-atomic="true">${partExplanation()}</div>
  <div class="read-steps">
    <button class="inline" data-study="previous" ${part === 0 ? 'disabled' : ''}>${icon('left')}Parte anterior</button>
    <button class="inline" data-study="next">${nextPartLabel()}</button>
  </div>
  <div class="lightPlayer">${player(example)}</div>
 </section>
 <section id="study-check" aria-labelledby="check-title">
  <h3 id="check-title" tabindex="-1">En pocas palabras</h3>
  <p>${lesson.summary}</p>
  <h3>Ahora tú</h3>
  <p id="check-prompt">${lesson.challenge}</p>
  <div class="answers" role="group" aria-labelledby="check-prompt">
   ${lesson.choices.map((c, j) => `<button class="choice" data-check="${j}"><span>${c.text}</span><span class="result-icon"></span></button>`).join('')}
  </div>
  <p id="check-reply" role="status"></p>
  <div class="reading-actions"><button class="inline" data-study="review">${icon('left')}Volver al título</button>
   <button class="inline" data-example="${(example + 1) % tracks.length}">Ver el siguiente ejemplo${icon('right')}</button>
  </div>
 </section>
 ${entry('listen:' + example, tracks[example].title, 'Seguir con la guía de escucha', tracks[example].id)}
 <p class="source">${link(lesson.source, 'Consulta la ficha original')}</p>
 <h3>Para consultar</h3>${readingGuide()}`
  );
}

function partExplanation() {
  const { example, part } = reading;
  const { kind, question, explanation } = readingExamples[example].parts[part];
  return `<div class="kicker"><span>${part + 1} / 6</span><span>${kind}</span></div>
 <h3>${question}</h3><p>${explanation}</p>`;
}
function nextPartLabel() {
  const last = reading.part === readingExamples[reading.example].parts.length - 1;
  return (last ? 'Ponlo en práctica' : 'Siguiente parte') + icon(last ? 'down' : 'right');
}
function showPart(index) {
  const pieces = $$('[data-part]', inner);
  if (!pieces[index]) return;
  reading.part = index;
  pieces.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === index)));
  $('#meaning').innerHTML = partExplanation();
  $('[data-study="next"]').innerHTML = nextPartLabel();
  $('[data-study="previous"]').disabled = index === 0;
  if (document.activeElement === document.body || document.activeElement?.disabled)
    pieces[index].focus({ preventScroll: true });
  const top = $('.title-parts').getBoundingClientRect().top;
  if (
    top < $('.dialog-nav').getBoundingClientRect().bottom ||
    $('.read-steps').getBoundingClientRect().bottom > panel.getBoundingClientRect().bottom
  ) {
    $('.title-parts').scrollIntoView({ block: 'start' });
  }
}
function showReadingAnswer() {
  const choice = reading.answers[reading.example];
  if (choice == null) return;
  const example = readingExamples[reading.example];
  $$('[data-check]', inner).forEach((b, i) => {
    const active = i === choice,
      correct = i === example.answer;
    b.classList.toggle('hit', active && correct);
    b.classList.toggle('miss', active && !correct);
    b.setAttribute('aria-pressed', String(active));
    $('.result-icon', b).innerHTML = active ? icon(correct ? 'check' : 'close') : '';
  });
  $('#check-reply').textContent = example.choices[choice].explanation;
}
document.addEventListener('click', (event) => {
  const button = event.target.closest(
    '#inner [data-part],#inner [data-study],#inner [data-example],#inner [data-check]',
  );
  if (!button) return;
  const { part, study, example, check } = button.dataset;
  if (example != null) {
    if (+example !== reading.example && !music.paused) music.pause();
    reading.example = +example;
    reading.part = 0;
    draw();
    $('.examples [aria-pressed=true]').focus({ preventScroll: true });
  } else if (part != null) showPart(+part);
  else if (check != null) {
    reading.answers[reading.example] = +check;
    showReadingAnswer();
    $('#check-reply').scrollIntoView({ block: 'nearest' });
  } else if (study === 'review') {
    panel.scrollTop = 0;
    $('[data-part][aria-pressed=true]').focus({ preventScroll: true });
  } else if (study === 'previous') showPart(reading.part - 1);
  else if (reading.part < readingExamples[reading.example].parts.length - 1) showPart(reading.part + 1);
  else {
    $('#check-title').focus({ preventScroll: true });
    $('#study-check').scrollIntoView({ block: 'start' });
  }
});
