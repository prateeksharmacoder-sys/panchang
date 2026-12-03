import React from 'react';
import { FolderOpen, Trash2, X } from 'lucide-react';
import type { SavedPosterRecord } from '../types/panchang';

interface SavedPostersModalProps {
  open: boolean;
  records: SavedPosterRecord[];
  onClose: () => void;
  onLoad: (record: SavedPosterRecord) => void;
  onDelete: (id: string) => void;
}

export const SavedPostersModal: React.FC<SavedPostersModalProps> = ({
  open,
  records,
  onClose,
  onLoad,
  onDelete,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Panchang Posters"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-stone-200 overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5 bg-stone-50">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-4 h-4 text-rose-600" />
            <h2 className="text-sm font-bold text-stone-900">
              Saved Panchang Posters ({records.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-stone-500 hover:bg-stone-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-2.5">
          {records.length === 0 ? (
            <div className="py-10 text-center text-sm text-stone-500">
              कोई सुरक्षित पंचांग पोस्टर नहीं है। ऊपर “Save Poster” बटन से वर्तमान पोस्टर सहेजें।
            </div>
          ) : (
            records.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 p-3 hover:border-rose-300 hover:bg-rose-50/40 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900 truncate">
                    {rec.label}
                  </p>
                  <p className="text-xs text-stone-500">
                    {rec.data.hinduMonth} {rec.data.paksha} • Saved{' '}
                    {new Date(rec.savedAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoad(rec)}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(rec.id)}
                    title="Delete"
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
