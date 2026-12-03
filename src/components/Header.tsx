import React from 'react';
import {
  BookmarkPlus,
  CopyPlus,
  FolderOpen,
  RotateCcw,
} from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { DownloadButton } from './DownloadButton';

interface HeaderProps {
  data: PanchangPosterData;
  savedCount: number;
  statusMessage: string | null;
  onSavePoster: () => void;
  onOpenSaved: () => void;
  onDuplicatePrevDay: () => void;
  onResetForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  data,
  savedCount,
  statusMessage,
  onSavePoster,
  onOpenSaved,
  onDuplicatePrevDay,
  onResetForm,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        {/* Brand Title */}
        <div className="flex items-center min-w-0">
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-bold text-stone-900 truncate leading-tight">
             दैनिक पंचांग निर्माता
            </h1>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span></span>
              {statusMessage ? (
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                  {statusMessage}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSavePoster}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            title="Save Poster Data"
          >
            <BookmarkPlus className="w-3.5 h-3.5 text-rose-600" />
            <span className="hidden md:inline">Save Poster</span>
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            title="Load Saved Data"
          >
            <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden md:inline">Saved</span>
            <span className="rounded-full bg-stone-200 px-1.5 py-0.2 text-[10px] font-bold text-stone-700">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onDuplicatePrevDay}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            title="Duplicate Previous Day (+1 Day)"
          >
            <CopyPlus className="w-3.5 h-3.5 text-sky-600" />
            <span className="hidden sm:inline">Duplicate Prev Day</span>
          </button>

          <button
            type="button"
            onClick={onResetForm}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
            title="Reset Form to Reference Defaults"
          >
            <RotateCcw className="w-3.5 h-3.5 text-stone-600" />
            <span className="hidden lg:inline">Reset</span>
          </button>

          <div className="hidden sm:block">
            <DownloadButton data={data} />
          </div>
        </div>
      </div>
    </header>
  );
};
