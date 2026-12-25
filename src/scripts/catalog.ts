import {
  setInquiry,
  productContext,
  readCatalogParams,
  withQuery,
} from './productLinks';

const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const nodes = <T extends HTMLElement = HTMLElement>(selector: string) =>
  Array.from(document.querySelectorAll<T>(selector));
const cards = nodes('.product-grid .item');
const categories = nodes<HTMLAnchorElement>('[data-series]');
const companies = nodes<HTMLButtonElement>('[data-company]');
const subtypes = nodes<HTMLButtonElement>('[data-subtype]');
const tabs = nodes<HTMLAnchorElement>('[data-scene-tab]');
const panels = nodes('[data-scene-panel]');
const search = find<HTMLFormElement>('#product-search');
const input = search.querySelector('input')!;
const pagination = find('.pagination');
const numbers = find('.numbers');
const previous = find<HTMLButtonElement>('#previous');
const next = find<HTMLButtonElement>('#next');
const setConsult = find<HTMLAnchorElement>('#set-consult');
const categoryNote = find('.category-note');
const topActions = nodes<HTMLAnchorElement>(
  '#inquiry [data-open-contact],header [data-open-contact]',
);
const clears = nodes<HTMLButtonElement>('[data-clear]');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const size = 12;
let params = new URLSearchParams();
let currentPage = 1;
let firstRender = true;

function compatible(card: HTMLElement, id: string) {
  return !id || card.dataset.companies!.split(',').includes(id);
}

function useScene(id: string) {
  for (const tab of tabs) {
    const on = tab.dataset.sceneTab === id;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
  }
  for (const panel of panels) panel.hidden = panel.dataset.scenePanel !== id;
}
function renderPages(total: number) {
  pagination.hidden = total <= 1;
  numbers.replaceChildren();
  previous.disabled = currentPage <= 1;
  next.disabled = currentPage >= total;
  const start = Math.max(1, Math.min(currentPage - 1, total - 2));
  for (let i = start; i <= Math.min(total, start + 2); i++) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = String(i);
    b.setAttribute('aria-label', '第 ' + i + ' 页，共 ' + total + ' 页');
    if (i === currentPage) b.setAttribute('aria-current', 'page');
    b.addEventListener('click', () => pageTo(i));
    numbers.append(b);
  }
}
function normalize(term: string) {
  return term.toLowerCase().replace(/[\s-]/g, '');
}

function render() {
  const cat = categories.find(
    (a) => a.dataset.series === params.get('category'),
  );
  const company = companies.find(
    (b) => b.dataset.company === params.get('company'),
  );
  const panel = panels.find(
    (p) => p.dataset.scenePanel === params.get('scene'),
  );
  const category = cat?.dataset.series || '';
  // 在整套场景中，企业仅代表有对应设备的意向对接方，不限制其余配套设备。
  const requestedFirm = company?.dataset.company || '';
  const firmName = company?.textContent?.trim() || '';
  const firm = panel ? '' : requestedFirm;
  const subtype = subtypes.find(
    (b) =>
      b.closest<HTMLElement>('[data-parent]')?.dataset.parent === category &&
      b.dataset.subtype === params.get('sub'),
  );
  if (!cat) params.delete('category');
  if (!company) params.delete('company');
  if (!subtype) params.delete('sub');
  if (!panel) params.delete('scene');
  const scene = panel?.dataset.scenePanel;
  const sceneName =
    tabs.find((t) => t.dataset.sceneTab === scene)?.textContent?.trim() || '';
  const ids = panel?.dataset.ids?.split(',') || [];
  const query = params.get('q') || '';
  input.value = query;
  const terms = query.toLowerCase().split(/\s+/).map(normalize).filter(Boolean);

  for (const link of categories) {
    const type = link.dataset.series;
    const allowed = cards.some(
      (c) => c.dataset.type === type && compatible(c, firm),
    );
    link.setAttribute('aria-disabled', String(!allowed));
    link.setAttribute('aria-pressed', String(type === category));
    link.tabIndex = allowed ? 0 : -1;
    const target = new URLSearchParams(params);
    target.delete('page');
    target.delete('sub');
    target.delete('scene');
    if (type === category) target.delete('category');
    else target.set('category', type!);
    link.href = withQuery('/products/', target) + '#catalog';
  }
  for (const b of companies) {
    const id = b.dataset.company!;
    b.disabled =
      !!id &&
      !!category &&
      !cards.some((c) => c.dataset.type === category && compatible(c, id));
    b.setAttribute('aria-pressed', String(firm === id));
  }
  for (const row of nodes('[data-parent]'))
    row.hidden = row.dataset.parent !== category;
  for (const b of subtypes) {
    b.setAttribute(
      'aria-pressed',
      String(b.dataset.subtype === (subtype?.dataset.subtype || '')),
    );
    b.disabled =
      !!b.dataset.subtype &&
      !cards.some(
        (c) =>
          c.dataset.type === category &&
          c.dataset.sub === b.dataset.subtype &&
          compatible(c, firm),
      );
  }

  const matches = cards.filter((card) => {
    if (category && card.dataset.type !== category) return false;
    if (!compatible(card, firm)) return false;
    if (subtype && card.dataset.sub !== subtype.dataset.subtype) return false;
    if (scene && !ids.includes(card.dataset.id!)) return false;
    const text = normalize(card.dataset.search!);
    return terms.every((term) => text.includes(term));
  });
  const pages = Math.ceil(matches.length / size);
  const returnIndex = firstRender
    ? matches.findIndex((c) => location.hash === '#return-' + c.id)
    : -1;
  const requestedPage =
    returnIndex >= 0
      ? Math.floor(returnIndex / size) + 1
      : parseInt(params.get('page') || '1', 10);
  currentPage = Math.max(1, Math.min(requestedPage || 1, pages));
  if (currentPage === 1) params.delete('page');
  else params.set('page', String(currentPage));
  const visible = new Set(
    matches.slice((currentPage - 1) * size, currentPage * size),
  );
  for (const card of cards) {
    card.hidden = !visible.has(card);
    if (card.hidden) continue;
    const anchor = card.querySelector<HTMLAnchorElement>(
      '[data-product-link]',
    )!;
    anchor.href = withQuery(anchor.pathname, params);
    const preference = compatible(card, requestedFirm) ? firmName : '';
    setInquiry(
      card.querySelector<HTMLAnchorElement>('.ask')!,
      productContext(card.dataset.name!, preference, sceneName),
    );
  }
  const count = find('.result-count');
  count.textContent =
    '共 ' +
    matches.length +
    (count.dataset.demo === 'true' ? ' 款示例' : ' 款');
  find('.empty').hidden = matches.length > 0;
  renderPages(pages);

  const labels: Record<string, string | undefined> = {
    category: cat?.dataset.label,
    company: scene && firmName ? '意向对接：' + firmName : firmName,
    sub: subtype?.textContent?.trim(),
    q: query && '搜索：' + query,
    scene: sceneName,
  };
  for (const b of clears) {
    const label = labels[b.dataset.clear!];
    b.hidden = !label;
    b.querySelector('span')!.textContent = label || '';
    b.setAttribute('aria-label', '取消筛选 ' + (label || ''));
  }
  const filtered = clears.some((b) => !b.hidden);
  find('.active').hidden = !filtered;
  find<HTMLButtonElement>('.reset').disabled = !params.size;
  categoryNote.hidden = !cat && !panel;
  categoryNote.textContent = panel
    ? '以下为该场景的推荐设备组合。单品可分别咨询，整套方案可统一对接。'
    : cat?.dataset.detail || '';
  setConsult.hidden = !panel;
  if (panel) {
    useScene(scene!);
    setInquiry(
      setConsult,
      productContext(panel.dataset.requirement!, firmName),
    );
  }
  const interest = [cat?.dataset.label, subtype?.textContent?.trim(), query]
    .filter(Boolean)
    .join(' · ');
  const context = productContext(
    panel?.dataset.requirement || interest,
    firmName,
  );
  for (const link of topActions) setInquiry(link, context);
  for (const p of panels) {
    const relevant = p.dataset
      .ids!.split(',')
      .some((id) =>
        cards.some((c) => c.dataset.id === id && compatible(c, requestedFirm)),
      );
    const item =
      p.dataset.requirement! +
      (requestedFirm && relevant ? '，意向对接企业：' + firmName : '');
    setInquiry(
      p.querySelector<HTMLAnchorElement>('[data-open-contact]')!,
      item,
    );
    for (const link of p.querySelectorAll<HTMLAnchorElement>(
      '[data-scene-product]',
    )) {
      const card = cards.find(
        (c) => c.dataset.id === link.dataset.sceneProduct,
      );
      const qs = new URLSearchParams({ scene: p.dataset.scenePanel! });
      if (card && requestedFirm && relevant) qs.set('company', requestedFirm);
      link.href = withQuery(link.pathname, qs);
    }
  }
  if (!firstRender && !reduced.matches && 'animate' in Element.prototype)
    find('.product-grid').animate([{ opacity: 0.6 }, { opacity: 1 }], {
      duration: 180,
    });
  firstRender = false;
}

function scrollToSection(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ block: 'start', behavior: 'instant' });
}
function commit(patch: Record<string, string>, scroll = '') {
  params.delete('page');
  for (const [key, value] of Object.entries(patch)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  render();
  const url = withQuery('/products/', params);
  if (url !== location.pathname + location.search + location.hash)
    history.pushState(null, '', url);
  if (scroll) scrollToSection(scroll);
}
function reset() {
  params = new URLSearchParams();
  commit({}, 'catalog');
}
function pageTo(page: number) {
  commit({ page: String(page) }, 'results');
  find('#results').focus({ preventScroll: true });
}
function restore() {
  params = readCatalogParams();
  const key = location.hash.slice(1);
  const product = cards.find((c) => c.id === key);
  if (product) {
    location.replace(
      product.querySelector<HTMLAnchorElement>('[data-product-link]')!.pathname,
    );
    return;
  }
  // 兼容旧的系列及企业锚点，包括同页菜单跳转。
  const category = categories.find((c) => c.dataset.series === key);
  const company = companies.find((c) => key === 'company-' + c.dataset.company);
  if (category || company || key === 'all') {
    params = new URLSearchParams();
    if (category) params.set('category', key);
    if (company) params.set('company', company.dataset.company!);
    history.replaceState(
      null,
      '',
      withQuery('/products/', params) + '#catalog',
    );
  }
  const wasInitial = firstRender;
  render();
  if (key.startsWith('return-'))
    history.replaceState(
      null,
      '',
      withQuery('/products/', params) + location.hash,
    );
  if (
    category ||
    company ||
    key === 'all' ||
    (wasInitial && !key && params.size)
  )
    scrollToSection(currentPage > 1 ? 'results' : 'catalog');
  if (key.startsWith('return-')) {
    const target = cards.find((c) => c.id === key.slice(7) && !c.hidden);
    if (target) target.scrollIntoView({ block: 'center', behavior: 'instant' });
    else scrollToSection('catalog');
  }
}

for (const link of categories) {
  link.setAttribute('role', 'button');
  link.addEventListener('keydown', (e) => {
    if (e.key === ' ') {
      e.preventDefault();
      link.click();
    }
  });
  link.addEventListener('click', (e) => {
    if (link.getAttribute('aria-disabled') === 'true') {
      e.preventDefault();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const type = link.dataset.series!;
    commit({
      category: params.get('category') === type ? '' : type,
      sub: '',
      scene: '',
    });
  });
}
for (const b of companies)
  b.addEventListener('click', () =>
    commit({ company: b.dataset.company!, scene: '' }),
  );
for (const b of subtypes)
  b.addEventListener('click', () => commit({ sub: b.dataset.subtype! }));
for (const b of clears)
  b.addEventListener('click', () => {
    const key = b.dataset.clear!;
    commit(key === 'category' ? { category: '', sub: '' } : { [key]: '' });
  });
for (const b of nodes('[data-reset]')) b.addEventListener('click', reset);
previous.addEventListener('click', () => pageTo(currentPage - 1));
next.addEventListener('click', () => pageTo(currentPage + 1));
search.addEventListener('submit', (e) => {
  e.preventDefault();
  commit({ q: input.value.trim(), scene: '' }, 'results');
});

find('.scene-tabs').setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  panels[index].setAttribute('role', 'tabpanel');
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    useScene(tab.dataset.sceneTab!);
  });
  tab.addEventListener('keydown', (e) => {
    const keys: Record<string, number> = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      ' ': index,
    };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    const selected = tabs[keys[e.key]];
    selected.focus();
    useScene(selected.dataset.sceneTab!);
  });
});
for (const button of nodes('[data-locate-scene]')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const scene = button.dataset.locateScene!;
    const firm = params.get('company') || '';
    const ids = panels
      .find((p) => p.dataset.scenePanel === scene)!
      .dataset.ids!.split(',');
    const compatibleFirm = cards.some(
      (c) => ids.includes(c.dataset.id!) && compatible(c, firm),
    );
    params = new URLSearchParams();
    commit({ scene, company: compatibleFirm ? firm : '' }, 'results');
  });
}
if (tabs.length) useScene(tabs[0].dataset.sceneTab!);
for (const el of [search, find('.filters-area'), find('.filter-actions')])
  el.hidden = false;
window.addEventListener('popstate', restore);
window.addEventListener('hashchange', restore);
restore();
