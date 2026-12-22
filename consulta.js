let searchTerm = '',
  videoQuery = '';
const starters = ['listen:0', 'listen:1', 'listen:2', 'story:0', 'story:1'];

function searchResults(value) {
  searchTerm = value;
  const q = toText(value),
    words = q.split(' ');
  const matches = q
    ? [...catalogue.values()].filter((r) => r.route !== 'search' && words.every((w) => r.text.includes(w)))
    : starters.map((k) => catalogue.get(k));
  const rank = (r) =>
    toText(r.title) === q ? 0 : r.heading.includes(q) ? 1 : words.every((w) => r.heading.includes(w)) ? 2 : 3;
  if (q) matches.sort((a, b) => rank(a) - rank(b));
  $('#results').innerHTML =
    '<h3 role="status">' +
    (q ? 'Resultados (' + matches.length + ')' : 'Para empezar') +
    '</h3>' +
    (matches.length
      ? matches.map(recordRow).join('')
      : '<p class="hint">No encontramos coincidencias. Prueba con «Bach», «suite» o «piano».</p>');
}

const questions = [
  '¿Qué es el contrapunto?',
  '¿Qué es el dodecafonismo?',
  '¿Por qué Bach es tan importante?',
  '¿Qué es un leitmotiv de Wagner?',
];
const messages = [];
let sending = false,
  chatError = '';
function searchPage() {
  return (
    topLine('Consulta musical', 'Buscar') +
    `<label class="searchbox">${icon('search')}<input id="find" aria-label="Buscar en la guía" type="search" autocomplete="off" placeholder="Obra, compositor o época"></label>
 <details class="more" id="assistant"><summary>Preguntar al asistente de IA</summary>
 <p>¿Tienes alguna duda que no encontraste en la guía? Pregúntale directamente a la IA sobre cualquier tema de música clásica.</p>
 <div class="chips">${questions.map((q, j) => `<button class="chip" data-prompt="${j}">${q}</button>`).join('')}</div>
 <div id="msgs" role="log"></div>
 <form id="ask">
 <label for="aiKey">Clave de Anthropic</label>
 <input id="aiKey" type="password" autocomplete="off" required>
 <small class="hint">La clave se usa solo en este panel. Al enviar, Anthropic recibe tu pregunta y el historial de esta conversación y puede cobrar por el uso.</small>
 <div class="field-row"><input id="ci" required placeholder="Escribe tu pregunta..." aria-label="Consulta musical" autocomplete="off"><button id="sb" class="solid">Enviar</button></div>
 </form></details><div id="results"></div>`
  );
}
function displayChat() {
  const log = $('#msgs');
  if (!log) return;
  log.innerHTML =
    '<p>¡Hola! Soy tu asistente de música clásica. Pregúntame lo que quieras. ¿Qué te genera curiosidad?</p>' +
    messages.map((m) => `<p data-verbatim class="${m.role}">${escapeHtml(m.content)}</p>`).join('') +
    (sending ? '<p>…</p>' : chatError ? '<p>' + chatError + '</p>' : '');
  $('#sb').disabled = sending;
  log.scrollTop = log.scrollHeight;
}
function setupSearch() {
  $('#find').value = searchTerm;
  $('#find').oninput = (ev) => searchResults(ev.target.value);
  searchResults(searchTerm);
  displayChat();
  $$('[data-prompt]').forEach(
    (b) =>
      (b.onclick = () => {
        $('#ci').value = b.textContent;
        $('#ci').focus();
      }),
  );
  $('#ask').onsubmit = async (ev) => {
    ev.preventDefault();
    const question = $('#ci').value.trim(),
      key = $('#aiKey').value.trim();
    if (!key || !question || sending) return;
    messages.push({ role: 'user', content: question });
    $('#ci').value = '';
    sending = true;
    chatError = '';
    displayChat();
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(50000),
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
          'x-api-key': key,
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-5-6',
          max_tokens: 1000,
          system:
            document.documentElement.lang === 'en'
              ? 'You are a classical music guide. Answer in clear English, in up to four paragraphs.'
              : 'Eres un guía apasionado y erudito de música clásica occidental. Responde en español mexicano, en un máximo de cuatro párrafos, con ejemplos claros y accesibles.',
          messages,
        }),
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      const answer = data.content?.find((b) => b.type === 'text')?.text;
      if (!answer) throw new Error();
      messages.push({ role: 'assistant', content: answer });
    } catch {
      messages.pop();
      if ($('#ci') && !$('#ci').value) $('#ci').value = question;
      chatError = 'No se pudo consultar a Anthropic. Revisa la clave y tu conexión.';
    } finally {
      sending = false;
      displayChat();
    }
  };
}

let videoKey = '';
try {
  videoKey = localStorage.getItem('ytApiKey') || '';
} catch {}
function videoPage() {
  const href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(videoQuery);
  return (
    topLine('Resultados de YouTube', escapeHtml(videoQuery)) +
    link(href, 'Abrir en YouTube', 'solid') +
    `<div id="videos" role="status"></div>
  <details class="more" ${videoKey ? '' : 'open'}><summary>API Key de YouTube (opcional)</summary>
  <p class="hint">Usa una clave de Google para ver los resultados aquí. También puedes abrir la búsqueda directamente en YouTube.</p>
  <form id="yt-form">
   <label for="yt-key-inp">Clave de YouTube</label>
   <input id="yt-key-inp" type="password" autocomplete="off" required>
   <label><input type="checkbox" id="remember"> Recordar en este navegador</label>
   <div class="reading-actions"><button class="solid">Buscar en YouTube</button>
   <button class="link" id="forget" type="button" ${videoKey ? '' : 'hidden'}>Olvidar clave</button></div>
  </form></details>`
  );
}
async function loadVideos() {
  $('#yt-form').onsubmit = (e) => {
    e.preventDefault();
    videoKey = $('#yt-key-inp').value.trim();
    try {
      if ($('#remember').checked) localStorage.setItem('ytApiKey', videoKey);
      else localStorage.removeItem('ytApiKey');
    } catch {
      message('Se conserva durante esta visita');
    }
    draw();
  };
  $('#forget').onclick = () => {
    videoKey = '';
    try {
      localStorage.removeItem('ytApiKey');
    } catch {}
    draw();
  };
  if (!videoKey) return;
  const body = $('#videos');
  body.textContent = 'Buscando en YouTube...';
  try {
    const params = new URLSearchParams({ part: 'snippet', type: 'video', maxResults: '6', q: videoQuery });
    const r = await fetch('https://www.googleapis.com/youtube/v3/search?' + params, {
      headers: { 'X-Goog-Api-Key': videoKey },
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) throw new Error();
    const { items } = await r.json();
    body.innerHTML =
      items
        .filter((v) => v.id?.videoId)
        .map(({ id, snippet }) => {
          const url = snippet.thumbnails?.medium?.url || snippet.thumbnails?.default?.url;
          const thumb = url?.startsWith('https://')
            ? `<img class="thumb" src="${escapeHtml(url)}" alt="">`
            : '';
          return link(
            'https://www.youtube.com/watch?v=' + encodeURIComponent(id.videoId),
            thumb +
              `<span data-verbatim><strong>${escapeHtml(snippet.title)}</strong><small>${escapeHtml(snippet.channelTitle)}</small></span>` +
              icon('right'),
            'list-item',
          );
        })
        .join('') || 'No se encontraron resultados.';
  } catch {
    body.textContent = 'Verifica tu API key o busca directamente en YouTube.';
  }
}
document.addEventListener('click', (ev) => {
  const a = ev.target.closest('a[data-youtube]');
  if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
  ev.preventDefault();
  videoQuery = new URL(a.href).searchParams.get('search_query');
  openPage('youtube');
});
