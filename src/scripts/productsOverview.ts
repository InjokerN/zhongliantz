// L1 产品中心总览页交互：单行系列筛选搬运、场景 Tab 切换、旧锚点/企业兼容与轻动效
const main = document.querySelector<HTMLElement>('main');
if (main) {
  const sections = Array.from(
    main.querySelectorAll<HTMLElement>('[data-series-section]'),
  );
  const filterCards = Array.from(
    main.querySelectorAll<HTMLAnchorElement>('[data-series-filter]'),
  );
  const firmNotice = main.querySelector<HTMLElement>('[data-firm-notice]');
  const firmNoticeText = firmNotice?.querySelector<HTMLElement>('span') ?? null;
  const resetFirmBtn = main.querySelector<HTMLButtonElement>('[data-firm-reset]');
  const tabs = Array.from(
    main.querySelectorAll<HTMLAnchorElement>('[data-scene-tab]'),
  );
  const panels = Array.from(
    main.querySelectorAll<HTMLElement>('[data-scene-panel]'),
  );
  const scenePicker = main.querySelector<HTMLElement>('#scene-picker');

  // 1. 场景 Tab 切换（3A）
  const activateScene = (id: string, focusTab = false) => {
    const valid = panels.some((p) => p.dataset.scenePanel === id)
      ? id
      : panels[0]?.dataset.scenePanel || '';
    for (const tab of tabs) {
      const on = tab.dataset.sceneTab === valid;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
    }
    for (const panel of panels) {
      panel.hidden = panel.dataset.scenePanel !== valid;
    }
  };

  if (tabs.length && panels.length) {
    const tabList = tabs[0].parentElement;
    tabList?.setAttribute('role', 'tablist');
    for (const tab of tabs) {
      tab.setAttribute('role', 'tab');
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        activateScene(tab.dataset.sceneTab || '');
      });
      tab.addEventListener('keydown', (e) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
        e.preventDefault();
        const idx = tabs.indexOf(tab);
        const next =
          e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? tabs.length - 1
              : (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
                tabs.length;
        activateScene(tabs[next].dataset.sceneTab || '', true);
      });
    }
    for (const panel of panels) panel.setAttribute('role', 'tabpanel');
    activateScene(tabs[0].dataset.sceneTab || '');
  }

  // 2. 单行产品系列筛选（点击某类即把该板块搬至顶部，点击「全部产品」恢复全部）
  const applySeriesFilter = (seriesId: string) => {
    const valid =
      seriesId && sections.some((s) => s.dataset.seriesSection === seriesId)
        ? seriesId
        : '';

    for (const card of filterCards) {
      card.setAttribute(
        'aria-pressed',
        String((card.dataset.seriesFilter || '') === valid),
      );
    }

    for (const sec of sections) {
      const isTarget = Boolean(valid && sec.dataset.seriesSection === valid);
      sec.hidden = Boolean(valid && !isTarget);
      for (const extra of sec.querySelectorAll<HTMLElement>('[data-extra-card]')) {
        extra.hidden = !isTarget;
      }
    }

    if (firmNotice) firmNotice.hidden = true;
  };

  for (const card of filterCards) {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      applySeriesFilter(card.dataset.seriesFilter || '');
    });
  }

  // 3. 多类企业外部直达兼容（如 /products/#company-zhidian）
  const applyMultiFirmFocus = (name: string, allowed: string[]) => {
    for (const card of filterCards) {
      card.setAttribute('aria-pressed', 'false');
    }
    for (const sec of sections) {
      sec.hidden = !allowed.includes(sec.dataset.seriesSection || '');
      for (const extra of sec.querySelectorAll<HTMLElement>('[data-extra-card]')) {
        extra.hidden = true;
      }
    }
    if (firmNotice && firmNoticeText) {
      firmNoticeText.textContent = `当前仅显示「${name}」负责的产品系列`;
      firmNotice.hidden = false;
    }
  };

  resetFirmBtn?.addEventListener('click', () => applySeriesFilter(''));

  // 4. 旧锚点与查询串平滑兼容（#p7、#company-*、#heat、?scene=、?company=、?category=）
  const mapEl = main.querySelector<HTMLScriptElement>('#products-compat-map');
  let compat: {
    products: Record<string, string>;
    categories: Record<string, string>;
    firms: Record<string, string>;
    multiFirms: Record<string, { name: string; types: string[] }>;
  } = { products: {}, categories: {}, firms: {}, multiFirms: {} };
  if (mapEl?.textContent) {
    try {
      compat = JSON.parse(mapEl.textContent);
    } catch {
      // ignore malformed JSON
    }
  }

  const baseDir = location.pathname.endsWith('/')
    ? location.pathname
    : location.pathname + '/';

  const resolveRelative = (rel: string) => baseDir + rel.replace(/^\/+/, '');

  const restore = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    const params = new URLSearchParams(location.search);

    const prodMatch = hash.match(/^p(\d+)$/);
    if (prodMatch && compat.products[prodMatch[1]]) {
      location.replace(resolveRelative(compat.products[prodMatch[1]]));
      return;
    }

    const sceneId = params.get('scene') || '';
    if (sceneId && panels.some((p) => p.dataset.scenePanel === sceneId)) {
      activateScene(sceneId);
      if (scenePicker) {
        requestAnimationFrame(() =>
          scenePicker.scrollIntoView({ behavior: 'auto', block: 'start' }),
        );
      }
      return;
    }

    const qCat = params.get('category') || '';
    if (qCat && compat.categories[qCat]) {
      params.delete('category');
      const qs = params.toString();
      location.replace(
        resolveRelative(compat.categories[qCat]) + (qs ? '?' + qs : ''),
      );
      return;
    }

    const firmId =
      params.get('company') ||
      (hash.startsWith('company-') ? hash.slice('company-'.length) : '');
    if (firmId) {
      if (compat.multiFirms[firmId]) {
        const info = compat.multiFirms[firmId];
        applyMultiFirmFocus(info.name, info.types);
        return;
      }
      if (compat.firms[firmId]) {
        location.replace(resolveRelative(compat.firms[firmId]));
        return;
      }
    }

    if (hash && sections.some((s) => s.dataset.seriesSection === hash)) {
      applySeriesFilter(hash);
    }
  };

  restore();
  window.addEventListener('hashchange', restore);

  // 5. 无初始隐藏 [data-enter] 轻动效
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const animated = Array.from(main.querySelectorAll<HTMLElement>('[data-enter]'));
  if (
    !reduced.matches &&
    'IntersectionObserver' in window &&
    'animate' in Element.prototype
  ) {
    const io = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.animate(
            [
              { opacity: 0.01, transform: 'translateY(14px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ],
            {
              duration: 460,
              delay: Math.min(order++ * 55, 220),
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'both',
            },
          );
        }
      },
      { threshold: 0.08 },
    );
    for (const el of animated) io.observe(el);
  }
}
