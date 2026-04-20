const ENGINES = [
  { id: 'google',     name: 'Google',      url: 'https://www.google.com/search?q=' },
  { id: 'yandex',     name: 'Яндекс',      url: 'https://yandex.ru/search/?text=' },
  { id: 'duckduckgo', name: 'DuckDuckGo',   url: 'https://duckduckgo.com/?q=' },
  { id: 'bing',       name: 'Bing',         url: 'https://www.bing.com/search?q=' },
  { id: 'yahoo',      name: 'Yahoo',        url: 'https://search.yahoo.com/search?p=' },
  { id: 'brave',      name: 'Brave Search', url: 'https://search.brave.com/search?q=' },
  { id: 'ecosia',     name: 'Ecosia',       url: 'https://www.ecosia.org/search?q=' },
  { id: 'startpage',  name: 'Startpage',    url: 'https://www.startpage.com/sp/search?query=' },
];

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'search-selected',
    title: 'Искать "%s" в выбранном поисковике',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId === 'search-selected' && info.selectionText) {
    chrome.storage.local.get('selectedEngine', (data) => {
      const engineId = data.selectedEngine || 'google';
      const engine = ENGINES.find(e => e.id === engineId);
      chrome.tabs.create({ url: engine.url + encodeURIComponent(info.selectionText) });
    });
  }
});
