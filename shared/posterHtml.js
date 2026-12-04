import fs from 'node:fs';
import path from 'node:path';
import {
  buildHeaderLines,
  buildPhoneLine,
  buildPosterRows,
  computeBannerFontSize,
  computeChoghadiyaSizing,
  computeHeaderFontSizes,
  computeValueFontSize,
} from './posterHelpers.js';

let cachedInlineAssets = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadInlineAssets(publicDir) {
  if (cachedInlineAssets && cachedInlineAssets.publicDir === publicDir) {
    return cachedInlineAssets;
  }

  const imageMap = new Map();
  const registerImage = (webPath, relPath) => {
    const abs = path.join(publicDir, relPath);
    if (fs.existsSync(abs)) {
      const ext = path.extname(abs).toLowerCase() === '.jpg' ? 'jpeg' : 'png';
      const b64 = fs.readFileSync(abs).toString('base64');
      imageMap.set(webPath, `data:image/${ext};base64,${b64}`);
    }
  };

  registerImage('/images/pandit-default.png', 'images/pandit-default.png');
  registerImage('/images/top-emblems.png', 'images/top-emblems.png');
  for (const name of [
    'corner-tl.png',
    'corner-tr.png',
    'corner-bl.png',
    'corner-br.png',
    'side-flourish-l.png',
    'side-flourish-r.png',
    'divider-lotus.png',
    'divider-section.png',
    'small-lotus.png',
    'bottom-lotus.png',
    'bg-parchment.png',
  ]) {
    registerImage(`/images/ornaments/${name}`, `images/ornaments/${name}`);
  }

  let fontsCss = '';
  const fontsCssPath = path.join(publicDir, 'fonts', 'fonts.css');
  if (fs.existsSync(fontsCssPath)) {
    fontsCss = fs.readFileSync(fontsCssPath, 'utf8').replace(
      /url\((\/fonts\/([^)]+))\)/g,
      (full, _url, filename) => {
        const fontFile = path.join(publicDir, 'fonts', filename);
        if (!fs.existsSync(fontFile)) return full;
        const mime = filename.endsWith('.woff2') ? 'font/woff2' : 'font/ttf';
        const b64 = fs.readFileSync(fontFile).toString('base64');
        return `url(data:${mime};base64,${b64})`;
      }
    );
  }

  let posterCss = '';
  const posterCssPath = path.join(publicDir, 'poster.css');
  if (fs.existsSync(posterCssPath)) {
    posterCss = fs.readFileSync(posterCssPath, 'utf8').replace(
      /url\(['"]?(\/images\/[^'")]+)['"]?\)/g,
      (full, webPath) => {
        const dataUri = imageMap.get(webPath);
        return dataUri ? `url('${dataUri}')` : full;
      }
    );
  }

  cachedInlineAssets = { publicDir, imageMap, fontsCss, posterCss };
  return cachedInlineAssets;
}

export function buildPosterHtml(data, { baseUrl = '', inlineAssetsDir = '' } = {}) {
  const inline = inlineAssetsDir && fs.existsSync(inlineAssetsDir)
    ? loadInlineAssets(inlineAssetsDir)
    : null;

  const resolveImg = (src) => {
    if (!src) return '';
    if (inline && inline.imageMap.has(src)) {
      return inline.imageMap.get(src);
    }
    return src;
  };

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
          <div class="poster-divider-contact" aria-hidden="true"><img src="${escapeHtml(resolveImg('/images/ornaments/divider-section.png'))}" alt="" /></div>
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
        <img src="${escapeHtml(resolveImg(data.portraitUrl))}" alt="${escapeHtml(panditName || 'पंडित जी')}" />
      </div>`
    : '';

  const bannerHtml = panditName
    ? `<div class="poster-banner">
        <p class="poster-banner-name" style="font-size:${bannerFontSize}px;">${escapeHtml(panditName)}</p>
      </div>`
    : '';

  const stylesHead = inline
    ? `<style>${inline.fontsCss}\n${inline.posterCss}</style>`
    : `${baseUrl ? `<base href="${escapeHtml(baseUrl)}" />` : ''}
       <link rel="stylesheet" href="/fonts/fonts.css" />
       <link rel="stylesheet" href="/poster.css" />`;

  return `<!doctype html>
<html lang="hi">
  <head>
    <meta charset="UTF-8" />
    ${stylesHead}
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
      <img src="${escapeHtml(resolveImg('/images/ornaments/corner-tl.png'))}" alt="" class="poster-corner poster-corner--tl" aria-hidden="true" />
      <img src="${escapeHtml(resolveImg('/images/ornaments/corner-tr.png'))}" alt="" class="poster-corner poster-corner--tr" aria-hidden="true" />
      <img src="${escapeHtml(resolveImg('/images/ornaments/corner-bl.png'))}" alt="" class="poster-corner poster-corner--bl" aria-hidden="true" />
      <img src="${escapeHtml(resolveImg('/images/ornaments/corner-br.png'))}" alt="" class="poster-corner poster-corner--br" aria-hidden="true" />
      <div class="poster-top-emblems" aria-hidden="true">
        <img src="${escapeHtml(resolveImg('/images/ornaments/side-flourish-l.png'))}" alt="" class="poster-flourish-img" />
        <img src="${escapeHtml(resolveImg('/images/top-emblems.png'))}" alt="" class="poster-emblems-img" />
        <img src="${escapeHtml(resolveImg('/images/ornaments/side-flourish-r.png'))}" alt="" class="poster-flourish-img" />
      </div>
      <div class="poster-divider-lotus" aria-hidden="true"><img src="${escapeHtml(resolveImg('/images/ornaments/divider-lotus.png'))}" alt="" /></div>
      <header class="poster-header">
        <div class="poster-header-line1" style="font-size:${size1}px;">${escapeHtml(line1)}</div>
        ${line2 ? `<div class="poster-header-line2" style="font-size:${size2}px;">${escapeHtml(line2)}</div>` : ''}
      </header>
      <div class="poster-divider-table-top" aria-hidden="true"><img src="${escapeHtml(resolveImg('/images/ornaments/small-lotus.png'))}" alt="" /></div>
      <section class="poster-table">
        ${rowsHtml}
      </section>
      ${contactHtml}
      ${portraitHtml}
      ${bannerHtml}
      <div class="poster-bottom-lotus" aria-hidden="true"><img src="${escapeHtml(resolveImg('/images/ornaments/bottom-lotus.png'))}" alt="" /></div>
    </div>
  </body>
</html>`;
}

/**
 * Renders the poster HTML on a Puppeteer Page, waits for fonts/images, and captures a PNG buffer.
 */
export async function renderPosterBuffer(page, data, { scale = 2, baseUrl = '', inlineAssetsDir = '', timeout = 30000 } = {}) {
  const safeScale = scale === 3 ? 3 : scale === 1 ? 1 : 2;
  await page.setViewport({
    width: 1209,
    height: 1475,
    deviceScaleFactor: safeScale,
  });

  const html = buildPosterHtml(data, { baseUrl, inlineAssetsDir });
  await page.setContent(html, { waitUntil: 'networkidle0', timeout });

  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    await Promise.all(
      Array.from(document.images).map(async (img) => {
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
            // Ignore decode errors
          }
        }
      })
    );
  });

  const posterEl = await page.$('.panchang-poster');
  if (!posterEl) {
    throw new Error('Poster root element not found during rendering');
  }

  return Buffer.from(
    await posterEl.screenshot({ type: 'png', omitBackground: false })
  );
}
