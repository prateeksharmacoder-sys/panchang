import path from 'node:path';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { buildExportFilename } from '../shared/posterHelpers.js';
import { buildPosterHtml } from '../shared/posterHtml.js';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '25mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let browser = null;
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const { data, scale } = body || {};
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Missing poster data payload' });
    }

    const safeScale = Number(scale) === 3 ? 3 : Number(scale) === 1 ? 1 : 2;
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || '';
    const baseUrl = host ? `${proto}://${host}/` : '';
    const inlineAssetsDir = path.join(process.cwd(), 'public');

    const executablePath = await chromium.executablePath();
    browser = await puppeteer.launch({
      args: [
        ...chromium.args,
        '--disable-gpu',
        '--font-render-hinting=none',
      ],
      defaultViewport: {
        width: 1209,
        height: 1475,
        deviceScaleFactor: safeScale,
      },
      executablePath,
      headless: chromium.headless,
    });

    const page = await browser.newPage();
    await page.setViewport({
      width: 1209,
      height: 1475,
      deviceScaleFactor: safeScale,
    });

    const html = buildPosterHtml(data, { baseUrl, inlineAssetsDir });
    await page.setContent(html, { waitUntil: 'networkidle0', timeout: 25000 });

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
              // Ignore decode errors
            }
          }
        })
      );
    });

    const posterEl = await page.$('.panchang-poster');
    if (!posterEl) {
      throw new Error('Poster root element not found');
    }

    const buffer = Buffer.from(
      await posterEl.screenshot({ type: 'png', omitBackground: false })
    );

    const filename = buildExportFilename(data.gregorianDate);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}"`
    );
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(buffer);
  } catch (err) {
    console.error('Vercel poster generation failed:', err);
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to generate poster',
    });
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}
