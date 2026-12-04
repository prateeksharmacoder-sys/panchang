import fs from 'node:fs';
import puppeteer from 'puppeteer';
import {
  buildHeaderLines,
  buildPhoneLine,
  buildPosterRows,
  computeBannerFontSize,
  computeChoghadiyaSizing,
  computeHeaderFontSizes,
  computeValueFontSize,
} from '../shared/posterHelpers.js';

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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildPosterHtml(data, baseUrl) {
  const { line1, line2 } = buildHeaderLines(data);
  const { size1, size2 } = computeHeaderFontSizes(line1, line2);
  const rows = buildPosterRows(data);
  const phoneLine = buildPhoneLine(data);
  const servicesText = (data.servicesText || '').trim();
  const panditName = (data.panditName || '').trim();
  const bannerFontSize = computeBannerFontSize(panditName);
  const choghadiyaRow = rows.find((r) => r.key === 'choghadiya');
  const choghadiyaSizing = computeChoghadiyaSizing(
    choghadiyaRow?.lines?.length ?? 0
  );

  const rowsHtml = rows
    .map((row, idx) => {
      const rowClasses = [
        'poster-row',
        idx === 0 ? 'poster-row--first' : '',
        row.variant === 'white' ? 'poster-row--white' : 'poster-row--pink',
        row.rowType === 'choghadiya' ? 'poster-row--choghadiya' : '',
        row.rowType === 'special' ? 'poster-row--special' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const valueClasses = [
        'poster-value',
        row.protectedZone === 'rashi' ? 'poster-value--rashi' : '',
        row.protectedZone === 'choghadiya' ? 'poster-value--choghadiya' : '',
        row.protectedZone === 'special' ? 'poster-value--special' : '',
      ]
        .filter(Boolean)
        .join(' ');

      if (row.rowType === 'choghadiya') {
        const itemsHtml = (row.lines ?? [])
          .map(
            (entry) =>
              `<div class="poster-choghadiya-item" style="font-size:${choghadiyaSizing.fontSize}px;line-height:${choghadiyaSizing.lineHeight};">${escapeHtml(entry)}</div>`
          )
          .join('');
        return `
          <div class="${rowClasses}">
            <div class="poster-label">${escapeHtml(row.label)}</div>
            <div class="${valueClasses}">
              <div class="poster-choghadiya-list">${itemsHtml}</div>
            </div>
          </div>
        `;
      }

      const valFontSize = computeValueFontSize(
        row.value ?? '',
        Boolean(row.protectedZone)
      );
      return `
        <div class="${rowClasses}">
          <div class="poster-label">${escapeHtml(row.label)}</div>
          <div class="${valueClasses}" style="font-size:${valFontSize}px;">${escapeHtml(row.value || '')}</div>
        </div>
      `;
    })
    .join('');

  const contactHtml =
    servicesText || phoneLine
      ? `<div class="poster-bottom-contact">
          <div class="poster-divider-contact" aria-hidden="true"><img src="/images/ornaments/divider-section.png" alt="" /></div>
          ${servicesText ? `<p class="poster-services-line">${escapeHtml(servicesText)}</p>` : ''}
          ${phoneLine ? `<p class="poster-phones-line">${escapeHtml(phoneLine)}</p>` : ''}
        </div>`
      : '';

  const portraitHtml = data.portraitUrl
    ? `<div class="${
        data.portraitStyle === 'circle'
          ? 'poster-portrait-circle'
          : 'poster-portrait-cutout'
      }">
        <img src="${escapeHtml(data.portraitUrl)}" alt="${escapeHtml(panditName || 'पंडित जी')}" />
      </div>`
    : '';

  const bannerHtml = panditName
    ? `<div class="poster-banner">
        <p class="poster-banner-name" style="font-size:${bannerFontSize}px;">${escapeHtml(panditName)}</p>
      </div>`
    : '';

  return `<!doctype html>
<html lang="hi">
  <head>
    <meta charset="UTF-8" />
    <base href="${escapeHtml(baseUrl)}" />
    <link rel="stylesheet" href="/fonts/fonts.css" />
    <link rel="stylesheet" href="/poster.css" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
      }
    </style>
  </head>
  <body>
    <div class="panchang-poster" data-poster-root="true">
      <div class="poster-frame-outer" aria-hidden="true"></div>
      <div class="poster-frame-inner" aria-hidden="true"></div>
      <img src="/images/ornaments/corner-tl.png" alt="" class="poster-corner poster-corner--tl" aria-hidden="true" />
      <img src="/images/ornaments/corner-tr.png" alt="" class="poster-corner poster-corner--tr" aria-hidden="true" />
      <img src="/images/ornaments/corner-bl.png" alt="" class="poster-corner poster-corner--bl" aria-hidden="true" />
      <img src="/images/ornaments/corner-br.png" alt="" class="poster-corner poster-corner--br" aria-hidden="true" />
      <div class="poster-top-emblems" aria-hidden="true">
        <img src="/images/ornaments/side-flourish-l.png" alt="" class="poster-flourish-img" />
        <img src="/images/top-emblems.png" alt="" class="poster-emblems-img" />
        <img src="/images/ornaments/side-flourish-r.png" alt="" class="poster-flourish-img" />
      </div>
      <div class="poster-divider-lotus" aria-hidden="true"><img src="/images/ornaments/divider-lotus.png" alt="" /></div>
      <header class="poster-header">
        <div class="poster-header-line1" style="font-size:${size1}px;">${escapeHtml(line1)}</div>
        ${line2 ? `<div class="poster-header-line2" style="font-size:${size2}px;">${escapeHtml(line2)}</div>` : ''}
      </header>
      <div class="poster-divider-table-top" aria-hidden="true"><img src="/images/ornaments/small-lotus.png" alt="" /></div>
      <section class="poster-table">
        ${rowsHtml}
      </section>
      ${contactHtml}
      ${portraitHtml}
      ${bannerHtml}
      <div class="poster-bottom-lotus" aria-hidden="true"><img src="/images/ornaments/bottom-lotus.png" alt="" /></div>
    </div>
  </body>
</html>`;
}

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

    const html = buildPosterHtml(data, baseUrl);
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
