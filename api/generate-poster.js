import path from 'node:path';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';
import { buildExportFilename } from '../shared/posterHelpers.js';
import { renderPosterBuffer } from '../shared/posterHtml.js';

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

    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || '';
    const baseUrl = host ? `${proto}://${host}/` : '';

    browser = await puppeteer.launch({
      args: [...chromium.args, '--disable-gpu', '--font-render-hinting=none'],
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    });

    const page = await browser.newPage();
    const buffer = await renderPosterBuffer(page, data, {
      scale,
      baseUrl,
      inlineAssetsDir: path.join(process.cwd(), 'public'),
      timeout: 25000,
    });

    const filename = buildExportFilename(data.gregorianDate);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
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
