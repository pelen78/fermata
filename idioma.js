// La guía conserva los identificadores y las respuestas originales durante el cambio de idioma.
(() => {
  const picker = document.getElementById('language-select');
  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const attrs = ['alt', 'aria-roledescription', 'aria-label', 'title', 'placeholder', 'aria-valuetext'];
  const excluded = 'script,style,[data-verbatim],#language-select option';
  const clean = (text) => text.trim().replace(/\s+/g, ' ');
  let lang = 'es';
  try {
    if (localStorage.getItem('fermataLanguage') === 'en') lang = 'en';
  } catch {}

  function english(source) {
    const key = clean(source);
    if (key === '▶ Ver en YouTube') return '▶ Watch on YouTube';
    const fixed = Object.hasOwn(FERMATA_EN, key) ? FERMATA_EN[key] : undefined;
    if (fixed !== undefined) return fixed;
    if (/^Resultados \(\d+\)$/.test(key)) return key.replace('Resultados', 'Results');
    if (/^\d+ de \d+ aciertos$/.test(key))
      return key.replace(' de ', ' out of ').replace('aciertos', 'correct');
    if (/^Pregunta (\d+) de (\d+)$/.test(key))
      return key.replace(/^Pregunta (\d+) de (\d+)$/, 'Question $1 of $2');
    if (/^(Compositor|Puzzle) \d+ de \d+/.test(key))
      return key.replace('Compositor', 'Composer').replace(' de ', ' of ').replace('Aciertos:', 'Correct:');
    if (/^✦ Ver pista \(/.test(key)) return key.replace('Ver pista', 'Show clue').replace('restantes', 'left');
    if (/^\d+:\d+ de 30 segundos$/.test(key)) return key.replace(' de 30 segundos', ' of 30 seconds');
    if (key.startsWith('Quitar ')) return 'Remove ' + english(key.slice(7));
    if (key.startsWith('. ')) return '. ' + english(key.slice(2));
    if (key.startsWith('✦ ')) return '✦ ' + english(key.slice(2));
    for (const separator of [' — ', ' · ']) {
      if (key.includes(separator)) return key.split(separator).map(english).join(separator);
    }
    return key;
  }
  window.fermataEnglish = english;

  function translated(original) {
    if (lang === 'es' || !original.trim()) return original;
    const leading = original.trim() === ', de Claude Debussy.' ? ' ' : original.match(/^\s*/)[0];
    return leading + english(original) + original.match(/\s*$/)[0];
  }

  function renderText(node) {
    if (!node.parentElement || node.parentElement.closest(excluded)) return;
    const previous = textSources.get(node);
    const source = previous && previous.shown === node.data ? previous.source : node.data;
    const shown = translated(source);
    textSources.set(node, { source, shown });
    if (node.data !== shown) node.data = shown;
  }

  function renderAttribute(element, name) {
    if (!element.hasAttribute(name)) return;
    const current = element.getAttribute(name);
    let records = attributeSources.get(element);
    if (!records) {
      records = new Map();
      attributeSources.set(element, records);
    }
    const previous = records.get(name);
    const source = previous && previous.shown === current ? previous.source : current;
    const shown = translated(source);
    records.set(name, { source, shown });
    if (current !== shown) element.setAttribute(name, shown);
  }

  function renderTree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      renderText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(excluded)) return;
    attrs.forEach((a) => renderAttribute(root, a));
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (node) =>
        node.nodeType === Node.ELEMENT_NODE && node.matches(excluded)
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeType === Node.TEXT_NODE) renderText(node);
      else attrs.forEach((a) => renderAttribute(node, a));
    }
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'attributes') renderAttribute(record.target, record.attributeName);
      else if (record.type === 'characterData') renderText(record.target);
      else record.addedNodes.forEach(renderTree);
    }
  });
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: attrs,
  });

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en' ? 'Fermata · A guide to classical music' : 'Fermata · Guía de música clásica';
    document.querySelector('meta[name="description"]').content =
      lang === 'en'
        ? 'Listen to classical music excerpts and explore works, composers and musical eras.'
        : 'Escucha fragmentos de música clásica y recorre sus obras, compositores y épocas.';
    picker.value = lang;
    renderTree(document.body);
  }
  picker.addEventListener('change', () => {
    lang = picker.value;
    try {
      localStorage.setItem('fermataLanguage', lang);
    } catch {}
    applyLanguage();
  });
  applyLanguage();
})();

function changeLanguage() {
  const picker = document.getElementById('language-select');
  picker.value = picker.value === 'es' ? 'en' : 'es';
  picker.dispatchEvent(new Event('change'));
}
function syncLanguageButton() {
  const english = document.documentElement.lang === 'en';
  const option = document.getElementById('switch-language');
  option.textContent = english ? 'Español' : 'English';
  option.lang = english ? 'es' : 'en';
}
document.getElementById('language-select').addEventListener('change', syncLanguageButton);
