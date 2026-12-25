const directory = document.querySelector<HTMLElement>('#case-directory');
if (directory) {
  const featuredSection = document.querySelector<HTMLElement>('#featured-cases');
  const toolbar = directory.querySelector<HTMLElement>('.toolbar');
  const grid = directory.querySelector<HTMLElement>('.case-grid');
  const cards = Array.from(
    directory.querySelectorAll<HTMLElement>('.case-card'),
  );
  const industryButtons = Array.from(
    directory.querySelectorAll<HTMLButtonElement>('button[data-industry]'),
  );
  const catButtons = Array.from(
    directory.querySelectorAll<HTMLButtonElement>('[data-cat]'),
  );
  const sortButtons = Array.from(
    directory.querySelectorAll<HTMLButtonElement>('[data-sort]'),
  );
  const form = directory.querySelector<HTMLFormElement>('#case-search');
  const input = form?.querySelector<HTMLInputElement>('input') ?? null;
  const countEl = directory.querySelector<HTMLElement>('.result-count');
  const modeHint = directory.querySelector<HTMLElement>('[data-mode-hint]');
  const sceneChip = directory.querySelector<HTMLElement>('[data-scene-chip]');
  const sceneChipText = sceneChip?.querySelector<HTMLElement>('span') ?? null;
  const clearSceneBtn =
    directory.querySelector<HTMLButtonElement>('[data-clear-scene]');
  const empty = directory.querySelector<HTMLElement>('.empty');
  const pagination = directory.querySelector<HTMLElement>('.pagination');
  const prevBtn = directory.querySelector<HTMLButtonElement>('#case-prev');
  const nextBtn = directory.querySelector<HTMLButtonElement>('#case-next');
  const numbers = directory.querySelector<HTMLElement>('.numbers');
  const resetBtns = Array.from(
    directory.querySelectorAll<HTMLButtonElement>('[data-reset]'),
  );

  const sceneLabels: Record<string, string> = {
    home: '住宅采暖',
    hotel: '酒店热水',
    factory: '工业园区',
    rooftop: '屋顶能源',
  };

  const pageSize = 12;
  const state = {
    industry: '',
    scene: '',
    cat: '',
    q: '',
    sort: 'featured' as 'featured' | 'year',
    p: 1,
  };

  if (toolbar) toolbar.hidden = false;

  const validIndustry = (v: string) =>
    industryButtons.some((b) => b.dataset.industry === v);
  const validCat = (v: string) =>
    catButtons.some((b) => b.dataset.cat === v);
  const validScene = (v: string) => Boolean(sceneLabels[v]);

  const buildParams = () => {
    const p = new URLSearchParams();
    if (state.industry) p.set('industry', state.industry);
    if (state.scene) p.set('scene', state.scene);
    if (state.cat) p.set('cat', state.cat);
    if (state.q) p.set('q', state.q);
    if (state.sort !== 'featured') p.set('sort', state.sort);
    if (state.p > 1) p.set('p', String(state.p));
    return p;
  };

  const withQuery = (path: string, params: URLSearchParams) => {
    const qs = params.toString();
    return qs ? `${path}?${qs}` : path;
  };

  const syncUrl = () => {
    const nextUrl = withQuery(location.pathname, buildParams());
    if (nextUrl !== location.pathname + location.search) {
      history.replaceState(null, '', nextUrl);
    }
  };

  const isDefaultView = () =>
    !state.industry &&
    !state.scene &&
    !state.cat &&
    !state.q &&
    state.sort === 'featured' &&
    state.p === 1;

  const render = (sync = true) => {
    const defaultView = isDefaultView();
    if (featuredSection) {
      featuredSection.hidden = !defaultView;
    }

    const terms = state.q
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const matched = cards.filter((card) => {
      if (defaultView) {
        return card.dataset.featured === 'false';
      }
      if (state.industry && card.dataset.industry !== state.industry) {
        return false;
      }
      if (state.scene && card.dataset.scene !== state.scene) {
        return false;
      }
      if (
        state.cat &&
        !(card.dataset.categories || '').split(',').includes(state.cat)
      ) {
        return false;
      }
      if (terms.length) {
        const hay = (card.dataset.search || '').toLowerCase();
        const compact = hay.replace(/[\s\-_/（）()·]+/g, '');
        if (
          !terms.every((t) => {
            const ct = t.replace(/[\s\-_/（）()·]+/g, '');
            return hay.includes(t) || (ct && compact.includes(ct));
          })
        ) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...matched].sort((a, b) => {
      if (state.sort === 'year') {
        const diff =
          Number(b.dataset.year || 0) - Number(a.dataset.year || 0);
        if (diff !== 0) return diff;
      }
      return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
    });

    const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
    state.p = Math.min(Math.max(1, state.p), totalPages);
    const start = (state.p - 1) * pageSize;
    const pageItems = sorted.slice(start, start + pageSize);
    const visibleSet = new Set(pageItems);
    const qs = buildParams();

    if (grid) {
      for (const card of sorted) {
        grid.append(card);
      }
    }

    for (const card of cards) {
      const show = visibleSet.has(card);
      card.hidden = !show;
      if (show) {
        const link = card.querySelector<HTMLAnchorElement>('[data-case-link]');
        if (link) {
          link.href = withQuery(link.pathname, qs);
        }
      }
    }

    for (const btn of industryButtons) {
      btn.setAttribute(
        'aria-pressed',
        String((btn.dataset.industry || '') === state.industry),
      );
    }
    for (const btn of catButtons) {
      btn.setAttribute(
        'aria-pressed',
        String((btn.dataset.cat || '') === state.cat),
      );
    }
    for (const btn of sortButtons) {
      btn.setAttribute(
        'aria-pressed',
        String((btn.dataset.sort || 'featured') === state.sort),
      );
    }
    if (input && input.value !== state.q) input.value = state.q;

    if (sceneChip && sceneChipText) {
      sceneChip.hidden = !state.scene;
      sceneChipText.textContent = state.scene
        ? `当前场景：${sceneLabels[state.scene]}`
        : '';
    }

    if (countEl) {
      countEl.textContent = defaultView
        ? `标准案例 ${matched.length} 项（全库共 ${cards.length} 项）`
        : `命中 ${matched.length} 项案例`;
    }
    if (modeHint) {
      modeHint.textContent = defaultView
        ? '上方已重点展示 3 项标杆大案例，下方呈现其余标准行业案例；触发筛选或搜索时将检索全库。'
        : '已切换为全库检索视图，涵盖全部标杆与标准行业案例。';
    }

    const hasAnyFilter = !defaultView;
    for (const btn of resetBtns) {
      if (btn.classList.contains('reset')) {
        btn.disabled = !hasAnyFilter;
      }
    }

    if (empty) empty.hidden = matched.length > 0;

    if (pagination && numbers && prevBtn && nextBtn) {
      pagination.hidden = totalPages <= 1;
      prevBtn.disabled = state.p <= 1;
      nextBtn.disabled = state.p >= totalPages;
      numbers.innerHTML = '';
      for (let i = 1; i <= totalPages; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = String(i);
        if (i === state.p) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => {
          state.p = i;
          render();
          directory.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        numbers.append(b);
      }
    }

    if (sync) syncUrl();
  };

  for (const btn of industryButtons) {
    btn.addEventListener('click', () => {
      state.industry = btn.dataset.industry || '';
      state.p = 1;
      render();
    });
  }

  for (const btn of catButtons) {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.cat || '';
      state.p = 1;
      render();
    });
  }

  for (const btn of sortButtons) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.sort === 'year' ? 'year' : 'featured';
      state.sort = next;
      state.p = 1;
      render();
    });
  }

  clearSceneBtn?.addEventListener('click', () => {
    state.scene = '';
    state.p = 1;
    render();
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.q = (input?.value || '').trim().slice(0, 80);
    state.p = 1;
    render();
  });

  input?.addEventListener('input', () => {
    if (input.value === '' && state.q) {
      state.q = '';
      state.p = 1;
      render();
    }
  });

  for (const btn of resetBtns) {
    btn.addEventListener('click', () => {
      state.industry = '';
      state.scene = '';
      state.cat = '';
      state.q = '';
      state.sort = 'featured';
      state.p = 1;
      render();
    });
  }

  prevBtn?.addEventListener('click', () => {
    if (state.p > 1) {
      state.p -= 1;
      render();
      directory.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  nextBtn?.addEventListener('click', () => {
    state.p += 1;
    render();
    directory.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Restore from URL query params
  const params = new URLSearchParams(location.search);
  const qInd = params.get('industry') || '';
  const qScene = params.get('scene') || '';
  const qCat = params.get('cat') || '';
  const qSearch = params.get('q') || '';
  const qSort = params.get('sort') || '';
  const qPage = Number(params.get('p') || '1');

  if (qInd && validIndustry(qInd)) state.industry = qInd;
  if (qScene && validScene(qScene)) state.scene = qScene;
  if (qCat && validCat(qCat)) state.cat = qCat;
  if (qSearch) state.q = qSearch.slice(0, 80);
  if (qSort === 'year') state.sort = 'year';
  if (Number.isInteger(qPage) && qPage > 1) state.p = qPage;

  render(false);
}

// Lightweight scroll reveal without initial hidden state
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (
  !reduced.matches &&
  'IntersectionObserver' in window &&
  'animate' in Element.prototype
) {
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reduced.matches || entry.boundingClientRect.top < 100) continue;
        entry.target.animate(
          [
            { opacity: 0.35, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          {
            duration: 460,
            delay: Math.min(order++, 3) * 45,
            easing: 'cubic-bezier(.2,.7,.2,1)',
            fill: 'backwards',
          },
        );
      }
    },
    { rootMargin: '0px 0px 24px' },
  );
  document
    .querySelectorAll('main [data-enter]')
    .forEach((el) => observer.observe(el));
}
