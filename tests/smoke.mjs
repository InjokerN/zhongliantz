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
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  page.setDefaultTimeout(4000);
  for (const route of [
    '/',
    '/about/',
    '/contact/',
    '/products/',
    '/service/',
    '/solutions/',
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
      ['/about/', '/contact/', '/service/', '/solutions/'].includes(route)
        ? 1
        : 0,
      route + ' banner',
    );
    assert.match(await page.title(), /众联投资集团/);
    assert.doesNotMatch(await page.content(), /热泵侠集团|REPENGXIA GROUP/);
    for (const el of ['header', 'footer']) {
      assert.equal(
        (await page.locator(el + ' .brand').textContent()).replace(/\s/g, ''),
        '众联投资集团能源与水系统产业集团',
      );
    }
    for (const width of [320, 375, 430, 640, 768, 960, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      assert.equal(await page.locator('header .brand small').isVisible(), true);
      const sw = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      if (sw > width) errors.push(route + width + ' scroll ' + sw);
    }
    console.log('layout', route);
  }
  await page.goto('/');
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
    const openChat = select('[aria-controls="quick-chat"]');
    await openChat.click();
    await select('#quick-chat input').fill('热泵选型');
    await select('#quick-chat button[type=submit]').click();
    assert.equal(
      await select('#quick-chat .outgoing').textContent(),
      '热泵选型',
    );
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
    await openChat.click();
    assert.equal(
      await select('#quick-chat .outgoing').textContent(),
      '热泵选型',
    );
    await select('#quick-chat .close').click();
    await select('[aria-controls="quick-phone"]').click();
    await select('#quick-phone').waitFor();
    assert.equal(await select('#quick-chat').isVisible(), false);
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
    }
    await select('#scene-hotel .link').click();
    await page.waitForURL('**/contact/?**');
    assert.equal(
      await select('#request select[name=topic]').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#request textarea[name=message]').inputValue(),
      /酒店热水/,
    );
    await page.goto('/');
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
      await select('.category[href$="#pump"]').innerText(),
      /壹泵江湖.*众联智水/,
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
      ['空气能', '家用空气源热泵'],
      ['增压泵', '立式多级泵'],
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
      ['水泵系列', '卧式离心泵', '立式多级泵', '热水循环泵'],
    );
    await select('#search input').fill('不锈钢水箱');
    assert.equal(await select('.results a[data-name]:visible').count(), 2);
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
    await select('#modal-request input[name=person]').fill('测试客户');
    await select('#modal-request input[name=method]').fill('13800000000');
    await select('#modal-request textarea[name=message]').fill(
      '想了解商用热水机组',
    );
    await select('#modal-request button[type=submit]').click();
    await select('#modal-result').waitFor();
    assert.match(
      await select('#modal-result textarea').inputValue(),
      /商用热水机组/,
    );
    await select('#modal-result button').click();
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    if (width < 500) {
      await select('#toggle').click();
      await select('[aria-controls=sub-products]').click();
    } else await select('nav .nav-link[href="/products/"]').hover();
    await select('#sub-products a[href$="tank"]').waitFor();
    await page.keyboard.press('Escape');
    if (width < 500) await page.keyboard.press('Escape');
    await select('.category').nth(1).click();
    await page.waitForURL('**/products/?category=pump#catalog');
    await select('.item[hidden]').first().waitFor({ state: 'attached' });
    assert.equal(await select('.item:visible').count(), 3);
    await select('[data-series=tank]').click();
    assert.equal(await select('#p3').isVisible(), true);
    assert.match(
      (await select('.result-count').textContent()) || '',
      /共 3 款/,
    );
    await page.goBack();
    await select('#p2').waitFor();
    assert.equal(
      await select('[data-series="pump"]').getAttribute('aria-pressed'),
      'true',
    );
    assert.equal(await select('#product-search').isVisible(), true);
    assert.equal(await select('.masthead-media').isVisible(), true);
    assert.equal(await select('#inquiry .consultation').count(), 2);
    await select('[data-scene-tab="home"]').focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await select('[data-scene-panel="hotel"]').isVisible(), true);
    await select('[data-locate-scene="hotel"]').click();
    assert.deepEqual(
      await select('.item:visible').evaluateAll((nodes) =>
        nodes.map((n) => n.id),
      ),
      ['p7', 'p2', 'p3'],
    );
    await page.reload();
    await select('#set-consult').click();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '项目配套',
    );
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /酒店热水.*商用热水机组.*卧式离心泵.*保温水箱/,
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
    await select('#request button[type=submit]').click();
    await select('#result button').click();
    assert.match(
      await page.evaluate(() => navigator.clipboard.readText()),
      /保温水箱/,
    );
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
    await select('.filters a[href="#rooftop"]').click();
    await page.waitForTimeout(150);
    const rooftopScrollY = await page.evaluate(() => window.scrollY);
    assert.ok(
      rooftopScrollY > 300,
      'solutions #rooftop anchor should scroll down, got ' + rooftopScrollY,
    );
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
    await select('.filters a').nth(1).click();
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
    await select('#hotel [data-solution-case]').first().click();
    await select('#hotel dialog[open]').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await select('#hotel dialog[open]').count(), 0);
    await select('#hotel .equipment').first().click();
    await page.waitForURL('**/products/commercial-hot-water/');
    await select('#specs').waitFor();
    await select('#search-btn').click();
    await select('#search input').fill('故障');
    await select('#search input').press('Enter');
    await page.waitForURL('**/service/#q5');
    await select('#q5[open]').waitFor();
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
    assert.equal(await select('#products .category').count(), 6);
    assert.equal(await select('#group .company').count(), 6);
    await select('[aria-controls="scene-rooftop"]').click();
    assert.equal(await select('#scene-rooftop .equipment a').count(), 3);
    await select('#group .company').first().click();
    await page.waitForURL('**/products/?company=zhidian#catalog');
    assert.equal(await select('.item:visible').count(), 6);
    for (const [id, types] of [
      ['zhidian', ['control', 'solar', 'pv']],
      ['yitong', ['tank']],
      ['yibeng', ['pump']],
      ['zhishui', ['pump']],
      ['meisennier', ['heat']],
    ]) {
      await select('[data-company="' + id + '"]').click();
      assert.deepEqual(
        await select('.item:visible').evaluateAll((els) => [
          ...new Set(els.map((e) => e.dataset.type)),
        ]),
        types,
      );
    }
    await select('[data-company=zhidian]').click();
    await select('[data-series=pv]').click();
    assert.equal(
      await select('[data-company=zhidian]').getAttribute('aria-pressed'),
      'true',
    );
    assert.equal(await select('.item:visible').count(), 2);
    await select('#search-btn').click();
    await select('#search input').fill('众联智水');
    await select('#search input').press('Enter');
    await select('#p2').waitFor();
    await select('[data-company=zhishui][aria-pressed="true"]').waitFor();
    await select('[data-series=pump]').click();
    await select('[data-subtype=transfer]').click();
    assert.equal(await select('.item:visible').count(), 1);
    await select('#p2 .ask').click();
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /卧式离心泵.*众联智水/,
    );
    await page.keyboard.press('Escape');
    await select('#p2 .view').click();
    await page.waitForLoadState('networkidle');
    await select('.overview .btn[data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    assert.match(
      await select('#modal-request textarea[name=message]').inputValue(),
      /卧式离心泵.*众联智水/,
    );
    await page.keyboard.press('Escape');
    await select('.back').click();
    await select('#p2').waitFor();
    await select('[data-company=zhishui][aria-pressed="true"]').waitFor();
    assert.equal(await select('.item:visible').count(), 1);
    assert.equal(
      await select('[data-company=zhishui]').getAttribute('aria-pressed'),
      'true',
    );
    await select('[data-scene-tab=hotel]').click();
    await select('[data-locate-scene=hotel]').click();
    assert.equal(await select('.item:visible').count(), 3);
    assert.match(
      decodeURIComponent(await select('#p2 .ask').getAttribute('href')),
      /众联智水/,
    );
    assert.doesNotMatch(
      decodeURIComponent(await select('#p3 .ask').getAttribute('href')),
      /众联智水/,
    );
    await select('.reset').click();
    assert.equal(await select('.item:visible').count(), 12);
    await select('#next').click();
    await page.reload();
    assert.equal(await select('.item:visible').count(), 3);
    await select('#previous').click();
    await select('#product-search input').fill('cp25');
    await select('#product-search button').click();
    assert.equal(await select('.item:visible').count(), 1);
    assert.equal(await select('#p2').isVisible(), true);
    await select('#product-search input').fill('XX-000-none');
    await select('#product-search button').click();
    assert.equal(await select('.empty').isVisible(), true);
    await select('.empty button').click();
    await page.goto('/products/#p7');
    await page.waitForURL('**/products/commercial-hot-water/');
    await page.goto('/about/');
    assert.equal(await select('#companies .company-card').count(), 6);
    assert.equal(await select('#company-repengxia').count(), 1);
    await select('#company-repengxia [data-open-contact]').click();
    await select('#contact-modal[open]').waitFor();
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
    await select('#cooperation [data-open-contact]').first().click();
    await select('#contact-modal[open]').waitFor();
    assert.equal(
      await select('#modal-request select').inputValue(),
      '产品选型',
    );
    await page.keyboard.press('Escape');
    assert.equal(await select('#contact-modal[open]').count(), 0);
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
  await fallback.locator('#inquiry [data-topic="渠道合作"]').click();
  await fallback.waitForURL('**/contact/?**');
  await fallback.goto('/products/');
  assert.equal(await fallback.locator('.item:visible').count(), 15);
  assert.equal(await fallback.locator('.filters-area').isVisible(), false);
  await fallback.locator('#p2 .view').click();
  await fallback.waitForURL('**/products/horizontal-centrifugal-pump/');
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
  await fallback.close();
  console.log('no-script fallback checked');
  console.log(errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
