import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { buildExportFilename } from '../shared/posterHelpers.js';
import { closeBrowser, generatePosterPng } from './generatePoster.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT || 3001);
const HOST = process.env.HOST || '0.0.0.0';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

const app = express();
app.set('trust proxy', 1);
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '25mb' }));

// Serve local fonts, default portrait, and shared poster.css
app.use(express.static(PUBLIC_DIR));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'panchang-poster-backend' });
});

app.post('/api/generate-poster', async (req, res) => {
  try {
    const { data, scale } = req.body || {};
    if (!data || typeof data !== 'object') {
      return res.status(400).json({ error: 'Missing poster data payload' });
    }

    const baseUrl = `http://127.0.0.1:${PORT}/`;
    const pngBuffer = await generatePosterPng(data, {
      scale: Number(scale) === 3 ? 3 : Number(scale) === 1 ? 1 : 2,
      baseUrl,
    });

    const filename = buildExportFilename(data.gregorianDate);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${filename}"`
    );
    res.setHeader('Cache-Control', 'no-store');
    res.send(pngBuffer);
  } catch (err) {
    console.error('Poster generation failed:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to generate poster',
    });
  }
});

// Serve built frontend in production if dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const server = app.listen(PORT, HOST, () => {
  console.log(`Panchang Poster server listening on http://${HOST}:${PORT}`);
});

async function shutdown() {
  await closeBrowser();
  server.close(() => process.exit(0));
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
