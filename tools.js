const tools = [
  {
    name: 'LinkScope', category: 'Link analytics', theme: 'purple',
    description: 'Create trackable links and analyze link engagement.',
    icon: 'M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l2-2',
    url: 'https://thayakumar.github.io/linktracker/', enabled: true
  },
  {
    name: 'Extractor', category: 'Documents', theme: 'emerald',
    description: 'Convert documents and export authorized PDFs.',
    icon: 'M14 2H5v20h14V7l-5-5v5h5 M12 10v8m-3-3 3 3 3-3',
    url: 'https://extractor-sooty.vercel.app/', enabled: true
  }
];
const projects = [
  {
    name: 'Online STEM Tutor', category: 'Tutoring', theme: 'sky',
    description: 'Explore Thayananth’s online STEM tutoring services.',
    icon: 'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7',
    url: 'https://thayakumar.github.io/tutorprot/', enabled: true
  },
  {
    name: 'TuitionHub', category: 'Tuition management', theme: 'amber',
    description: 'Manage lessons, attendance, reports and invoices.',
    icon: 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4 M9 15l2 2 4-4',
    url: 'https://tuition-manager-dusky.vercel.app/', enabled: true
  },
  {
    name: 'My Space', category: 'Personal planner', theme: 'rose',
    description: 'Write journal entries, track daily habits and plan meals and goals.',
    icon: 'M5 3h15v18H5z M3 7h4 M3 12h4 M3 17h4 M11 8h5 M11 12h4',
    url: 'https://thayakumar.github.io/daily-journal-habit-tracker/', enabled: true
  },
  {
    name: 'Ananth Emcee', category: 'Portfolio', theme: 'indigo',
    description: 'Browse events hosted in Bahasa Malaysia, English and Tamil.',
    icon: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z M5 10v1a7 7 0 0 0 14 0v-1 M12 18v4 M9 22h6',
    url: 'https://emcee.ananth.my/', enabled: true
  }
];

function renderDirectory(selector, entries, label) {
  for (const tool of entries) {
    const card = document.querySelector('template').content.firstElementChild.cloneNode(true);
    card.className = tool.theme;
    card.querySelector('path').setAttribute('d',tool.icon);
    card.querySelector('small').textContent = tool.category;
    card.querySelector('h3').textContent = tool.name;
    card.querySelector('p').textContent = tool.description;
    const action = document.createElement(tool.enabled ? 'a' : 'span');
    if (tool.enabled) {
      action.href = tool.url;
      action.setAttribute('aria-label',label + ' — ' + tool.name);
      action.textContent = label + ' ↗';
    } else action.textContent = 'Owner access pending';
    card.append(action);
    document.querySelector(selector).append(card);
  }
}

renderDirectory('#directory', tools, 'Open tool');
renderDirectory('#projects', projects, 'Visit site');
