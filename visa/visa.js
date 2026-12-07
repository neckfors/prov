// Shared viewer for tests in the JSON format (see FORMAT.md).
// Everything is built with textContent, never innerHTML, so uploaded tests cannot run code.
'use strict';

const $ = id => document.getElementById(id);
const content = $('content');
let test = null;

function make(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) addText(e, text);
  return e;
}

// Plain text with two extras: **bold** and page refs like (s. 74) or (Begreppslistan s. 3).
function addText(parent, text) {
  String(text).split(/(\*\*[^*]+\*\*|\((?:s\.|Begreppslistan)[^)]*\))/).forEach(part => {
    if (!part) return;
    if (part.startsWith('**')) parent.appendChild(make('b')).textContent = part.slice(2, -2);
    else if (part.startsWith('(')) parent.appendChild(make('span', 'pg')).textContent = part;
    else parent.appendChild(document.createTextNode(part));
  });
}

function box(cls, label, text, extra) {
  const d = make('div', 'box ' + cls);
  d.appendChild(make('b')).textContent = label + ' ';
  addText(d, text);
  if (extra) d.appendChild(make('span', 'src', extra));
  return d;
}

function block(b) {
  if (b.p !== undefined) return make('p', '', b.p);
  if (b.list) {
    const ul = make('ul');
    b.list.forEach(li => ul.appendChild(make('li', '', li)));
    return ul;
  }
  if (b.web !== undefined) return box('web', 'Från nätet, inte från boken eller häftet:', b.web, b.sources ? 'Källor: ' + b.sources : '');
  if (b.own !== undefined) return box('own', 'AI:ns eget svar, inte från boken eller häftet:', b.own);
  if (b.missing !== undefined) return box('miss', 'Saknas:', b.missing);
  return make('p', '', '');
}

function card(qText, answer) {
  const d = make('details');
  const s = d.appendChild(make('summary'));
  s.appendChild(make('span', 'q', qText));
  d.appendChild(answer);
  return d;
}

const mix = arr => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function render(shuffled) {
  content.textContent = '';
  test.sections.forEach(sec => {
    content.appendChild(make('h2', '', sec.title));
    (shuffled ? mix(sec.questions) : sec.questions).forEach(q => {
      const ans = make('div', 'ans');
      q.a.forEach(b => ans.appendChild(block(b)));
      content.appendChild(card(q.q, ans));
    });
  });
  if (test.terms && test.terms.items.length) {
    content.appendChild(make('h2', '', test.terms.title || 'Begrepp'));
    const grid = content.appendChild(make('div', 'terms'));
    (shuffled ? mix(test.terms.items) : test.terms.items).forEach(t => {
      const ans = make('div', 'ans');
      ans.appendChild(make('p', '', t.meaning));
      if (t.pages) ans.appendChild(make('span', 'pg', '(' + t.pages + ')'));
      grid.appendChild(card(t.term, ans));
    });
  }
  updateCount();
}

const all = () => Array.from(content.querySelectorAll('details'));
function updateCount() {
  const a = all();
  $('count').textContent = a.filter(d => d.open).length + ' av ' + a.length + ' öppna';
}

function showError(msg) {
  content.textContent = '';
  content.appendChild(make('div', 'error', msg));
}

// No ?prov= : list the tests in prov-data/index.json.
async function showList() {
  $('back').hidden = true;
  $('intro').textContent = 'Övningsfrågor där man klickar på en fråga för att se svaret.';
  const list = await (await fetch('../prov-data/index.json')).json();
  list.forEach(t => {
    const a = make('a', 'card');
    a.href = '?prov=' + encodeURIComponent(t.id);
    a.appendChild(make('b', '', t.subject + ': ' + t.title));
    a.appendChild(make('br'));
    a.appendChild(document.createTextNode(t.source));
    content.appendChild(a);
  });
}

async function showTest(id) {
  if (!/^[a-z0-9-]{1,60}$/.test(id)) return showError('Ogiltigt prov.');
  const res = await fetch('../prov-data/' + id + '.json');
  if (!res.ok) return showError('Provet finns inte.');
  test = await res.json();
  if (test.format !== 1 || !Array.isArray(test.sections)) return showError('Provet har fel format.');
  document.title = test.title + ': öva inför provet';
  $('title').textContent = test.title + ': öva inför provet';
  $('intro').textContent = test.intro || '';
  $('footer').textContent = test.footer || '';
  $('back').href = './';
  $('bar').hidden = false;
  $('openAll').onclick = () => { all().forEach(d => d.open = true); updateCount(); };
  $('closeAll').onclick = () => { all().forEach(d => d.open = false); updateCount(); };
  $('shuffle').onclick = () => render(true);
  content.addEventListener('toggle', updateCount, true);
  render(false);
}

const id = new URLSearchParams(location.search).get('prov');
(id ? showTest(id) : showList()).catch(e => showError('Kunde inte ladda: ' + e.message));
