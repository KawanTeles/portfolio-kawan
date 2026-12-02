// Tira screenshots full-page do site em várias larguras e detecta overflow horizontal.
// Uso: node scripts/shots.mjs [--tag=antes|depois]
//
// Pré-requisito: o site precisa estar rodando em http://localhost:3000 (npm run dev).

import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const BASE_URL = process.env.SHOTS_URL || "http://localhost:3000";
const OUT_DIR = "/tmp/shots";
const WIDTHS = [360, 390, 768, 1024, 1440];
const VIEWPORT_HEIGHT = 900;
const SCROLL_STEP = 600;

const tagArg = process.argv.find((a) => a.startsWith("--tag="));
const tag = tagArg ? tagArg.split("=")[1] : "shot";

mkdirSync(OUT_DIR, { recursive: true });

/** Varre o DOM e devolve o elemento mais "culpado" pelo overflow horizontal (o que mais ultrapassa a borda direita/esquerda). */
function findOverflowCulprit() {
  const vw = window.innerWidth;
  let worst = null;
  let worstAmount = 0;

  document.querySelectorAll("body *").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    const overRight = rect.right - vw;
    const overLeft = -rect.left;
    const amount = Math.max(overRight, overLeft);
    if (amount > worstAmount && amount > 1) {
      worstAmount = amount;
      worst = el;
    }
  });

  if (!worst) return null;

  const classes = typeof worst.className === "string" ? worst.className.trim().split(/\s+/).slice(0, 4).join(".") : "";
  const selector = `${worst.tagName.toLowerCase()}${worst.id ? "#" + worst.id : ""}${classes ? "." + classes : ""}`;
  return {
    selector,
    overflowPx: Math.round(worstAmount),
    text: (worst.textContent || "").trim().slice(0, 60),
  };
}

async function waitForPreloaderGone(page) {
  // O preloader soma ~1s de contagem + 0.6s de saída. Esperamos ele sumir do DOM.
  await page
    .waitForFunction(() => !document.querySelector('[class*="z-\\[200\\]"]'), { timeout: 5000 })
    .catch(() => {});
  await page.waitForTimeout(400);
}

async function run() {
  const browser = await chromium.launch();
  const results = [];

  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: VIEWPORT_HEIGHT } });
    const page = await context.newPage();

    await page.goto(BASE_URL, { waitUntil: "networkidle" });
    await waitForPreloaderGone(page);

    // Rola a página inteira em passos para disparar animações whileInView.
    const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < scrollHeight; y += SCROLL_STEP) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(180);
    }
    // Garante que chegou ao fim e dá tempo de animações finais.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);

    const overflow = await page.evaluate(() => ({
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    let culprit = null;
    if (overflow.hasOverflow) {
      culprit = await page.evaluate(findOverflowCulprit);
    }

    // Volta ao topo antes do screenshot full-page (evita capturar com scroll no meio).
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    const fileName = `${OUT_DIR}/${tag}-${width}.png`;
    await page.screenshot({ path: fileName, fullPage: true });

    const entry = { width, ...overflow, culprit, file: fileName };
    results.push(entry);

    const status = overflow.hasOverflow ? "OVERFLOW" : "ok";
    console.log(
      `[${width}px] ${status} — scrollWidth=${overflow.scrollWidth} innerWidth=${overflow.innerWidth}` +
        (culprit ? ` — culpado: ${culprit.selector} (+${culprit.overflowPx}px) "${culprit.text}"` : "")
    );

    await context.close();
  }

  await browser.close();

  writeFileSync(`${OUT_DIR}/${tag}-report.json`, JSON.stringify(results, null, 2));

  const anyOverflow = results.some((r) => r.hasOverflow);
  console.log(anyOverflow ? "\n⚠ Overflow encontrado em pelo menos uma largura." : "\n✓ Nenhum overflow horizontal em nenhuma largura.");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
