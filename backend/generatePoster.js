import fs from 'node:fs';
import puppeteer from 'puppeteer';
import { renderPosterBuffer } from '../shared/posterHtml.js';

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

  return candidates.find((p) => fs.existsSync(p));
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
    const args = [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--font-render-hinting=none',
    ];
    const configuredExecutable = process.env.PUPPETEER_EXECUTABLE_PATH;
    if (configuredExecutable && fs.existsSync(configuredExecutable)) {
      return puppeteer.launch({ headless: true, executablePath: configuredExecutable, args });
    }
    try {
      return await puppeteer.launch({ headless: true, args });
    } catch (primaryErr) {
      const executablePath = findFallbackExecutable();
      if (!executablePath) throw primaryErr;
      return puppeteer.launch({ headless: true, executablePath, args });
    }
  })();

  return browserPromise;
}

/**
 * Renders the Panchang poster to a high-resolution PNG buffer using Puppeteer.
 */
export async function generatePosterPng(data, { scale = 2, baseUrl }) {
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    return await renderPosterBuffer(page, data, { scale, baseUrl, timeout: 30000 });
  } finally {
    await page.close();
  }
}

export async function closeBrowser() {
  if (!browserPromise) return;
  try {
    const b = await browserPromise;
    await b.close();
  } catch {
    // Ignore close errors
  } finally {
    browserPromise = null;
  }
}
