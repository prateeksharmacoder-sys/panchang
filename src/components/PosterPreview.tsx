import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { PosterTemplate } from './PosterTemplate';

interface PosterPreviewProps {
  data: PanchangPosterData;
}

const POSTER_WIDTH = 1209;
const POSTER_HEIGHT = 1475;

export const PosterPreview: React.FC<PosterPreviewProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState(0.5);
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');

  useEffect(() => {
    const updateFitScale = () => {
      const el = containerRef.current;
      if (!el) return;
      const availWidth = Math.max(240, el.clientWidth - 36);
      const availHeight = Math.max(300, el.clientHeight - 80);
      const scaleW = availWidth / POSTER_WIDTH;
      const scaleH = availHeight / POSTER_HEIGHT;
      const computed = Math.max(0.2, Math.min(1, Math.min(scaleW, scaleH)));
      setFitScale(computed);
    };

    updateFitScale();
    const observer = new ResizeObserver(updateFitScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', updateFitScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateFitScale);
    };
  }, []);

  const activeScale = zoomMode === 'fit' ? fitScale : zoomMode;
  const scaledWidth = Math.round(POSTER_WIDTH * activeScale);
  const scaledHeight = Math.round(POSTER_HEIGHT * activeScale);

  const handleZoomIn = () => {
    const base = zoomMode === 'fit' ? fitScale : zoomMode;
    setZoomMode(Math.min(1.25, Math.round((base + 0.1) * 100) / 100));
  };

  const handleZoomOut = () => {
    const base = zoomMode === 'fit' ? fitScale : zoomMode;
    setZoomMode(Math.max(0.2, Math.round((base - 0.1) * 100) / 100));
  };

  return (
    <div ref={containerRef} className="flex flex-col h-full w-full">
      {/* Zoom Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-white/90 backdrop-blur border-b border-stone-200 shrink-0">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-semibold text-stone-700">
            Live Poster Preview (1209 × 1475 px)
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleZoomOut}
            title="Zoom Out"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="min-w-12 text-center text-xs font-semibold text-stone-700 tabular-nums">
            {Math.round(activeScale * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            title="Zoom In"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-stone-300 bg-white text-stone-700 hover:bg-stone-100 cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setZoomMode('fit')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border transition-colors cursor-pointer ${
              zoomMode === 'fit'
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
            }`}
          >
            <Maximize2 className="w-3 h-3" />
            Fit
          </button>

          {[0.5, 0.75, 1].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setZoomMode(preset)}
              className={`hidden sm:inline-flex items-center rounded-md px-2 py-1 text-xs font-medium border transition-colors cursor-pointer ${
                zoomMode === preset
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
              }`}
            >
              {Math.round(preset * 100)}%
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Poster Stage */}
      <div className="flex-1 overflow-auto panel-scroll p-4 sm:p-6 flex items-start justify-center bg-stone-200/70">
        <div
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            position: 'relative',
            flexShrink: 0,
          }}
          className="shadow-2xl ring-1 ring-black/10 bg-white"
        >
          <div
            style={{
              width: `${POSTER_WIDTH}px`,
              height: `${POSTER_HEIGHT}px`,
              transform: `scale(${activeScale})`,
              transformOrigin: 'top left',
            }}
          >
            <PosterTemplate data={data} id="live-poster-template" />
          </div>
        </div>
      </div>
    </div>
  );
};
