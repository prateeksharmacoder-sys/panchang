import fs from 'node:fs';
import puppeteer from 'puppeteer';
import { buildPosterHtml } from '../shared/posterHtml.js';

let browserPromise = null;

function findFallbackExecutable() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

async function getBrowser() {
  if (browserPromise) {
    try {
      const existing = await browserPromise;
      if (existing.connected) return existing;
    } catch {
      browserPromise = null;
    }
  }

  browserPromise = (async () => {
    const launchArgs = [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--font-render-hinting=none',
    ];
    const configuredExecutable = process.env.PUPPETEER_EXECUTABLE_PATH;
    if (configuredExecutable && fs.existsSync(configuredExecutable)) {
      return await puppeteer.launch({
        headless: true,
        executablePath: configuredExecutable,
        args: launchArgs,
      });
    }
    try {
      return await puppeteer.launch({
        headless: true,
        args: launchArgs,
      });
    } catch (primaryErr) {
      const executablePath = findFallbackExecutable();
      if (!executablePath) throw primaryErr;
      return await puppeteer.launch({
        headless: true,
        executablePath,
        args: launchArgs,
      });
    }
  })();

  return browserPromise;
}

export { buildPosterHtml };

/**
 * Renders the Panchang poster to a high-resolution PNG buffer using Puppeteer.
 */
export async function generatePosterPng(data, { scale = 2, baseUrl }) {
  const safeScale = scale === 3 ? 3 : scale === 1 ? 1 : 2;
  const browser = await getBrowser();
  const page = await browser.newPage();

  try {
    await page.setViewport({
      width: 1209,
      height: 1475,
      deviceScaleFactor: safeScale,
    });

    const html = buildPosterHtml(data, { baseUrl });
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for all local Hindi fonts and portrait images to be completely decoded
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const imgs = Array.from(document.images);
      await Promise.all(
        imgs.map(async (img) => {
          if (!img.complete) {
            await new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            });
          }
          if (typeof img.decode === 'function') {
            try {
              await img.decode();
            } catch {
              // Ignore decode error on broken images
            }
          }
        })
      );
    });

    const posterEl = await page.$('.panchang-poster');
    if (!posterEl) {
      throw new Error('Poster root element not found during rendering');
    }

    const buffer = await posterEl.screenshot({
      type: 'png',
      omitBackground: false,
    });

    return Buffer.from(buffer);
  } finally {
    await page.close();
  }
}

export async function closeBrowser() {
  if (browserPromise) {
    try {
      const b = await browserPromise;
      await b.close();
    } catch {
      // Ignore
    } finally {
      browserPromise = null;
    }
  }
}
