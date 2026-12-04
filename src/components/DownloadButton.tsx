import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { buildExportFilename } from '../../shared/posterHelpers.js';

interface DownloadButtonProps {
  data: PanchangPosterData;
  compact?: boolean;
}

async function waitForClientAssets(portraitUrl: string): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  if (portraitUrl) {
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = portraitUrl;
      if (img.complete) resolve();
    });
  }
}

export const DownloadButton: React.FC<DownloadButtonProps> = ({
  data,
  compact = false,
}) => {
  const [downloading, setDownloading] = useState(false);
  const [scale, setScale] = useState<2 | 3>(2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setErrorMsg(null);

    try {
      await waitForClientAssets(data.portraitUrl);

      const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
      const response = await fetch(`${apiBase}/api/generate-poster`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data, scale }),
      });

      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(
          errBody.error || `Server returned status ${response.status}`
        );
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const filename = buildExportFilename(data.gregorianDate);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate PNG poster';
      setErrorMsg(message);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="relative flex items-center gap-1.5">
      {!compact ? (
        <select
          aria-label="Export resolution"
          value={scale}
          onChange={(e) => setScale(Number(e.target.value) as 2 | 3)}
          disabled={downloading}
          className="h-9 rounded-lg border border-stone-300 bg-white px-2 text-xs font-semibold text-stone-700 focus:border-rose-500 outline-none cursor-pointer"
          title="PNG Resolution Scale"
        >
          <option value={2}>2x HD (2418×2950)</option>
          <option value={3}>3x Ultra (3627×4425)</option>
        </select>
      ) : null}

      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#de2e2c] hover:bg-red-700 disabled:opacity-60 text-white font-semibold shadow-sm transition-colors cursor-pointer ${
          compact ? 'px-3 py-2 text-xs' : 'px-4 py-2 text-sm h-9'
        }`}
      >
        {downloading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Generating PNG...</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            <span>Download Poster PNG</span>
          </>
        )}
      </button>

      {errorMsg ? (
        <div
          role="alert"
          className="absolute right-0 top-full mt-2 z-50 w-72 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 shadow-lg"
        >
          <p className="font-semibold mb-1">PNG Export Error</p>
          <p>{errorMsg}</p>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="mt-2 text-[11px] font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      ) : null}
    </div>
  );
};
