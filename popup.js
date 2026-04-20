const ENGINES = [
  { id: 'google',     name: 'Google',      url: 'https://www.google.com/search?q=',           icon: 'https://www.google.com/favicon.ico' },
  { id: 'yandex',     name: 'Яндекс',      url: 'https://yandex.ru/search/?text=',            icon: 'https://yandex.ru/favicon.ico' },
  { id: 'duckduckgo', name: 'DuckDuckGo',   url: 'https://duckduckgo.com/?q=',                icon: 'https://duckduckgo.com/favicon.ico' },
  { id: 'bing',       name: 'Bing',         url: 'https://www.bing.com/search?q=',             icon: 'https://www.bing.com/favicon.ico' },
  { id: 'yahoo',      name: 'Yahoo',        url: 'https://search.yahoo.com/search?p=',         icon: 'https://www.yahoo.com/favicon.ico' },
  { id: 'brave',      name: 'Brave Search', url: 'https://search.brave.com/search?q=',         icon: 'https://brave.com/static-assets/images/brave-favicon.png' },
  { id: 'ecosia',     name: 'Ecosia',       url: 'https://www.ecosia.org/search?q=',           icon: 'https://www.ecosia.org/favicon.ico' },
  { id: 'startpage',  name: 'Startpage',    url: 'https://www.startpage.com/sp/search?query=', icon: 'https://www.startpage.com/favicon.ico' },
];

let selectedId = 'google';

const enginesEl = document.getElementById('engines');
const queryEl = document.getElementById('query');
const searchBtn = document.getElementById('search-btn');

function render() {
  enginesEl.innerHTML = '';
  ENGINES.forEach((engine, i) => {
    const el = document.createElement('div');
    el.className = 'engine' + (engine.id === selectedId ? ' selected' : '');
    el.innerHTML = `
      <img class="engine-icon" src="${engine.icon}" alt="">
      <span class="engine-name">${engine.name}</span>
      <span class="engine-shortcut">${i + 1}</span>
    `;
    el.addEventListener('click', () => selectEngine(engine.id));
    enginesEl.appendChild(el);
  });
}

function selectEngine(id) {
  selectedId = id;
  chrome.storage.local.set({ selectedEngine: id });
  render();
}

function doSearch() {
  const query = queryEl.value.trim();
  if (!query) return;
  const engine = ENGINES.find(e => e.id === selectedId);
  chrome.tabs.create({ url: engine.url + encodeURIComponent(query) });
  window.close();
}

searchBtn.addEventListener('click', doSearch);

queryEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    doSearch();
    return;
  }
  // Number keys 1-8 to quickly select engine (with Alt)
  if (e.altKey && e.key >= '1' && e.key <= '8') {
    e.preventDefault();
    const idx = parseInt(e.key) - 1;
    if (ENGINES[idx]) selectEngine(ENGINES[idx].id);
  }
});

// Load saved engine
chrome.storage.local.get('selectedEngine', (data) => {
  if (data.selectedEngine) selectedId = data.selectedEngine;
  render();
});
