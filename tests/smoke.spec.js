// Smoke-test: builder laden → logo plaatsen → PDF exporteren.
//
// De test draait volledig lokaal:
// - CDN-bibliotheken (fabric, jsPDF, pdf-lib, ...) worden uit node_modules geserveerd,
//   in exact de versie die index.html laadt. Wijkt een versie af, dan faalt de test.
// - Supabase wordt nagebootst: er is een nep-sessie en een nep-profiel, er gaat
//   niets naar de echte database.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb } = require('pdf-lib');

const ROOT = path.resolve(__dirname, '..');
const INDEX_HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SUPABASE_REF = 'nzkwkydafrnvmmqiuabt';

// cdnjs-paden → npm-pakket + bestand
const CDNJS = {
  'fabric.js': { pkg: 'fabric', file: { 'fabric.min.js': 'dist/fabric.min.js' } },
  'jspdf': { pkg: 'jspdf', file: { 'jspdf.umd.min.js': 'dist/jspdf.umd.min.js' } },
  'pdf.js': { pkg: 'pdfjs-dist', file: { 'pdf.min.js': 'build/pdf.min.js', 'pdf.worker.min.js': 'build/pdf.worker.min.js' } },
};

function installedVersion(pkg) {
  return require(path.join(ROOT, 'node_modules', pkg, 'package.json')).version;
}

// Geeft { pkg, version, file } terug voor een CDN-URL, of null.
function resolveCdn(url) {
  const u = new URL(url);
  if (u.hostname === 'cdnjs.cloudflare.com') {
    const m = u.pathname.match(/^\/ajax\/libs\/([^/]+)\/([^/]+)\/(.+)$/);
    const entry = m && CDNJS[m[1]];
    if (entry && entry.file[m[3]]) return { pkg: entry.pkg, version: m[2], file: entry.file[m[3]] };
  }
  if (u.hostname === 'cdn.jsdelivr.net' || u.hostname === 'unpkg.com') {
    const m = u.pathname.match(/^(?:\/npm)?\/((?:@[^/]+\/)?[^/@]+)@([^/]+)\/(.+)$/);
    if (m) return { pkg: m[1], version: m[2], file: m[3] };
  }
  return null;
}

function fakeJwt(payload) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  return `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64(payload)}.c21va2U`;
}

const USER = { id: '00000000-0000-4000-8000-000000000001', email: 'smoke@example.test', aud: 'authenticated', role: 'authenticated' };
const PROFILE = { id: USER.id, display_name: 'Smoke Test', role: 'customer', approved: true, blocked: false };

test('alle CDN-scripts in index.html hebben een exact versienummer en een integrity-hash', () => {
  const tags = [...INDEX_HTML.matchAll(/<script\s[^>]*src="https:\/\/[^"]+"[^>]*>/g)].map((m) => m[0]);
  expect(tags.length).toBeGreaterThan(0);
  for (const tag of tags) expect(tag, `geen integrity-hash: ${tag}`).toMatch(/integrity="sha(256|384|512)-/);

  const srcs = [...INDEX_HTML.matchAll(/https:\/\/(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)\/[^"'\s]+\.js/g)].map((m) => m[0]);
  expect(srcs.length).toBeGreaterThan(0);
  for (const src of srcs) {
    const hit = resolveCdn(src);
    expect(hit, `onbekende CDN-URL: ${src}`).not.toBeNull();
    expect(hit.version, `geen exacte versie in ${src}`).toMatch(/^\d+\.\d+\.\d+$/);
  }
});

// Laadt de builder met lokale CDN-bibliotheken en nep-Supabase. Geeft de lijst
// met problemen (JS-fouten, ontbrekende bibliotheken) terug.
async function openBuilder(page, context) {
  const problems = [];
  page.on('pageerror', (err) => problems.push(`JS-fout: ${err.message}`));

  // 1) CDN-bibliotheken uit node_modules, met versiecontrole
  await context.route(/^https:\/\/(cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)\//, async (route) => {
    const hit = resolveCdn(route.request().url());
    if (!hit) return route.abort();
    const file = path.join(ROOT, 'node_modules', hit.pkg, hit.file);
    if (!fs.existsSync(file)) {
      problems.push(`niet lokaal beschikbaar: ${route.request().url()} (voeg ${hit.pkg}@${hit.version} toe aan devDependencies)`);
      return route.abort();
    }
    const have = installedVersion(hit.pkg);
    if (have !== hit.version) problems.push(`index.html laadt ${hit.pkg}@${hit.version}, package.json heeft ${have}`);
    return route.fulfill({ path: file, contentType: 'text/javascript' });
  });

  // 2) Lettertypes zijn niet nodig voor de test
  await context.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (route) => route.abort());

  // 3) Supabase nabootsen
  await context.route(new RegExp(`^https://${SUPABASE_REF}\\.supabase\\.co/`), (route) => {
    const { pathname } = new URL(route.request().url());
    const json = (body) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
    if (pathname.startsWith('/auth/v1/user')) return json(USER);
    if (pathname.startsWith('/rest/v1/profiles')) return json(PROFILE);
    if (pathname.startsWith('/rest/v1/')) return route.fulfill({ status: 201, contentType: 'application/json', body: '[]' });
    return json({});
  });
  const now = Math.floor(Date.now() / 1000);
  const session = {
    access_token: fakeJwt({ sub: USER.id, email: USER.email, role: 'authenticated', aud: 'authenticated', exp: now + 3600 }),
    refresh_token: 'smoke-refresh',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: now + 3600,
    user: USER,
  };
  await context.addInitScript(([key, value]) => {
    window.localStorage.setItem(key, value);
  }, [`sb-${SUPABASE_REF}-auth-token`, JSON.stringify(session)]);

  // Builder laden
  await page.goto('/index.html');
  await expect(page.locator('#appContainer')).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('#loginScreen')).toBeHidden();
  return problems;
}

test('builder laden, logo plaatsen en PDF exporteren', async ({ page, context }) => {
  const problems = await openBuilder(page, context);

  // Logo plaatsen
  await page.locator('#fileInput').setInputFiles(path.join(__dirname, 'fixtures', 'logo.svg'));
  await expect
    .poll(() => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null).length), { timeout: 20_000 })
    .toBe(1);

  // PDF exporteren
  const downloadPromise = page.waitForEvent('download', { timeout: 60_000 });
  await page.locator('#exportBtn').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.pdf$/);

  const bytes = fs.readFileSync(await download.path());
  expect(bytes.subarray(0, 5).toString()).toBe('%PDF-');
  const pdf = await PDFDocument.load(bytes);
  expect(pdf.getPageCount()).toBe(1);
  const { width, height } = pdf.getPage(0).getSize();
  expect(width).toBeGreaterThan(0);
  expect(height).toBeGreaterThan(0);

  expect(problems, problems.join('\n')).toEqual([]);
});

// Afspraak: een upload komt altijd 1-op-1 op het vel. Een A3-PDF op een A3-vel
// moet 297 × 420 mm blijven (tot v2.66.4 werd hij verkleind naar 90% van de
// velbreedte). Met GSB_A3_PDF=<pad> test je een echt klantbestand in plaats
// van het gegenereerde vel.
test('A3-PDF op A3-vel blijft 1-op-1', async ({ page, context }) => {
  const problems = await openBuilder(page, context);

  let file = process.env.GSB_A3_PDF;
  if (!file) {
    const mm = 72 / 25.4;
    const doc = await PDFDocument.create();
    const pg = doc.addPage([297 * mm, 420 * mm]);
    // Vlak tot op de rand, zodat bijsnijden niets weghaalt
    pg.drawRectangle({ x: 0, y: 0, width: 297 * mm, height: 420 * mm, color: rgb(0.1, 0.3, 0.8) });
    file = test.info().outputPath('a3-vol.pdf');
    fs.writeFileSync(file, await doc.save());
  }

  await page.evaluate(() => switchSheetFormat('a3'));
  await expect.poll(() => page.evaluate(() => [state.sheet.w, state.sheet.h])).toEqual([297, 420]);

  await page.locator('#fileInput').setInputFiles(file);
  await expect
    .poll(() => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null).length), { timeout: 60_000 })
    .toBe(1);
  const size = await page.evaluate(() => {
    const o = canvas.getObjects().find((x) => x._mmW != null);
    return { w: o._mmW, h: o._mmH };
  });
  console.log(`A3-test: geplaatst op ${size.w.toFixed(2)} × ${size.h.toFixed(2)} mm`);
  if (!process.env.GSB_A3_PDF) {
    expect(size.w).toBeCloseTo(297, 0);
    expect(size.h).toBeCloseTo(420, 0);
  }
  expect(problems, problems.join('\n')).toEqual([]);
});

// Maakt een PDF met wit rond het logo (artboard 120 × 100 mm, logo 90 × 42 mm)
// en een kleurverloop, zodat hij via Track 2 (embedPdf + cropbox) exporteert.
async function gradientPdfWithWhitespace() {
  const { PDFName, pushGraphicsState, popGraphicsState, rectangle, clip, endPath, PDFOperator } = require('pdf-lib');
  const mm = 72 / 25.4;
  const doc = await PDFDocument.create();
  const pg = doc.addPage([120 * mm, 100 * mm]);
  const fn = doc.context.obj({ FunctionType: 2, Domain: [0, 1], C0: [0.9, 0.1, 0.1], C1: [0.1, 0.2, 0.9], N: 1 });
  const sh = doc.context.register(doc.context.obj({
    ShadingType: 2, ColorSpace: 'DeviceRGB', Coords: [15 * mm, 0, 105 * mm, 0], Function: fn, Extend: [true, true],
  }));
  pg.node.Resources().set(PDFName.of('Shading'), doc.context.obj({ Sh1: sh }));
  pg.pushOperators(
    pushGraphicsState(),
    rectangle(15 * mm, 29 * mm, 90 * mm, 42 * mm), clip(), endPath(),
    PDFOperator.of('sh', [PDFName.of('Sh1')]),
    popGraphicsState(),
  );
  return doc.save();
}

// Rendert de export en meet de bbox van het gekleurde gebied (in mm).
async function colouredBox(page, bytes) {
  return page.evaluate(async (b64) => {
    const data = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    const pdf = await pdfjsLib.getDocument({ data, isEvalSupported: false }).promise;
    const pg = await pdf.getPage(1);
    const scale = 4;
    const vp = pg.getViewport({ scale });
    const c = document.createElement('canvas');
    c.width = Math.ceil(vp.width); c.height = Math.ceil(vp.height);
    await pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1, n = 0;
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const i = (y * c.width + x) * 4;
      // pdf.js rendert op wit; tel alleen duidelijk gekleurde pixels
      if (Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 60) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const pxPerMm = scale * 72 / 25.4;
    return { left: x0 / pxPerMm, top: y0 / pxPerMm, w: (x1 - x0 + 1) / pxPerMm, h: (y1 - y0 + 1) / pxPerMm, fill: n / ((x1 - x0 + 1) * (y1 - y0 + 1)) };
  }, bytes.toString('base64'));
}

// Tot v2.66.5 werd een gedraaid logo met kleurverloop en wit rond het artboard
// vervormd geëxporteerd: het hele artboard werd in de tegel geperst. Op A3/A4/A5
// kantelt opvullen logo's vaak, dus daar zag je het in de drukproef.
test('gedraaid logo met kleurverloop exporteert onvervormd', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  const logs = [];
  page.on('console', (m) => logs.push(m.text()));

  const file = test.info().outputPath('verloop-met-wit.pdf');
  fs.writeFileSync(file, await gradientPdfWithWhitespace());

  await page.evaluate(() => switchSheetFormat('a5'));
  await page.locator('#fileInput').setInputFiles(file);
  await expect
    .poll(() => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null).length), { timeout: 60_000 })
    .toBe(1);

  // Kantelen zoals opvullen dat doet, en de vector-SVG-route uitschakelen zodat
  // het logo zeker via Track 2 gaat (zoals de EPS uit de klantcase).
  const tile = await page.evaluate(() => {
    const o = canvas.getObjects().find((x) => x._mmW != null);
    o._svgSource = null;
    svgSourceStore.delete(o._originalId);
    o.rotate(90);
    o.setCoords();
    syncMmFromPx(o);
    const r = o.getBoundingRect(true, true);
    o.set({ left: o.left - r.left + 10 * displayPxPerMm, top: o.top - r.top + 10 * displayPxPerMm });
    o.setCoords();
    syncMmFromPx(o);
    return { left: o._mmLeft, top: o._mmTop, w: o._mmW, h: o._mmH, crop: !!o._pdfCropBox };
  });
  expect(tile.crop).toBe(true);

  const downloadPromise = page.waitForEvent('download', { timeout: 60_000 });
  await page.locator('#exportBtn').click();
  const bytes = fs.readFileSync(await (await downloadPromise).path());
  expect(logs.some((l) => /Classification: 0 SVG vector, 1 PDF embed/.test(l)), logs.join('\n')).toBe(true);

  const box = await colouredBox(page, bytes);

  console.log(`gedraaid-test: tegel ${tile.h.toFixed(1)} × ${tile.w.toFixed(1)} mm, export ${box.w.toFixed(1)} × ${box.h.toFixed(1)} mm`);
  // Gedraaid: zichtbare breedte = logische hoogte en andersom
  expect(Math.abs(box.left - tile.left)).toBeLessThan(1);
  expect(Math.abs(box.top - tile.top)).toBeLessThan(1);
  expect(Math.abs(box.w - tile.h)).toBeLessThan(1);
  expect(Math.abs(box.h - tile.w)).toBeLessThan(1);
  expect(problems, problems.join('\n')).toEqual([]);
});

// Een PDF zoals Cairo/Inkscape die schrijft: drie clips achter elkaar (kader,
// vorm, vlak van het verloop) en dan pas het kleurverloop. De vorm bestaat uit
// twee stroken van 10 × 30 mm met 20 mm wit ertussen (samen 40 × 30 mm); het
// verloopvlak is 80 × 60 mm.
async function stackedClipGradientPdf() {
  const { PDFName, pushGraphicsState, popGraphicsState, rectangle, clip, endPath, PDFOperator } = require('pdf-lib');
  const mm = 72 / 25.4;
  const doc = await PDFDocument.create();
  const pg = doc.addPage([100 * mm, 80 * mm]);
  const fn = doc.context.obj({ FunctionType: 2, Domain: [0, 1], C0: [0.9, 0.1, 0.1], C1: [0.1, 0.2, 0.9], N: 1 });
  const sh = doc.context.register(doc.context.obj({
    ShadingType: 2, ColorSpace: 'DeviceRGB', Coords: [10 * mm, 0, 90 * mm, 0], Function: fn, Extend: [true, true],
  }));
  pg.node.Resources().set(PDFName.of('Shading'), doc.context.obj({ Sh1: sh }));
  pg.pushOperators(
    pushGraphicsState(),
    rectangle(5 * mm, 5 * mm, 90 * mm, 70 * mm), clip(), endPath(),
    rectangle(30 * mm, 25 * mm, 10 * mm, 30 * mm), rectangle(60 * mm, 25 * mm, 10 * mm, 30 * mm), clip(), endPath(),
    pushGraphicsState(),
    rectangle(10 * mm, 10 * mm, 80 * mm, 60 * mm), clip(), endPath(),
    PDFOperator.of('sh', [PDFName.of('Sh1')]),
    popGraphicsState(),
    popGraphicsState(),
  );
  return doc.save();
}

// Tot v2.66.6 paste de vector-export bij gestapelde clips alleen de laatste
// toe: de vorm van het logo viel weg en het hele verloopvlak kwam op het vel.
test('logo met gestapelde clips exporteert met de juiste vorm', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  const logs = [];
  page.on('console', (m) => logs.push(m.text()));

  const file = test.info().outputPath('gestapelde-clips.pdf');
  fs.writeFileSync(file, await stackedClipGradientPdf());
  await page.locator('#fileInput').setInputFiles(file);
  await expect
    .poll(() => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null).length), { timeout: 60_000 })
    .toBe(1);
  const tile = await page.evaluate(() => {
    const o = canvas.getObjects().find((x) => x._mmW != null);
    return { w: o._mmW, h: o._mmH };
  });

  const downloadPromise = page.waitForEvent('download', { timeout: 60_000 });
  await page.locator('#exportBtn').click();
  const bytes = fs.readFileSync(await (await downloadPromise).path());
  // De test zegt alleen iets als het logo via de vector-route (svg2pdf) gaat
  expect(logs.some((l) => /Classification: 1 SVG vector/.test(l)), logs.join('\n')).toBe(true);

  const box = await colouredBox(page, bytes);
  console.log(`clip-test: tegel ${tile.w.toFixed(1)} × ${tile.h.toFixed(1)} mm, export ${box.w.toFixed(1)} × ${box.h.toFixed(1)} mm, ${(box.fill * 100).toFixed(0)}% gevuld`);
  expect(Math.abs(tile.w - 40)).toBeLessThan(1);
  expect(Math.abs(tile.h - 30)).toBeLessThan(1);
  expect(Math.abs(box.w - 40)).toBeLessThan(1);
  expect(Math.abs(box.h - 30)).toBeLessThan(1);
  // Het wit tussen de stroken moet wit blijven: de helft van het kader is gekleurd.
  // Zonder de vorm-clip is het hele kader gevuld (fill ≈ 1).
  expect(Math.abs(box.fill - 0.5)).toBeLessThan(0.05);
  expect(problems, problems.join('\n')).toEqual([]);
});

// Afspraak: een logo raakt op het vel niet ongemerkt uit verhouding (v2.66.8).
// Aanleiding: een export waarin een liggend logo van 181 x 55 mm als staand
// vak van 38,5 x 70,6 mm stond, en dus ruim 5x ingedrukt werd gedrukt.
const WIDE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="513.6" height="156.9" viewBox="0 0 513.6 156.9">'
  + '<rect width="513.6" height="156.9" fill="#ff5a00"/><circle cx="80" cy="78" r="50" fill="#fff"/></svg>';
const WIDE_RATIO = 513.6 / 156.9;

async function placeWide(page, n) {
  const file = test.info().outputPath('liggend.svg');
  fs.writeFileSync(file, WIDE_SVG);
  for (let i = 0; i < n; i++) {
    await page.locator('#fileInput').setInputFiles(file);
    await expect
      .poll(() => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null).length), { timeout: 20_000 })
      .toBe(i + 1);
  }
}
const logoSizes = (page) => page.evaluate(() => canvas.getObjects().filter((o) => o._mmW != null)
  .map((o) => ({ w: o._mmW, h: o._mmH, scaleRatio: o.scaleX / o.scaleY, angle: o.angle })));
// Paginacoordinaten van een hendel van het geselecteerde object
const handleAt = (page, key) => page.evaluate((k) => {
  const a = canvas.getActiveObject();
  a.setCoords();
  const r = canvas.upperCanvasEl.getBoundingClientRect();
  return { x: r.left + a.oCoords[k].x, y: r.top + a.oCoords[k].y, visible: a.isControlVisible(k) };
}, key);

test('Shift + hoek slepen houdt het logo in verhouding', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  await placeWide(page, 1);
  await page.evaluate(() => { canvas.setActiveObject(canvas.getObjects().find((o) => o._mmW != null)); canvas.renderAll(); });

  const before = (await logoSizes(page))[0];
  const h = await handleAt(page, 'br');
  await page.keyboard.down('Shift');
  await page.mouse.move(h.x, h.y);
  await page.mouse.down();
  await page.mouse.move(h.x - 40, h.y + 70, { steps: 10 });
  await page.mouse.up();
  await page.keyboard.up('Shift');

  const after = (await logoSizes(page))[0];
  expect(after.w, 'het logo moet wel geschaald zijn').not.toBeCloseTo(before.w, 0);
  expect(after.w / after.h).toBeCloseTo(WIDE_RATIO, 1);
  expect(after.scaleRatio).toBeCloseTo(1, 2);
  expect(problems, problems.join('\n')).toEqual([]);
});

test('meervoudige selectie: geen zijhendels en schalen blijft in verhouding', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  await placeWide(page, 2);
  await page.evaluate(() => {
    const objs = canvas.getObjects().filter((o) => o._mmW != null);
    canvas.setActiveObject(new fabric.ActiveSelection(objs, { canvas }));
    canvas.requestRenderAll();
  });
  for (const key of ['ml', 'mr', 'mt', 'mb']) expect((await handleAt(page, key)).visible, `zijhendel ${key}`).toBe(false);
  expect((await handleAt(page, 'mtr')).visible, 'vrije draaihendel buiten handmatige modus').toBe(false);

  const h = await handleAt(page, 'br');
  await page.mouse.move(h.x, h.y);
  await page.mouse.down();
  await page.mouse.move(h.x - 60, h.y - 10, { steps: 10 });
  await page.mouse.up();
  await page.evaluate(() => { canvas.discardActiveObject(); repackAll(); });
  for (const s of await logoSizes(page)) {
    expect(s.w / s.h).toBeCloseTo(WIDE_RATIO, 1);
    expect(s.scaleRatio).toBeCloseTo(1, 2);
  }
  expect(problems, problems.join('\n')).toEqual([]);
});

test('vrije hoek in handmatige modus vervormt het logo niet', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  await placeWide(page, 2);
  const before = await logoSizes(page);

  // Los logo op 16 graden, daarna een selectie van beide logo's op 16 graden
  await page.evaluate(() => {
    state.manualMode = true; _updateManualModeUI();
    const objs = canvas.getObjects().filter((o) => o._mmW != null);
    const o = objs[0];
    canvas.setActiveObject(o);
    o.rotate(16); o.setCoords();
    o.fire('rotating'); o.fire('modified'); canvas.fire('object:modified', { target: o });
    canvas.discardActiveObject();
    const sel = new fabric.ActiveSelection(objs, { canvas });
    canvas.setActiveObject(sel);
    sel.rotate(16); sel.setCoords();
    canvas.fire('object:modified', { target: sel });
    canvas.discardActiveObject();
  });
  let now = await logoSizes(page);
  now.forEach((s, i) => {
    expect(s.w).toBeCloseTo(before[i].w, 1);
    expect(s.h).toBeCloseTo(before[i].h, 1);
  });

  // Terug naar automatisch indelen: logo's staan weer recht en op maat
  await page.evaluate(() => { state.manualMode = false; _updateManualModeUI(); repackAll(); });
  now = await logoSizes(page);
  now.forEach((s, i) => {
    expect(s.w).toBeCloseTo(before[i].w, 1);
    expect(s.h).toBeCloseTo(before[i].h, 1);
    expect(s.scaleRatio).toBeCloseTo(1, 2);
  });
  expect(problems, problems.join('\n')).toEqual([]);
});

test('logo uit verhouding: waarschuwing bij export, maat intypen herstelt het', async ({ page, context }) => {
  const problems = await openBuilder(page, context);
  await placeWide(page, 1);

  // Toestand uit de praktijk nabootsen: liggend logo als staand vak
  await page.evaluate(() => {
    const o = canvas.getObjects().find((x) => x._mmW != null);
    o._mmW = 38.5; o._mmH = 70.6;
    o.scaleX = (o._mmW * displayPxPerMm) / o.width;
    o.scaleY = (o._mmH * displayPxPerMm) / o.height;
    o.setCoords(); canvas.requestRenderAll();
  });
  expect(await page.evaluate(() => _ratioOffLogos().length)).toBe(1);

  // Export vraagt eerst om bevestiging en start niet vanzelf
  let downloads = 0;
  page.on('download', () => { downloads++; });
  await page.locator('#exportBtn').click();
  await expect(page.getByText('Logo uit verhouding')).toBeVisible();
  await page.getByRole('button', { name: /annuleren|cancel/i }).click();
  await page.waitForTimeout(1500);
  expect(downloads).toBe(0);

  // Breedte intypen met het slotje dicht zet de verhouding terug
  await page.evaluate(() => {
    canvas.setActiveObject(canvas.getObjects().find((x) => x._mmW != null));
    setSizeMm('w', state.unit === 'cm' ? 7.06 : 70.6);
  });
  const s = (await logoSizes(page))[0];
  expect(s.w).toBeCloseTo(70.6, 1);
  expect(s.w / s.h).toBeCloseTo(WIDE_RATIO, 1);
  expect(await page.evaluate(() => _ratioOffLogos().length)).toBe(0);
  expect(problems, problems.join('\n')).toEqual([]);
});
