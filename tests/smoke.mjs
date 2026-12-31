import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'msedge',
});
try {
  const context = await browser.newContext({
    permissions: ['clipboard-read', 'clipboard-write'],
    reducedMotion: 'reduce',
    baseURL: process.env.BASE_URL || 'http://127.0.0.1:4321',
  });
  const page = await context.newPage();
  let inquiryMockMode = 'ok';
  await page.route('https://inquiry.siarete.com/**', async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') {
      await route.fulfill({
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
      return;
    }
    if (inquiryMockMode === 'ok') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json; charset=utf-8',
        headers: {
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({ ok: true }),
      });
      return;
    }
    await route.abort('failed');
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(4000);
  for (const route of [
    '/',
    '/platform/',
    '/about/',
    '/about/zhidian/',
    '/about/yitong/',
    '/about/yibeng/',
    '/about/zhishui/',
    '/about/meisennier/',
    '/cases/',
    '/cases/detail/',
    '/contact/',
    '/products/',
    '/products/series/heat/',
    '/products/series/pump/',
    '/products/series/tank/',
    '/products/series/control/',
    '/products/series/solar/',
    '/products/series/pv/',
    '/service/',
    '/solutions/',
    '/solutions/home/',
    '/solutions/hotel/',
    '/solutions/factory/',
    '/solutions/rooftop/',
  ]) {
    await page.goto(route);
    await page.waitForLoadState('networkidle');
    for (const s of [
      '#masthead',
      'footer',
      '#quick-contact',
      '#contact-modal',
      '.scroll-indicator',
    ]) {
      assert.equal(await page.locator(s).count(), 1, route + ' missing ' + s);
    }
    assert.equal(
      await page.locator('aside.inquiry').count(),
      ['/contact/'].includes(route) ? 0 : 1,
      route + ' inquiry',
    );
    assert.equal(
      await page.locator('.banner').count(),
      ['/contact/', '/products/'].includes(route) ? 1 : 0,
      route + ' banner',
    );
    assert.equal(
      await page.locator('.solutions-hero').count(),
      route === '/solutions/' ? 1 : 0,
      route + ' solutions-hero',
    );
    assert.equal(
      await page.locator('.cases-hero').count(),
      route === '/cases/' ? 1 : 0,
      route + ' cases-hero',
    );
    assert.equal(
      await page.locator('.service-hero').count(),
      route === '/service/' ? 1 : 0,
      route + ' service-hero',
    );
    assert.equal(
      await page.locator('.platform-hero').count(),
      route === '/platform/' ? 1 : 0,
      route + ' platform-hero',
    );
    assert.equal(
      await page.locator('.about-hero').count(),
      route === '/about/' ? 1 : 0,
      route + ' missing .about-hero',
    );
    assert.equal(await page.locator('h1').count(), 1, route + ' h1');
    assert.match(await page.title(), /众联九州/);
    assert.doesNotMatch(
      await page.content(),
      /众联投资集团|众联投资|热泵侠集团|REPENGXIA GROUP|集团/,
    );
    assert.equal(
      (await page.locator('header .brand').textContent()).replace(/\s/g, ''),
      '众联九州',
    );
    assert.equal(await page.locator('header .brand small').count(), 0);
    assert.equal(
      (await page.locator('footer .brand').textContent()).replace(/\s/g, ''),
      '众联九州能源与水系统产业生态',
    );
    assert.doesNotMatch(
      (await page.locator('footer').textContent()) || '',
      /从单品选型到系统配套/,
    );
    assert.equal(await page.locator('footer a[href*="image-credits"]').count(), 0);
    const footerText = (await page.locator('footer').textContent()) || '';
    const copyrightText =
      (await page.locator('footer .copyright').textContent()) || '';
    assert.doesNotMatch(footerText, /图片来源/);
    assert.match(copyrightText, /众联九州/);
    assert.match(copyrightText, /保留所有权利/);
    assert.match(footerText, /\+86 19973133701/);
    assert.match(footerText, /2697577662@qq\.com/);
    assert.match(footerText, /湖南省长沙市长沙县安沙镇宋水公路环风环保产业园301/);
    for (const width of [320, 375, 430, 640, 768, 960, 961, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      const sw = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      if (sw > width) errors.push(route + width + ' scroll ' + sw);
    }
    console.log('layout', route);
  }
  await page.goto('/');
  for (const navWidth of [961, 1024, 1280]) {
    await page.setViewportSize({ width: navWidth, height: 850 });
    const navCheck = await page.evaluate(() => {
      const links = Array.from(
        document.querySelectorAll('header nav .nav-link'),
      );
      const header = document.querySelector('#masthead');
      return {
        count: links.length,
        allSingleLine: links.every((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return range.getClientRects().length <= 1;
        }),
        overflow: header ? header.scrollWidth > window.innerWidth : false,
      };
    });
    assert.equal(navCheck.count, 7, '8-entry nav should have 7 nav links');
    assert.equal(
      navCheck.allSingleLine,
      true,
      `nav links wrapped at ${navWidth}px`,
    );
    assert.equal(navCheck.overflow, false, `header overflow at ${navWidth}px`);
  }
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollbarWidth,
    ),
    'none',
  );
  assert.equal(await page.locator('.scroll-indicator').count(), 1);
  assert.equal(
    await page
      .locator('.scroll-indicator')
      .evaluate((el) => getComputedStyle(el).opacity),
    '1',
  );
  assert.equal(
    await page
      .locator('.scroll-indicator')
      .evaluate((el) => getComputedStyle(el).cursor),
    'default',
  );
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [430, 932],
    [640, 800],
    [820, 1180],
    [1024, 768],
    [1024, 1024],
    [1280, 720],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1080],
    [3440, 1440],
    [844, 390],
    [667, 375],
    [568, 320],
    [1500, 460],
  ]) {
    await page.setViewportSize({ width, height });
    const bounds = await page.evaluate(() => {
      const box = (s) => document.querySelector(s).getBoundingClientRect();
      return {
        bottom: box('.hero').bottom,
        top: box('.hero').top,
        head: box('#masthead').bottom,
        actions: box('.hero-actions').bottom,
        picture: box('.hero picture').width,
      };
    });
    assert.ok(
      Math.abs(bounds.bottom - height) < 1 &&
        bounds.picture === width &&
        bounds.top === bounds.head &&
        bounds.actions <= height,
      JSON.stringify({ width, height, bounds }),
    );
  }
  console.log('17 full-window hero layouts checked');
  for (const width of [1366, 375]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const select = (s) => page.locator(s);
    assert.equal(await select('h1').count(), 1);
    const topButton = select('#quick-contact a[href="#top"]');
    assert.equal(await topButton.isVisible(), false);
    const chaportMeta = await page.evaluate(() => ({
      appId: window.chaportConfig?.appId,
      lang: window.chaportConfig?.language?.use,
      teamName: window.chaportConfig?.appearance?.teamName,
      windowColor: window.chaportConfig?.appearance?.windowColor,
      hasApi: typeof window.chaport?.on === 'function',
    }));
    assert.equal(chaportMeta.appId, '6b35cf6bf13042a8975307a1');
    assert.equal(chaportMeta.lang, 'zh-cn');
    assert.equal(chaportMeta.teamName, '众联九州客服');
    assert.equal(chaportMeta.windowColor, '#0471bc');
    assert.equal(chaportMeta.hasApi, true);
    await select('[aria-controls="quick-phone"]').click();
    await select('#quick-phone').waitFor();
    assert.equal(await select('#quick-phone .qr-slot').count(), 1);
    assert.equal(
      await select(
        '#quick-phone .qr-slot img, #quick-phone .qr-placeholder',
      ).count(),
      1,
    );
    assert.match(
      await select('#quick-phone .qr-slot small').textContent(),
      /企业微信/,
    );
    await select('#quick-phone .close').click();
    assert.equal(await select('#quick-phone').isVisible(), false);
    await select('[aria-controls="quick-phone"]').click();
    await select('#quick-phone').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await select('#quick-phone').isVisible(), false);
    await select('a[href="#solutions"]').click();
    await topButton.click();
    await topButton.waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => window.scrollY), 0);
    await select('a[href="#solutions"]').click();
    const panelsHeight = await select('#solutions .panels').evaluate(
      (el) => el.offsetHeight,
    );
    for (const key of ['home', 'factory', 'rooftop', 'hotel']) {
      await select('[aria-controls="scene-' + key + '"]').click();
      assert.equal(
        await select('#solutions .panels').evaluate((el) => el.offsetHeight),
        panelsHeight,
      );
      assert.equal(
        await select('.application:visible').getAttribute('id'),
        'scene-' + key,
      );
      assert.equal(
        await select('.application:visible .equipment a').count(),
        3,
      );
      assert.equal(
        await select('.application:visible .btn').getAttribute('href'),
        '/solutions/' + key + '/',
      );
    }
    await select('#scene-hotel .link').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /酒店热水/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    for (const i of [0, 1, 2]) {
      await select('[data-case="case-' + i + '"]').click();
      await select('#case-' + i + '[open]').waitFor();
      assert.equal(await select('#case-' + i + ' .related a').count(), 3);
      await page.keyboard.press('Escape');
      assert.equal(await select('#cases dialog[open]').count(), 0);
    }
    const cards = select('#inquiry .consultation');
    assert.equal(await cards.count(), 2);
    const boxes = await cards.evaluateAll((nodes) =>
      nodes.map((el) => el.getBoundingClientRect().top),
    );
    assert.equal(boxes[0] === boxes[1], width > 740);
    for (const topic of ['产品选型', '售后服务', '项目配套', '渠道合作']) {
      await select('#inquiry a[data-topic="' + topic + '"]').click();
      await select('#contact-modal[open]').waitFor();
      assert.equal(await select('#modal-request select').inputValue(), topic);
      await page.keyboard.press('Escape');
    }
    await select('#group summary').click();
    assert.equal(await select('#group .company:visible').count(), 0);
    await select('#group summary').click();
    assert.equal(await select('#group .company:visible').count(), 6);
    assert.match(
      await select('.category[href$="/pump/"]').innerText(),
      /壹泵江湖/,
    );
    const beforeSearch = await page.evaluate(() => ({
      clientW: document.documentElement.clientWidth,
      wrapLeft: document.querySelector('header .wrap').getBoundingClientRect()
        .left,
      wrapW: document.querySelector('header .wrap').getBoundingClientRect()
        .width,
    }));
    await select('#search-btn').click();
    const afterSearch = await page.evaluate(() => ({
      clientW: document.documentElement.clientWidth,
      wrapLeft: document.querySelector('header .wrap').getBoundingClientRect()
        .left,
      wrapW: document.querySelector('header .wrap').getBoundingClientRect()
        .width,
    }));
    assert.deepEqual(afterSearch, beforeSearch);
    for (const [q, name] of [
      ['水泵', '水泵系列'],
      ['空气能', '空气能集成系统一体机'],
      ['增压泵', '变频不锈钢增压泵'],
      ['酒店热水', '酒店热水'],
      ['售后', '售后服务'],
    ]) {
      await select('#search input').fill(q);
      assert.equal(
        await select('.results a[data-name]:visible')
          .first()
          .getAttribute('data-name'),
        name,
      );
    }
    await select('#search input').fill('水泵');
    assert.deepEqual(
      await select('.results a[data-name]:visible').evaluateAll((els) =>
        els.slice(0, 4).map((el) => el.dataset.name),
      ),
      ['水泵系列', '不锈钢循环泵', '变频不锈钢增压泵', '热水循环泵'],
    );
    await select('#search input').fill('不锈钢水箱');
    assert.equal(await select('.results a[data-name]:visible').count(), 5);
    await select('#search input').fill('xyz123');
    await select('.results p').waitFor();
    await select('#search button').click();
    const beforeContactModal = await page.evaluate(() => ({
      clientW: document.documentElement.clientWidth,
      wrapLeft: document.querySelector('header .wrap').getBoundingClientRect()
        .left,
    }));
    await select('header [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(page.url().includes('/contact/'), false);
    assert.deepEqual(
      await page.evaluate(() => ({
        clientW: document.documentElement.clientWidth,
        wrapLeft: document.querySelector('header .wrap').getBoundingClientRect()
          .left,
      })),
      beforeContactModal,
    );
    inquiryMockMode = 'ok';
    await select('#modal-request input[name=person]').fill('测试客户');
    await select('#modal-request input[name=method]').fill('13800000000');
    await select('#modal-request textarea[name=message]').fill(
      '想了解常温商用热水系列',
    );
    await select('#modal-request button[type=submit]').click();
    await select('#modal-result').waitFor();
    await select('#modal-result .submit-banner.is-success').waitFor();
    assert.match(
      (await select('#modal-result .submit-banner.is-success').textContent()) || '',
      /已提交成功/,
    );
    assert.equal(await select('#modal-result .fallback-box').isVisible(), false);
    assert.equal(
      await select('#modal-request textarea[name=message]').inputValue(),
      '',
    );
    inquiryMockMode = 'fail';
    await select('#modal-request textarea[name=message]').fill(
      '想了解常温商用热水系列',
    );
    await select('#modal-request button[type=submit]').click();
    await select('#modal-result .submit-banner.is-fallback').waitFor();
    assert.equal(await select('#modal-result .fallback-box').isVisible(), true);
    assert.match(
      await select('#modal-result textarea').inputValue(),
      /常温商用热水系列/,
    );
    await select('#modal-result .fallback-box button').click();
    inquiryMockMode = 'ok';
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    if (width < 500) {
      await select('#toggle').click();
      await select('[aria-controls=sub-products]').click();
    } else await select('nav .nav-link[href="/products/"]').hover();
    await select('#sub-products a[href$="/tank/"]').waitFor();
    assert.equal(await select('#sub-products a').count(), 6);
    await page.keyboard.press('Escape');
    if (width < 500) await page.keyboard.press('Escape');
    await select('.category').nth(1).click();
    await page.waitForURL('**/products/series/pump/');
    assert.equal(await select('.item:visible').count(), 4);
    await select('.series-switch a[href$="/tank/"]').click();
    await page.waitForURL('**/products/series/tank/');
    assert.equal(await select('#p3').isVisible(), true);
    assert.match(
      (await select('.result-count').textContent()) || '',
      /共 6 款/,
    );
    await page.goBack();
    await page.waitForURL('**/products/series/pump/');
    await select('#p2').waitFor();
    assert.equal(
      await select('.series-switch a[aria-current="page"]').getAttribute('href'),
      '/products/series/pump/',
    );
    assert.equal(await select('#cat-search').isVisible(), true);
    assert.equal(await select('#inquiry .consultation').count(), 2);
    await page.goto('/products/');
    assert.equal(await select('.banner').count(), 1);
    assert.equal(await select('[data-series-filter]').count(), 7);
    assert.equal(await select('[data-index-series]').count(), 6);
    assert.equal(await select('[data-series-section]:visible').count(), 6);
    assert.equal(await select('.item:visible').count(), 22);
    assert.equal(await select('.item .variant-tag').count(), 0);
    assert.equal(await select('.item p').count(), 0);
    if (width <= 640) {
      assert.equal(await select('.item:visible dl').first().isVisible(), false);
      const b0 = await select('.item:visible').nth(0).boundingBox();
      const b1 = await select('.item:visible').nth(1).boundingBox();
      assert.ok(b0 && b1, '/products/ first two visible cards bounding boxes');
      assert.ok(
        Math.abs(b0.y - b1.y) <= 2 && b1.x >= b0.x + b0.width - 1,
        `/products/ mobile 2-col expected same row: b0=${JSON.stringify(b0)} b1=${JSON.stringify(b1)}`,
      );
    }
    await select('[data-series-filter="heat"]').click();
    assert.equal(
      await select('[data-series-filter="heat"]').getAttribute('aria-pressed'),
      'true',
    );
    assert.equal(await select('[data-series-section]:visible').count(), 1);
    assert.equal(await select('#sec-heat').isVisible(), true);
    assert.equal(await select('#sec-heat .item:visible').count(), 18);
    assert.equal(
      await select('[data-series-bottom-cta="heat"]').getAttribute('href'),
      '/products/series/heat/',
    );
    await select('[data-series-filter=""]').click();
    assert.equal(await select('[data-series-section]:visible').count(), 6);
    assert.equal(await select('#sec-heat .item:visible').count(), 6);
    assert.equal(await select('.item:visible').count(), 22);
    assert.equal(
      (await select('[data-series-cta="heat"]').textContent())?.trim(),
      '查看全部系列产品',
    );
    await select('[data-scene-tab="home"]').focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await select('[data-scene-panel="hotel"]').isVisible(), true);
    await select('[data-scene-panel="hotel"] [data-open-contact]').click();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /酒店热水.*常温商用热水系列.*不锈钢循环泵.*保温水箱/,
    );
    await page.keyboard.press('Escape');
    await select('#search-btn').click();
    await select('#search input').fill('不锈钢保温');
    await select('#search input').press('Enter');
    await page.waitForURL('**/products/insulated-water-tank/');
    await select('#specs').waitFor();
    await select('.overview .btn[data-open-contact]').click();
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /保温水箱/,
    );
    await page.keyboard.press('Escape');
    await page.goto(
      await select('.overview .btn[data-open-contact]').getAttribute('href'),
    );
    await select('#request textarea[name=message]').waitFor();
    assert.match(
      await select('#request textarea[name=message]').inputValue(),
      /保温水箱/,
    );
    inquiryMockMode = 'fail';
    await select('#request button[type=submit]').click();
    await select('#result .fallback-box').waitFor();
    await select('#result .fallback-box button').click();
    assert.match(
      await page.evaluate(() => navigator.clipboard.readText()),
      /保温水箱/,
    );
    inquiryMockMode = 'ok';
    await select('#request button[type=submit]').click();
    await select('#result .submit-banner.is-success').waitFor();
    assert.match(
      (await select('#result .submit-banner.is-success').textContent()) || '',
      /已提交成功/,
    );
    assert.equal(await select('#result .fallback-box').isVisible(), false);
    await select('[data-topic-pill="项目配套"]').click();
    assert.equal(
      await select('#request select[name=topic]').inputValue(),
      '项目配套',
    );
    assert.equal(
      await select('[data-guide-list="项目配套"]').isVisible(),
      true,
    );
    assert.equal(
      await select('[data-guide-list="产品选型"]').isVisible(),
      false,
    );
    await select('header [data-open-contact]').click();
    assert.equal(await select('#contact-modal[open]').count(), 0);
    assert.equal(await select('#contact-guide .company-ref').count(), 6);
    if (width < 500) await select('#toggle').click();
    await select('nav .nav-link[href="/solutions/"]').click();
    await page.waitForURL('**/solutions/');
    assert.equal(await select('.scene-nav-bar').count(), 0);
    assert.equal(await select('#scene-matrix').count(), 0);
    assert.equal(await select('#solution-overview table').count(), 0);
    assert.equal(await select('#solution-overview [data-overview-stat]').count(), 4);
    assert.equal(await select('#solution-overview [data-overview-pillar]').count(), 3);
    assert.equal(await select('#solution-overview [data-overview-scene]').count(), 0);
    assert.equal(await select('#solution-overview [data-sol-slide]').count(), 4);
    await select('#solution-overview [data-sol-dot="1"]').click();
    assert.equal(
      await select('#solution-overview [data-sol-slide="1"]').evaluate((el) =>
        el.classList.contains('is-active'),
      ),
      true,
    );
    await select('#solution-overview [data-sol-dot="0"]').click();
    if (width <= 640) {
      const solBtns = select('.sol-slide.is-active .sol-slide-actions .btn');
      assert.equal(await solBtns.count(), 2);
      const b0 = await solBtns.nth(0).boundingBox();
      const b1 = await solBtns.nth(1).boundingBox();
      assert.ok(b0 && b1, 'expected bounding boxes for .sol-slide-actions .btn');
      assert.ok(
        Math.abs(b0.y - b1.y) <= 2,
        `expected solutions hero buttons on same row, got y=${b0.y}, ${b1.y}`,
      );
      assert.ok(
        b1.x >= b0.x + b0.width - 1,
        `expected second solutions hero button to the right of first`,
      );
      assert.ok(
        b1.x + b1.width <= width,
        `expected solutions hero buttons not to overflow viewport width ${width}`,
      );
    }
    if (width >= 961) {
      const solHeroBox = await select('.solutions-hero').boundingBox();
      const headerHeight = await select('header').evaluate(
        (el) => el.getBoundingClientRect().height,
      );
      const viewportHeight = page.viewportSize()?.height ?? 0;
      assert.ok(
        solHeroBox && Math.abs(solHeroBox.height - (viewportHeight - headerHeight)) <= 2,
        `expected .solutions-hero height ~${viewportHeight - headerHeight}, got ${solHeroBox?.height}`,
      );
    }
    assert.equal(await select('[data-scene-card]').count(), 4);
    assert.equal(await select('#scene-directory .case-count-link').count(), 0);
    assert.equal(await select('#scene-directory .role-pills').count(), 0);
    assert.equal(await select('.scene-rail .rail-idx').count(), 0);
    assert.equal(await select('.scene-rail small').count(), 0);
    await select('#solution-overview .sol-slide.is-active [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /多能互补整体解决方案/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    if (width >= 961) {
      assert.equal(await select('.scene-rail').isVisible(), true);
      assert.equal(await select('.scene-rail a').count(), 4);
      const railBox = await select('.scene-rail').boundingBox();
      assert.ok(railBox && railBox.width <= 130);
      assert.equal(await select('.mobile-scene-rail').isVisible(), false);
      await select('.scene-rail a[href="#rooftop"]').click();
    } else {
      assert.equal(await select('.scene-rail').isVisible(), false);
      assert.equal(await select('.mobile-scene-rail a').count(), 4);
      assert.deepEqual(
        await select('.mobile-scene-rail a').evaluateAll((els) =>
          els.map((el) => el.textContent?.trim()),
        ),
        ['住宅', '酒店', '园区', '屋顶'],
      );
      assert.equal(
        await select('.mobile-scene-rail').evaluate((el) =>
          el.classList.contains('is-visible'),
        ),
        false,
      );
      await select('#rooftop').scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(150);
    const rooftopScrollY = await page.evaluate(() => window.scrollY);
    assert.ok(
      rooftopScrollY > 300,
      'solutions #rooftop anchor should scroll down, got ' + rooftopScrollY,
    );
    if (width < 961) {
      assert.equal(
        await select('.mobile-scene-rail').evaluate((el) =>
          el.classList.contains('is-visible'),
        ),
        true,
      );
      await select('.mobile-scene-rail a[href="#hotel"]').click();
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(120);
    const totalScrollable = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight,
    );
    const stepDelta = Math.max(300, Math.floor(totalScrollable / 6));
    let prevY = await page.evaluate(() => window.scrollY);
    for (let step = 0; step < 5; step++) {
      await page.mouse.wheel(0, stepDelta);
      await page.waitForTimeout(120);
      const currY = await page.evaluate(() => window.scrollY);
      assert.ok(
        currY > prevY,
        `solutions scroll stuck/pulled back at step ${step}: prev=${prevY}, curr=${currY}`,
      );
      prevY = currY;
    }
    if (width >= 961) {
      await select('.scene-rail a[href="#hotel"]').click();
    } else {
      await select('#hotel').scrollIntoViewIfNeeded();
    }
    await select('#hotel [data-open-contact]').first().click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /酒店热水/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await select('#hotel .scene-card-actions a[href="/solutions/hotel/"]').click();
    await page.waitForURL('**/solutions/hotel/');
    assert.equal(await select('#approach .white-card').count(), 2);
    assert.ok((await select('#equipment .item').count()) >= 3);
    await select('.overview-actions [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /酒店热水/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await select('#equipment .item .view').first().click();
    await page.waitForURL('**/products/commercial-hot-water/');
    await select('#specs').waitFor();
    await select('#search-btn').click();
    await select('#search input').fill('故障');
    await select('#search input').press('Enter');
    await page.waitForURL('**/service/#q5');
    await select('#q5[open]').waitFor();
    assert.equal(await select('#channels .channel-media img').count(), 3);
    await select('#channels').scrollIntoViewIfNeeded();
    await select('#channels .channel-media img').evaluateAll((imgs) =>
      Promise.all(
        imgs.map(
          (img) =>
            img.complete ||
            new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            }),
        ),
      ),
    );
    const serviceImgsLoaded = await select('#channels .channel-media img').evaluateAll(
      (imgs) => imgs.every((img) => img.complete && img.naturalWidth > 0),
    );
    assert.equal(serviceImgsLoaded, true);
    await select('#channels [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '售后服务',
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await select('[data-faq-filter="售后服务"]').click();
    assert.equal(await select('.faq-item:visible').count(), 2);
    await select('#faq-search').fill('ZZZ-NONE');
    assert.equal(await select('#faq-empty').isVisible(), true);
    await select('#faq-reset').click();
    assert.equal(await select('.faq-item:visible').count(), 10);
    await page.goto('/');
    assert.equal(await select('[data-hero-slide]').count(), 3);
    await select('[data-hero-dot="1"]').click();
    assert.equal(
      await select('[data-hero-slide="1"]').evaluate((el) =>
        el.classList.contains('is-active'),
      ),
      true,
    );
    assert.equal(
      await select('[data-hero-slide="1"] .hero-actions a').first().getAttribute('href'),
      '/platform/',
    );
    await select('[data-hero-dot="2"]').click();
    assert.equal(
      await select('[data-hero-slide="2"]').evaluate((el) =>
        el.classList.contains('is-active'),
      ),
      true,
    );
    await select('[data-hero-dot="0"]').click();
    assert.equal(await select('#products .category').count(), 6);
    assert.equal(await select('#group .company').count(), 6);
    assert.equal(await select('#group .company.is-platform').count(), 1);
    assert.deepEqual(
      await select('#group .company').evaluateAll((els) =>
        els.map((el) => el.getAttribute('href')),
      ),
      [
        '/platform/',
        '/about/zhidian/',
        '/about/yitong/',
        '/about/yibeng/',
        '/about/zhishui/',
        '/about/meisennier/',
      ],
    );
    await select('#group .company').first().click();
    await page.waitForURL('**/platform/');
    assert.deepEqual(
      await select('#supply .firm-row').evaluateAll((els) =>
        els.map((el) => el.getAttribute('href')),
      ),
      [
        '/about/zhidian/',
        '/about/yitong/',
        '/about/yibeng/',
        '/about/zhishui/',
        '/about/meisennier/',
      ],
    );
    const trustTop = await select('#trust').evaluate(
      (el) => el.getBoundingClientRect().top,
    );
    const warrantyTop = await select('#warranty').evaluate(
      (el) => el.getBoundingClientRect().top,
    );
    assert.ok(trustTop < warrantyTop, '#trust should appear above #warranty');
    const tradeinImg = select('img[src="/platform/tradein-visual.webp"]');
    await tradeinImg.scrollIntoViewIfNeeded();
    await tradeinImg.evaluate(
      (img) =>
        img.complete ||
        new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        }),
    );
    assert.equal(
      await tradeinImg.evaluate((img) => img.complete && img.naturalWidth > 0),
      true,
    );
    const warrantyImg = select('img[src="/platform/warranty-visual.webp"]');
    await warrantyImg.scrollIntoViewIfNeeded();
    await warrantyImg.evaluate(
      (img) =>
        img.complete ||
        new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        }),
    );
    assert.equal(
      await warrantyImg.evaluate((img) => img.complete && img.naturalWidth > 0),
      true,
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    assert.equal(await select('#dispatch .feat-num').count(), 0);
    assert.equal(await select('.hero-main .hero-pillars .hero-pillar').count(), 4);
    assert.equal(await select('.hero-bottom-cta').count(), 1);
    assert.equal(await select('#dispatch .order-card').count(), 3);
    assert.equal(await select('[data-winwin-section]').count(), 3);
    assert.deepEqual(
      await select('[data-winwin-section]').evaluateAll((els) =>
        els.map((el) => el.id),
      ),
      ['role-partner', 'role-sales', 'dispatch'],
    );
    const winwinTops = await select('[data-winwin-section]').evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().top),
    );
    assert.ok(
      winwinTops.length === 3 &&
        winwinTops[0] < winwinTops[1] &&
        winwinTops[1] < winwinTops[2],
    );
    assert.equal(await select('#channels .channel-card').count(), 4);
    const vp = page.viewportSize();
    const panelClasses = await select('#supply .supply-grid .supply-panel').evaluateAll(
      (els) => els.map((el) => el.className),
    );
    assert.equal(panelClasses.length, 2);
    assert.match(panelClasses[0], /\bpeer-panel\b/);
    assert.match(panelClasses[1], /\bown-panel\b/);
    if (vp && vp.width > 960) {
      await select('#supply').scrollIntoViewIfNeeded();
      assert.equal(await select('.platform-rail').isVisible(), true);
      const railBox = await select('.platform-rail').boundingBox();
      const mainBox = await select('.platform-main').boundingBox();
      assert.ok(railBox && Math.abs(railBox.width - 118) <= 6, `rail width: ${railBox?.width}`);
      assert.ok(
        railBox && mainBox && mainBox.x - (railBox.x + railBox.width) >= 18,
        'platform-rail should sit left of platform-main with >=18px gap',
      );
      assert.equal(await select('.hero-main .hero-qr-card').count(), 1);
      const bezelBox = await select('.phone-bezel').boundingBox();
      assert.ok(bezelBox && bezelBox.width >= 260);
    } else {
      await select('#supply').scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      assert.equal(await select('.mobile-platform-rail').isVisible(), true);
    }
    await select('.hero-qr-card').click();
    await select('#qr-modal[open]').waitFor();
    const modalQrLoaded = await select('#qr-modal img').evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(modalQrLoaded, true);
    const modalFrameBox = await select('#qr-modal .qr-modal-frame').boundingBox();
    assert.ok(
      modalFrameBox &&
        modalFrameBox.width >= (vp && vp.width >= 1280 ? 280 : 240),
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#qr-modal[open]').count(), 0);
    await select('#supply [data-qr-open]').click();
    await select('#qr-modal[open]').waitFor();
    assert.match(
      (await select('#qr-modal-title').textContent()) || '',
      /商城/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#qr-modal[open]').count(), 0);
    const supplyImgLoaded = await select(
      'img[src="/platform/supply-warehouse.webp"]',
    ).evaluate((img) => img.complete && img.naturalWidth > 0);
    assert.equal(supplyImgLoaded, true);
    const salesVisualLoaded = await select(
      'img[src="/platform/sales-center-visual.webp"]',
    ).evaluate((img) => img.complete && img.naturalWidth > 0);
    assert.equal(salesVisualLoaded, true);
    const dispatchImgLoaded = await select(
      'img[src="/platform/dispatch-network.webp"]',
    ).evaluate((img) => img.complete && img.naturalWidth > 0);
    assert.equal(dispatchImgLoaded, true);
    if (vp && vp.width >= 1280) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const pillarTopBaseline = await select('.hero-pillars').evaluate(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      );
      for (const tabId of ['home', 'mall', 'partner', 'center']) {
        await select(`[data-screen-tab="${tabId}"]`).click();
        const pillarTopNow = await select('.hero-pillars').evaluate(
          (el) => el.getBoundingClientRect().top + window.scrollY,
        );
        assert.ok(
          Math.abs(pillarTopNow - pillarTopBaseline) <= 1,
          `hero-pillars shifted on tab ${tabId}: ${pillarTopNow - pillarTopBaseline}px`,
        );
      }
      await select('[data-screen-tab="home"]').click();
    }
    await select('[data-screen-tab="mall"]').click();
    assert.equal(
      await select('[data-screen-panel="mall"]').isVisible(),
      true,
    );
    assert.match(
      (await select('.hero-main [data-screen-title]').textContent()) || '',
      /自有 5 企/,
    );
    const qrLoaded = await select('#miniprogram .qr-pedestal-inner img').evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(qrLoaded, true);
    for (const winwinId of ['role-partner', 'role-sales', 'dispatch']) {
      await select(`#${winwinId} [data-open-contact]`).click();
      await select('#contact-modal[open]').waitFor();
      assert.equal(
        await select('#modal-request select').inputValue(),
        '渠道合作',
      );
      await page.keyboard.press('Escape');
      assert.equal(await select('#contact-modal[open]').count(), 0);
    }
    await page.goto('/');
    await select('[aria-controls="scene-rooftop"]').click();
    assert.equal(await select('#scene-rooftop .equipment a').count(), 3);
    await select('#group .company[href="/about/zhidian/"]').click();
    await page.waitForURL('**/about/zhidian/');
    assert.equal(await select('#products .cat-group').count(), 3);
    assert.deepEqual(
      await select('#products .cat-group').evaluateAll((els) =>
        els.map((el) => el.id),
      ),
      ['cat-control', 'cat-solar', 'cat-pv'],
    );
    await page.goto('/products/#company-zhidian');
    await select('[data-firm-notice]:not([hidden])').waitFor();
    assert.equal(await select('[data-series-section]:visible').count(), 3);
    assert.equal(await select('.item:visible').count(), 6);
    await select('[data-firm-reset]').click();
    assert.equal(await select('[data-series-section]:visible').count(), 6);
    await select('[data-series-cta="pv"]').click();
    await page.waitForURL('**/products/series/pv/');
    assert.equal(await select('.item:visible').count(), 2);
    await select('#search-btn').click();
    await select('#search input').fill('众联智水');
    await select('#search input').press('Enter');
    await page.waitForURL('**/about/zhishui/');
    assert.equal(await select('.parity-notice').count(), 1);
    assert.match(
      await select('.parity-notice').innerText(),
      /众联智水.*壹筒江湖.*梅森尼尔/,
    );
    assert.equal(
      await select('.parity-notice a.parity-link').first().getAttribute('href'),
      '/about/yitong/',
    );
    await select('.company-head [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await page.goto('/about/yibeng/');
    assert.equal(await select('.parity-notice').count(), 0);
    await select('.company-head [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await page.goto('/products/series/heat/?company=zhishui');
    await select('#p4').waitFor();
    await select('[data-company=zhishui][aria-pressed="true"]').waitFor();
    assert.equal(await select('.item:visible').count(), 5);
    assert.equal(await select('.item .variant-tag').count(), 0);
    assert.equal(await select('.item p').count(), 0);
    if (width <= 640) {
      assert.equal(await select('.item:visible dl').first().isVisible(), false);
      const b0 = await select('.item:visible').nth(0).boundingBox();
      const b1 = await select('.item:visible').nth(1).boundingBox();
      assert.ok(b0 && b1, '/products/series/heat/ first two visible cards bounding boxes');
      assert.ok(
        Math.abs(b0.y - b1.y) <= 2 && b1.x >= b0.x + b0.width - 1,
        `/products/series/heat/ mobile 2-col expected same row: b0=${JSON.stringify(b0)} b1=${JSON.stringify(b1)}`,
      );
    }
    await select('[data-subtype=heating]').click();
    assert.equal(await select('.item:visible').count(), 1);
    await select('#p4 .ask').click();
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /空气源采暖变频机组.*众联智水/,
    );
    await page.keyboard.press('Escape');
    await select('#p4 .view').click();
    await page.waitForLoadState('networkidle');
    await select('.overview .btn[data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /空气源采暖变频机组.*众联智水/,
    );
    await page.keyboard.press('Escape');
    await select('.back').click();
    await page.waitForURL('**/products/series/heat/?company=zhishui&sub=heating#return-p4');
    await select('#p4').waitFor();
    await select('[data-company=zhishui][aria-pressed="true"]').waitFor();
    assert.equal(await select('.item:visible').count(), 1);
    await select('.reset').click();
    assert.equal(await select('.item:visible').count(), 12);
    await select('#cat-search input').fill('xhdl420');
    await select('#cat-search button').click();
    assert.equal(await select('.item:visible').count(), 1);
    assert.equal(await select('#p4').isVisible(), true);
    await select('#cat-search input').fill('XX-000-none');
    await select('#cat-search button').click();
    assert.equal(await select('.empty').isVisible(), true);
    await select('.empty button').click();
    assert.equal(await select('.item:visible').count(), 12);
    await page.goto('/products/#p7');
    await page.waitForURL('**/products/commercial-hot-water/');
    await page.goto('/products/?scene=hotel#scene-picker');
    assert.equal(await select('[data-scene-panel="hotel"]').isVisible(), true);
    await page.goto('/about/');
    assert.equal(await select('#brand.about-hero .stats div').count(), 4);
    const aboutStatsText = (await select('#brand.about-hero .stats').innerText()) || '';
    assert.match(aboutStatsText, /30,000\+/);
    assert.match(aboutStatsText, /10\+/);
    assert.equal(await select('#companies .company-card').count(), 5);
    assert.deepEqual(
      await select('#companies .company-card .company-foot a').evaluateAll(
        (els) => els.map((el) => el.getAttribute('href')),
      ),
      [
        '/about/zhidian/',
        '/about/yitong/',
        '/about/yibeng/',
        '/about/zhishui/',
        '/about/meisennier/',
      ],
    );
    assert.deepEqual(
      await select('#companies .company-card .company-foot a').evaluateAll(
        (els) => els.map((el) => el.textContent?.trim()),
      ),
      [
        '查看详细信息',
        '查看详细信息',
        '查看详细信息',
        '查看详细信息',
        '查看详细信息',
      ],
    );
    assert.equal(await select('#company-repengxia').count(), 1);
    assert.equal(
      await select('#company-repengxia .platform-foot a').getAttribute('href'),
      '/platform/',
    );
    const isPlatformBeforeFirstFirmInDom = await page.evaluate(() => {
      const platform = document.querySelector('#company-repengxia');
      const firstFirm = document.querySelector('#companies .company-card');
      return Boolean(
        platform &&
          firstFirm &&
          platform.compareDocumentPosition(firstFirm) &
            Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
    assert.equal(isPlatformBeforeFirstFirmInDom, true);
    const platformBox = await select('#company-repengxia').boundingBox();
    const firstFirmBox = await select('#companies .company-card')
      .first()
      .boundingBox();
    assert.ok(platformBox && firstFirmBox && platformBox.y < firstFirmBox.y);
    assert.equal(await select('#companies .company-idx').count(), 0);
    assert.equal(await select('#companies .company-count').count(), 0);
    const firstDetailBtn = select(
      '#companies .company-card .company-detail-btn',
    ).first();
    await firstDetailBtn.hover();
    await page.waitForFunction(() => {
      const btn = document.querySelector(
        '#companies .company-card .company-detail-btn',
      );
      if (!btn) return false;
      const style = getComputedStyle(btn);
      return (
        style.backgroundColor === 'rgb(4, 113, 188)' &&
        style.color === 'rgb(255, 255, 255)'
      );
    });
    const detailBtnHoverStyle = await firstDetailBtn.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        backgroundColor: style.backgroundColor,
        color: style.color,
      };
    });
    assert.equal(detailBtnHoverStyle.backgroundColor, 'rgb(4, 113, 188)');
    assert.equal(detailBtnHoverStyle.color, 'rgb(255, 255, 255)');
    assert.equal(await select('#cooperation .coop-card').count(), 4);
    assert.deepEqual(
      await select('#cooperation .coop-card h3').evaluateAll((els) =>
        els.map((el) => el.textContent?.trim()),
      ),
      ['设备采购', '渠道合作', '兼职销售', '师傅入驻'],
    );
    await select('#cooperation [data-open-contact]').first().click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '产品选型',
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await select('#cooperation [data-open-contact]').nth(3).click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '渠道合作',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /师傅入驻/,
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await page.goto('/cases/');
    assert.equal(await select('.cases-hero').isVisible(), true);
    const casesBgLoaded = await select('.cases-hero img.cases-hero-bg').evaluate(
      (img) =>
        img instanceof HTMLImageElement &&
        img.getAttribute('src') === '/hero-campus.webp' &&
        img.complete &&
        img.naturalWidth > 0,
    );
    assert.equal(casesBgLoaded, true);
    if (width <= 640) {
      const casesBtns = select('.cases-hero-actions .btn');
      assert.equal(await casesBtns.count(), 2);
      const b0 = await casesBtns.nth(0).boundingBox();
      const b1 = await casesBtns.nth(1).boundingBox();
      assert.ok(b0 && b1, 'expected bounding boxes for .cases-hero-actions .btn');
      assert.ok(
        Math.abs(b0.y - b1.y) <= 2,
        `expected cases hero buttons on same row, got y=${b0.y}, ${b1.y}`,
      );
      assert.ok(
        b1.x >= b0.x + b0.width - 1,
        `expected second cases hero button to the right of first`,
      );
      assert.ok(
        b1.x + b1.width <= width,
        `expected cases hero buttons not to overflow viewport width ${width}`,
      );
    }
    if (width >= 961) {
      const casesHeroBox = await select('.cases-hero').boundingBox();
      const headerHeight = await select('header').evaluate(
        (el) => el.getBoundingClientRect().height,
      );
      const viewportHeight = page.viewportSize()?.height ?? 0;
      assert.ok(
        casesHeroBox &&
          Math.abs(casesHeroBox.height - (viewportHeight - headerHeight)) <= 2,
        `expected .cases-hero height ~${viewportHeight - headerHeight}, got ${casesHeroBox?.height}`,
      );
    }
    assert.equal(await select('#featured-cases').isVisible(), true);
    assert.equal(
      await select('#featured-cases .hero-case, #featured-cases .featured-card')
        .count(),
      3,
    );
    assert.equal(await select('#case-directory .case-card:visible').count(), 7);
    await select('button[data-industry="hotel"]').click();
    assert.equal(await select('#featured-cases').isVisible(), false);
    assert.equal(await select('#case-directory .case-card:visible').count(), 2);
    assert.match(
      (await select('#case-directory .case-card:visible').first().innerText()) ||
        '',
      /云栖湖畔度假酒店/,
    );
    await select('#case-directory .reset').click();
    assert.equal(await select('#featured-cases').isVisible(), true);
    assert.equal(await select('#case-directory .case-card:visible').count(), 7);
    await select('#case-search input').fill('光伏');
    await select('#case-search button[type=submit]').click();
    assert.equal(await select('#featured-cases').isVisible(), false);
    assert.equal(await select('#case-directory .case-card:visible').count(), 1);
    await select('#case-directory .reset').click();
    assert.equal(await select('#featured-cases').isVisible(), true);
    assert.equal(await select('#case-directory .case-card:visible').count(), 7);
    await select('#case-directory .case-card:visible .case-card-link')
      .first()
      .click();
    await page.waitForURL('**/cases/detail/**');
    const beforeThumbSrc = await select('#gallery-main').getAttribute('src');
    await select('.gallery-thumbs button').nth(1).click();
    const afterThumbSrc = await select('#gallery-main').getAttribute('src');
    assert.notEqual(afterThumbSrc, beforeThumbSrc);
    assert.ok((await select('#equipment-list .item').count()) >= 3);
    await select('.overview-actions [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await page.goto('/about/yitong/');
    assert.equal(await select('#workshop img').count(), 3);
    assert.equal(await select('#delivered-cases img').count(), 5);
    assert.equal(await select('#articles a').count(), 3);
    assert.doesNotMatch(await select('main').innerText(), /示例资料/);
    await select('#articles a').first().click();
    await page.waitForURL('**/about/yitong/stainless-tank-advantages-types/');
    assert.equal(await select('h1').count(), 1);
    const articleCoverLoaded = await select('article img, main img').first().evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(articleCoverLoaded, true);
    await page.goto('/products/modular-water-tank/');
    assert.equal(await select('.enterprise').count(), 0);
    const productThumbCount = await select('[data-product-thumb]').count();
    assert.ok(productThumbCount >= 4, `expected >= 4 product thumbs, got ${productThumbCount}`);
    const beforeProdSrc = await select('#product-gallery-main').getAttribute('src');
    await select('[data-product-thumb]').nth(1).click();
    const afterProdSrc = await select('#product-gallery-main').getAttribute('src');
    assert.notEqual(afterProdSrc, beforeProdSrc);
    assert.equal(await select('#variants').count(), 1);
    assert.equal(await select('[data-sku-tab]').count(), 3);
    await select('[data-sku-tab="1"]').click();
    assert.equal(await select('[data-sku-panel="1"]').isVisible(), true);
    const skuPanelImgLoaded = await select('[data-sku-panel="1"] img').evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(skuPanelImgLoaded, true);
    const skuInquiry = select('[data-sku-panel="1"] [data-open-contact]').first();
    const skuDataItem = (await skuInquiry.getAttribute('data-item')) || '';
    const skuHref = decodeURIComponent(
      (await skuInquiry.getAttribute('href')) || '',
    );
    assert.match(skuDataItem, /WT-20000B/);
    assert.match(skuHref, /WT-20000B/);
    assert.equal(await select('[data-related-next]').count(), 1);
    await page.goto('/products/commercial-hot-water/');
    assert.equal(await select('.enterprise').count(), 0);
    assert.equal(await select('[data-sku-matrix]').count(), 1);
    assert.equal(await select('.matrix-count').count(), 0);
    assert.equal(await select('[data-view-panel="detail"]').isVisible(), true);
    assert.equal(await select('[data-view-panel="table"]').isVisible(), false);
    const detailBtnBox = await select('[data-view-switch="detail"]').boundingBox();
    const tableBtnBox = await select('[data-view-switch="table"]').boundingBox();
    assert.ok(detailBtnBox && tableBtnBox && detailBtnBox.x < tableBtnBox.x);
    const hwColsToggle = select('[data-cols-toggle]');
    if ((await hwColsToggle.count()) > 0) {
      assert.equal(await hwColsToggle.isVisible(), false);
    }
    await select('[data-view-switch="table"]').click();
    assert.equal(await select('[data-matrix-row]').count(), 8);
    if ((await hwColsToggle.count()) > 0) {
      assert.equal(await hwColsToggle.isVisible(), true);
      await hwColsToggle.click();
      assert.equal(
        await select('.matrix-table').getAttribute('data-cols-mode'),
        'all',
      );
      await hwColsToggle.click();
    }
    const hwInquiry = select('[data-matrix-row] [data-open-contact]').first();
    assert.match((await hwInquiry.getAttribute('data-item')) || '', /MS-SRD/);
    assert.match(
      decodeURIComponent((await hwInquiry.getAttribute('href')) || ''),
      /MS-SRD/,
    );
    const relatedHeights = await select('.related-slide .item').evaluateAll((els) =>
      els.map((el) => el.getBoundingClientRect().height),
    );
    if (relatedHeights.length > 1) {
      const minH = Math.min(...relatedHeights);
      const maxH = Math.max(...relatedHeights);
      assert.ok(maxH - minH <= 2, `related card height diff: ${maxH - minH}px`);
    }
    await page.goto('/products/circulation-pump/');
    assert.equal(await select('.enterprise').count(), 0);
    assert.equal(await select('[data-sku-matrix]').count(), 1);
    assert.equal(await select('.matrix-count').count(), 0);
    await select('[data-view-switch="table"]').click();
    assert.equal(await select('[data-matrix-row]').count(), 19);
    const pumpFilterBtns = select('[data-matrix-filter="0"]');
    if ((await pumpFilterBtns.count()) > 1) {
      await pumpFilterBtns.nth(1).click();
      const filteredPumpCount = await select('[data-matrix-row]:visible').count();
      assert.ok(filteredPumpCount > 0 && filteredPumpCount < 19);
      await pumpFilterBtns.first().click();
      assert.equal(await select('[data-matrix-row]:visible').count(), 19);
    }
    assert.doesNotMatch((await select('main').innerText()) || '', /DPHm750/);
    await page.goto('/products/yitong-jiyan-integrated-heater/');
    assert.equal(await select('.enterprise').count(), 0);
    assert.equal(await select('[data-sku-matrix]').count(), 1);
    assert.equal(await select('.matrix-count').count(), 0);
    assert.equal(await select('[data-view-panel="detail"]').isVisible(), true);
    assert.equal(await select('[data-cols-toggle]').isVisible(), false);
    await select('[data-view-switch="table"]').click();
    assert.equal(await select('[data-matrix-row]').count(), 3);
    assert.equal(
      await select('.matrix-table').getAttribute('data-cols-mode'),
      'core',
    );
    await select('[data-cols-toggle]').click();
    assert.equal(
      await select('.matrix-table').getAttribute('data-cols-mode'),
      'all',
    );
    if (width <= 375) {
      const sw = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      assert.ok(sw <= width, `horizontal overflow on jiyan at ${width}px: ${sw}`);
    }
    await select('[data-view-switch="detail"]').click();
    assert.equal(await select('[data-sku-tab]').count(), 3);
    await select('[data-sku-tab="2"]').click();
    assert.equal(await select('[data-sku-panel="2"]').isVisible(), true);
    assert.equal(await select('[data-sku-panel="2"] .sku-media').count(), 0);
    const jiyanInquiry = select('[data-sku-panel="2"] [data-open-contact]').first();
    assert.match((await jiyanInquiry.getAttribute('data-item')) || '', /ZH-G10B/);
    assert.match(
      decodeURIComponent((await jiyanInquiry.getAttribute('href')) || ''),
      /ZH-G10B/,
    );
    const jiyanHeroLoaded = await select('.display img').first().evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(jiyanHeroLoaded, true);
    assert.equal(await select('.related-slide .variant-tag').count(), 0);
    assert.equal(await select('.related-slide .info > p').count(), 0);
    if (width >= 1200) {
      const relatedTrack = select('[data-related-track]');
      assert.equal(await relatedTrack.getAttribute('data-related-index'), '0');
      const cardBounds = await page.evaluate(() => {
        const vp = document.querySelector('[data-related-viewport]').getBoundingClientRect();
        const slides = Array.from(document.querySelectorAll('.related-slide')).map((el) =>
          el.getBoundingClientRect(),
        );
        return { vpRight: vp.right, count: slides.length, s3Right: slides[3]?.right, s4Left: slides[4]?.left };
      });
      assert.ok(cardBounds.count >= 5, `expected >=5 related slides, got ${cardBounds.count}`);
      assert.ok(cardBounds.s3Right <= cardBounds.vpRight + 1, `4th card clipped: ${cardBounds.s3Right} > ${cardBounds.vpRight}`);
      assert.ok(cardBounds.s4Left >= cardBounds.vpRight - 1, `5th card visible: ${cardBounds.s4Left} < ${cardBounds.vpRight}`);
      await select('[data-related-next]').click();
      assert.equal(await relatedTrack.getAttribute('data-related-index'), '3');
      await select('[data-related-prev]').click();
      assert.equal(await relatedTrack.getAttribute('data-related-index'), '0');
    }
    await page.goto('/products/meisennier-floor-heating/');
    assert.doesNotMatch((await select('main').innerText()) || '', /原页数值/);
    await page.goto('/products/horizontal-water-tank/');
    const horizontalImgLoaded = await select('.display img').first().evaluate(
      (img) => img.complete && img.naturalWidth > 0,
    );
    assert.equal(horizontalImgLoaded, true);
    console.log('flows checked', width);
  }
  const fallback = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    baseURL: process.env.BASE_URL || 'http://127.0.0.1:4321',
  });
  await fallback.goto('/');
  assert.equal(await fallback.locator('#main-nav').isVisible(), true);
  assert.equal(
    await fallback.locator('#products .category:visible').count(),
    6,
  );
  assert.equal(await fallback.locator('#cases article:visible').count(), 3);
  assert.equal(await fallback.locator('#cases .gallery:visible').count(), 0);
  assert.equal(await fallback.locator('#inquiry a:visible').count(), 4);
  assert.match(
    (await fallback.locator('#scene-hotel .link').getAttribute('href')) || '',
    /^\/contact\/\?/,
  );
  await fallback.locator('#inquiry [data-topic="渠道合作"]').click();
  await fallback.waitForURL('**/contact/?**');
  await fallback.goto('/products/');
  assert.equal(await fallback.locator('[data-series-section]:visible').count(), 6);
  assert.equal(await fallback.locator('.item:visible').count(), 22);
  await fallback.goto('/products/series/tank/');
  assert.equal(await fallback.locator('.item:visible').count(), 6);
  await fallback.goto('/products/series/pump/');
  assert.equal(await fallback.locator('.item:visible').count(), 4);
  assert.equal(await fallback.locator('.toolbar').isVisible(), false);
  await fallback.locator('#p2 .view').click();
  await fallback.waitForURL('**/products/stainless-circulation-pump/');
  await fallback.locator('.overview .btn[data-open-contact]').click();
  await fallback.waitForURL('**/contact/?**');
  assert.equal(
    await fallback.locator('#request select[name=topic]').isVisible(),
    true,
  );
  assert.equal(await fallback.locator('.topic-pills-wrap').isVisible(), false);
  assert.equal(
    await fallback.locator('[data-guide-list="产品选型"]').isVisible(),
    true,
  );
  await fallback.goto('/service/');
  assert.equal(await fallback.locator('.faq-item:visible').count(), 10);
  assert.equal(await fallback.locator('.faq-controls').isVisible(), false);
  await fallback.goto('/cases/');
  assert.equal(await fallback.locator('#featured-cases').isVisible(), true);
  assert.equal(
    await fallback.locator('#case-directory .toolbar').isVisible(),
    false,
  );
  assert.equal(
    await fallback.locator('#case-directory .case-card:visible').count(),
    10,
  );
  await fallback.goto('/cases/detail/');
  assert.equal(await fallback.locator('#gallery-main').isVisible(), true);
  assert.ok((await fallback.locator('#equipment-list .item').count()) >= 3);
  await fallback.goto('/solutions/');
  assert.equal(await fallback.locator('#scene-matrix').count(), 0);
  assert.equal(await fallback.locator('#solution-overview [data-overview-stat]').count(), 4);
  assert.equal(await fallback.locator('#solution-overview [data-overview-pillar]').count(), 3);
  assert.equal(await fallback.locator('#solution-overview [data-overview-scene]').count(), 0);
  assert.equal(await fallback.locator('[data-scene-card]:visible').count(), 4);
  await fallback.locator('#hotel a[href="/solutions/hotel/"]').click();
  await fallback.waitForURL('**/solutions/hotel/');
  assert.equal(await fallback.locator('#approach .white-card').count(), 2);
  assert.ok((await fallback.locator('#equipment .item').count()) >= 3);
  await fallback.close();
  console.log('no-script fallback checked');
  console.log(errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
