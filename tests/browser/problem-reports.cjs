/* "Report a problem" as this app sets it up: what a report holds after real use, opened as its owner would. */
const { chromium, firefox, webkit } = require('playwright');
const assert = require('node:assert/strict');
const KIT = '../../vendor/fragment-kit-v0.12.0';
const base = process.env.FRAGMENT_KIT_BASE_URL || process.argv[2] || 'http://127.0.0.1:8012/', engine = process.env.BROWSER || 'chromium';
const PLANTED = ['plantedname', 'planted words typed in', 'sk-planted1234567890abcdef', 'someone@planted.example', '#h1='];
const [NAME, TYPED, KEY, EMAIL] = PLANTED;

(async () => {
  const { fakeReportsRelay } = await import(KIT + '/testing/fixtures/fake-reports-relay.mjs');
  const browser = await { chromium, firefox, webkit }[engine].launch();
  try {
    const context = await browser.newContext({ serviceWorkers: 'block' }), relay = await fakeReportsRelay(context);
    await context.route(/\/src\/core\/config\.js$/, async route => {
      const response = await route.fetch(), body = await response.text(), call = 'validateFeedbackConfig(input.feedback)';
      const problemReports = { ...relay.settings, deployments: [base] };
      await route.fulfill({ response, body: body.replace(call, `validateFeedbackConfig({ ...input.feedback, problemReports: ${JSON.stringify(problemReports)} })`) });
    });
    const page = await context.newPage();
    // A diagram with a mistake in it, which is the person's own.
    await page.goto(base); await page.waitForSelector('body[data-ready="true"]');
    await page.locator('#src').fill(`# ${EMAIL} ${KEY}\n${NAME} -> b "${TYPED}"\nbad! red\n`);
    await page.waitForFunction(() => document.getElementById('parseStatus').textContent === 'Parse errors');
    assert.equal(await page.locator('.fk-report-error').count(), 0, "the diagram's own mistakes are not offered as defects");
    await page.waitForFunction(() => location.hash.startsWith('#h1='));
    // A defect in the app, whose message repeats the diagram and a key.
    await page.evaluate(([name, typed, key]) => {
      Object.defineProperty(document.getElementById('svg'), 'innerHTML', { set() { throw new Error(`Lost "${name}" and ${typed} with api_key=${key}`); } }); ModlApp.render();
    }, [NAME, TYPED, KEY]);
    await page.locator('#errorBox .fk-report-error').click();
    const dialog = page.getByRole('dialog', { name: 'Report a problem' }), shown = await dialog.locator('pre').textContent();
    assert.deepEqual(relay.requests, [], 'nothing is sent before Send');
    await dialog.getByRole('button', { name: 'Send report' }).click();
    await page.getByRole('dialog', { name: 'Report sent' }).waitFor();
    assert.equal(relay.reports.length, 1); const [{ text, headers }] = relay.reports, report = JSON.parse(text);
    assert.equal(text, shown); assert.equal(headers.authorization, undefined);
    for (const planted of PLANTED) assert.ok(!text.includes(planted), `${planted} is in the report`);
    const steps = report.steps.map(step => step.what);
    for (const step of ['opened a diagram', 'drew the diagram']) assert.ok(steps.includes(step), step);
    assert.equal(report.errors.length, 1);
    console.log(`Problem reports passed in ${engine}.`);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
