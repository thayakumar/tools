const tools = [
  {
    name: 'LinkScope', category: 'Link analytics', theme: 'purple',
    description: 'Create trackable links and analyze link engagement.',
    icon: 'M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l2-2',
    url: 'https://thayakumar.github.io/linktracker/', enabled: false
  },
  {
    name: 'Extractor', category: 'Documents', theme: 'emerald',
    description: 'Convert documents and export authorized PDFs.',
    icon: 'M14 2H5v20h14V7l-5-5v5h5 M12 10v8m-3-3 3 3 3-3',
    url: 'https://extractor-sooty.vercel.app/', enabled: true
  }
];
for (const tool of tools) {
  const card = document.querySelector('template').content.firstElementChild.cloneNode(true);
  card.className = tool.theme;
  card.querySelector('path').setAttribute('d',tool.icon);
  card.querySelector('small').textContent = tool.category;
  card.querySelector('h3').textContent = tool.name;
  card.querySelector('p').textContent = tool.description;
  const action = document.createElement(tool.enabled ? 'a' : 'span');
  if (tool.enabled) {
    action.href = tool.url;
    action.setAttribute('aria-label','Open tool — ' + tool.name);
    action.textContent = 'Open tool ↗';
  } else action.textContent = 'Owner access pending';
  card.append(action);
  document.querySelector('#directory').append(card);
}
