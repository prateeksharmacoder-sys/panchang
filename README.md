# Daily Panchang Poster Maker – दैनिक पंचांग निर्माता

A web application for creating and exporting daily Hindu Panchang posters in Hindi (Devanagari) with live preview and high-resolution PNG generation via Puppeteer.

## Features

- **Pixel-Accurate Reference Poster Layout (`1209 × 1475`, `0.82:1` aspect ratio)**:
  - Red header with auto-scaling Hindi date, weekday, Hindu season (`ऋतु`), Hindu month, Paksha, and Vikram Samvat.
  - Alternating white & light-pink Panchang table (`तिथि`, `नक्षत्र`, `योग`, `करण`, `राहुकाल`, `सूर्योदय`, `सूर्यास्त`, `चंद्र राशि`, `चौघड़िया`, `विशेष`) with intelligent text wrapping that never overlaps the portrait.
  - Dynamic Choghadiya entries (add/edit/remove rows).
  - Editable Pandit Ji profile (name, phone numbers, services text, transparent PNG or photo upload, cutout or circular frame).
- **Dashboard & Mobile Responsive UI**:
  - Desktop: 60% independently scrollable editor panel + 40% independently scrollable live preview with zoom controls (`Fit`, `50%`, `75%`, `100%`, `+/-`).
  - Mobile: Editor / Preview tabs with quick access to PNG download.
- **Persistence & Productivity**:
  - Automatic LocalStorage draft saving on every edit.
  - Save & load multiple posters (`Save Poster` / `Saved`), `Duplicate Prev Day` (+1 day with automatic Hindi weekday update), `Reset`, and `Save Pandit Ji Profile`.
- **High-Resolution Puppeteer PNG Export**:
  - Renders via Express + Puppeteer using locally hosted Devanagari fonts (`public/fonts/`) at `2x` (`2418 × 2950`) or `3x` (`3627 × 4425`) resolution and downloads as `Panchang_DD_Month_YYYY.png`.

## Prerequisites

- **Node.js** 18+ (tested with Node v22)
- **npm** 9+

## Installation

```bash
npm install
```

## Running the Application

### Option 1: Development Mode (Frontend + Backend together)

Starts Vite dev server (`http://localhost:5173`) and Express/Puppeteer backend (`http://localhost:3001`) concurrently:

```bash
npm run dev
```

### Option 2: Run Frontend and Backend Separately

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

### Option 3: Production Build (Single Server)

```bash
npm run build
npm start
```

Then open `http://localhost:3001` in your browser.

## Deployment

### Docker (Recommended for Render, Railway, Fly.io, VPS)

The included `Dockerfile` installs system Chromium and builds the full-stack bundle:

```bash
docker build -t panchang-poster-maker .
docker run -p 3001:3001 panchang-poster-maker
```

### Vercel

This repository includes serverless API routes in `api/generate-poster.js` and `api/health.js` (using `puppeteer-core` + `@sparticuz/chromium`) and `vercel.json` bundling `public/**` assets, so pushing to Vercel supports both the frontend UI and `/api/generate-poster` PNG export out of the box.

### Render

This repository includes `render.yaml` configured for Docker deployment with `/api/health` health checks. Connect the repository in Render as a Blueprint or Web Service (Docker runtime).

### Environment Variables

See `.env.example`:
- `PORT` (default `3001`)
- `HOST` (default `0.0.0.0`)
- `CORS_ORIGIN` (default `*`)
- `PUPPETEER_EXECUTABLE_PATH` (optional path to Chrome/Chromium)
- `VITE_API_URL` (optional, only needed if hosting frontend and backend on separate domains)

## Project Structure

```text
├── backend/
│   ├── generatePoster.js      # Puppeteer HTML/CSS renderer & PNG capture
│   └── server.js              # Express API (/api/generate-poster, static assets)
├── public/
│   ├── fonts/                 # Locally hosted Noto Sans Devanagari & Mukta fonts
│   ├── images/                # Default transparent Pandit Ji portrait
│   └── poster.css             # Standalone poster stylesheet shared by preview & export
├── shared/
│   └── posterHelpers.js       # Shared formatting, auto-sizing, and row builder logic
└── src/
    ├── components/
    │   ├── ChoghadiyaEditor.tsx
    │   ├── CollapsibleSection.tsx
    │   ├── DateSection.tsx
    │   ├── DownloadButton.tsx
    │   ├── Header.tsx
    │   ├── PanchangEditor.tsx
    │   ├── PanchangSection.tsx
    │   ├── PanditProfileEditor.tsx
    │   ├── PosterPreview.tsx
    │   ├── PosterTemplate.tsx
    │   ├── SavedPostersModal.tsx
    │   └── SpecialSection.tsx
    ├── types/panchang.ts
    ├── utils/storage.ts
    ├── App.tsx
    └── main.tsx
```
