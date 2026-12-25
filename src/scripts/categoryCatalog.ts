import {
  setInquiry,
  productContext,
  readCatalogParams,
  withQuery,
} from './productLinks';

const root = document.querySelector<HTMLElement>('#series-catalog');
if (root) {
  const nodes = <T extends HTMLElement = HTMLElement>(selector: string) =>
    Array.from(root.querySelectorAll<T>(selector));

  const toolbar = root.querySelector<HTMLElement>('.toolbar');
  const cards = nodes<HTMLElement>('.product-grid .item');
  const subButtons = nodes<HTMLButtonElement>('[data-subtype]');
  const companyButtons = nodes<HTMLButtonElement>('[data-company]');
  const form = root.querySelector<HTMLFormElement>('#cat-search');
  const input = form?.querySelector<HTMLInputElement>('input') ?? null;
  const count = root.querySelector<HTMLElement>('.result-count');
  const activeBar = root.querySelector<HTMLElement>('.active');
  const empty = root.querySelector<HTMLElement>('.empty');
  const pagination = root.querySelector<HTMLElement>('.pagination');
  const prevBtn = root.querySelector<HTMLButtonElement>('#previous');
  const nextBtn = root.querySelector<HTMLButtonElement>('#next');
  const numbers = root.querySelector<HTMLElement>('.numbers');
  const resetBtns = nodes<HTMLButtonElement>('[data-reset]');

  const pageSize = 12;
  const state = {
    sub: '',
    company: '',
    q: '',
    page: 1,
  };

  if (toolbar) toolbar.hidden = false;

  const validSub = (v: string) =>
    subButtons.some((b) => b.dataset.subtype === v);
  const validCompany = (v: string) =>
    companyButtons.some((b) => b.dataset.company === v);

  const companyLabel = (id: string) =>
    companyButtons.find((b) => b.dataset.company === id)?.textContent?.trim() ||
    '';
  const subLabel = (id: string) =>
    subButtons.find((b) => b.dataset.subtype === id)?.textContent?.trim() || '';

  const buildParams = () => {
    const p = new URLSearchParams();
    if (state.company) p.set('company', state.company);
    if (state.sub) p.set('sub', state.sub);
    if (state.q) p.set('q', state.q);
    if (state.page > 1) p.set('page', String(state.page));
    return p;
  };

  const syncUrl = () => {
    const url = withQuery(location.pathname, buildParams());
    if (url !== location.pathname + location.search) {
      history.replaceState(null, '', url);
    }
  };

  const updateChips = () => {
    if (!activeBar) return;
    const entries: Record<string, string> = {
      company: state.company ? '企业：' + companyLabel(state.company) : '',
      sub: state.sub ? '类型：' + subLabel(state.sub) : '',
      q: state.q ? '关键词：' + state.q : '',
    };
    let any = false;
    for (const [key, label] of Object.entries(entries)) {
      const btn = activeBar.querySelector<HTMLButtonElement>(
        `[data-clear="${key}"]`,
      );
      if (!btn) continue;
      btn.hidden = !label;
      const span = btn.querySelector('span');
      if (span) span.textContent = label;
      if (label) any = true;
    }
    activeBar.hidden = !any;
    for (const btn of resetBtns) {
      if (btn.classList.contains('reset')) btn.disabled = !any;
    }
  };

  const render = (sync = true) => {
    const terms = state.q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const matched = cards.filter((card) => {
      if (state.sub && card.dataset.sub !== state.sub) return false;
      if (
        state.company &&
        !(card.dataset.companies || '').split(',').includes(state.company)
      ) {
        return false;
      }
      if (terms.length) {
        const hay = (card.dataset.search || '').toLowerCase();
        const compact = hay.replace(/[\s\-_/（）()]+/g, '');
        if (
          !terms.every((t) => {
            const ct = t.replace(/[\s\-_/（）()]+/g, '');
            return hay.includes(t) || (ct && compact.includes(ct));
          })
        )
          return false;
      }
      return true;
    });

    const pages = Math.max(1, Math.ceil(matched.length / pageSize));
    state.page = Math.min(Math.max(1, state.page), pages);
    const start = (state.page - 1) * pageSize;
    const visible = new Set(matched.slice(start, start + pageSize));
    const qs = buildParams();
    const firmName = state.company ? companyLabel(state.company) : '';

    for (const card of cards) {
      const show = visible.has(card);
      card.hidden = !show;
      if (show) {
        const link = card.querySelector<HTMLAnchorElement>('[data-product-link]');
        if (link) link.href = withQuery(link.pathname, qs);
        const ask = card.querySelector<HTMLAnchorElement>('.ask');
        if (ask) {
          setInquiry(ask, productContext(card.dataset.name || '', firmName));
        }
      }
    }

    for (const btn of subButtons) {
      btn.setAttribute(
        'aria-pressed',
        String((btn.dataset.subtype || '') === state.sub),
      );
    }
    for (const btn of companyButtons) {
      btn.setAttribute(
        'aria-pressed',
        String((btn.dataset.company || '') === state.company),
      );
    }
    if (input && input.value !== state.q) input.value = state.q;
    if (count) count.textContent = `共 ${matched.length} 款`;
    if (empty) empty.hidden = matched.length > 0;

    if (pagination && numbers && prevBtn && nextBtn) {
      pagination.hidden = pages <= 1;
      prevBtn.disabled = state.page <= 1;
      nextBtn.disabled = state.page >= pages;
      numbers.innerHTML = '';
      for (let i = 1; i <= pages; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(i);
        if (i === state.page) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => {
          state.page = i;
          render();
          root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        numbers.append(b);
      }
    }

    updateChips();
    if (sync) syncUrl();
  };

  for (const btn of subButtons) {
    btn.addEventListener('click', () => {
      state.sub = btn.dataset.subtype || '';
      state.page = 1;
      render();
    });
  }

  for (const btn of companyButtons) {
    btn.addEventListener('click', () => {
      state.company = btn.dataset.company || '';
      state.page = 1;
      render();
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.q = (input?.value || '').trim().slice(0, 80);
    state.page = 1;
    render();
  });

  input?.addEventListener('input', () => {
    if (input.value === '' && state.q) {
      state.q = '';
      state.page = 1;
      render();
    }
  });

  for (const clearBtn of nodes<HTMLButtonElement>('[data-clear]')) {
    clearBtn.addEventListener('click', () => {
      const key = clearBtn.dataset.clear;
      if (key === 'sub') state.sub = '';
      if (key === 'company') state.company = '';
      if (key === 'q') state.q = '';
      state.page = 1;
      render();
    });
  }

  for (const btn of resetBtns) {
    btn.addEventListener('click', () => {
      state.sub = '';
      state.company = '';
      state.q = '';
      state.page = 1;
      render();
    });
  }

  prevBtn?.addEventListener('click', () => {
    if (state.page > 1) {
      state.page -= 1;
      render();
    }
  });

  nextBtn?.addEventListener('click', () => {
    state.page += 1;
    render();
  });

  // Restore from URL query params
  const params = readCatalogParams();
  const qSub = params.get('sub') || '';
  const qCompany = params.get('company') || '';
  const qSearch = params.get('q') || '';
  const qPage = Number(params.get('page') || '1');
  if (qSub && validSub(qSub)) state.sub = qSub;
  if (qCompany && validCompany(qCompany)) state.company = qCompany;
  if (qSearch) state.q = qSearch;
  if (Number.isInteger(qPage) && qPage > 1) state.page = qPage;

  render(false);

  // Focus returned card if #return-p{id}
  const returnMatch = location.hash.match(/^#return-p(\d+)$/);
  if (returnMatch) {
    const target = root.querySelector<HTMLElement>('#p' + returnMatch[1]);
    if (target && !target.hidden) {
      requestAnimationFrame(() =>
        target.scrollIntoView({ block: 'center', behavior: 'auto' }),
      );
    }
  }
}
