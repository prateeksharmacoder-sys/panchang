import React from 'react';
import { Clock, Plus, Trash2 } from 'lucide-react';
import type { ChoghadiyaEntry } from '../types/panchang';
import { CHOGHADIYA_NAMES } from '../../shared/posterHelpers.js';
import { CollapsibleSection } from './CollapsibleSection';

interface ChoghadiyaEditorProps {
  entries: ChoghadiyaEntry[];
  onChange: (entries: ChoghadiyaEntry[]) => void;
}

export const ChoghadiyaEditor: React.FC<ChoghadiyaEditorProps> = ({
  entries,
  onChange,
}) => {
  const handleItemChange = (
    id: string,
    field: keyof ChoghadiyaEntry,
    value: string
  ) => {
    onChange(
      entries.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAdd = () => {
    const newEntry: ChoghadiyaEntry = {
      id: `ch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: 'शुभ',
      startTime: '',
      endTime: '',
    };
    onChange([...entries, newEntry]);
  };

  const handleDelete = (id: string) => {
    onChange(entries.filter((item) => item.id !== id));
  };

  return (
    <CollapsibleSection
      title="C. Choghadiya (चौघड़िया)"
      subtitle={`${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`}
      icon={<Clock className="w-4 h-4" />}
      defaultOpen
    >
      <datalist id="choghadiya-names-list">
        {CHOGHADIYA_NAMES.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>

      <div className="space-y-2.5">
        {entries.length === 0 ? (
          <p className="text-xs text-stone-500 italic py-2">
            कोई चौघड़िया नहीं जोड़ा गया है। नीचे बटन से नया चौघड़िया जोड़ें।
          </p>
        ) : null}

        {entries.map((entry, idx) => (
          <div
            key={entry.id}
            className="grid grid-cols-12 gap-2 items-end rounded-lg border border-stone-200 bg-stone-50/70 p-2.5"
          >
            <div className="col-span-4">
              <label className="block text-[11px] font-medium text-stone-600 mb-1">
                नाम #{idx + 1}
              </label>
              <input
                type="text"
                list="choghadiya-names-list"
                value={entry.name}
                onChange={(e) => handleItemChange(entry.id, 'name', e.target.value)}
                placeholder="लाभ"
                className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
              />
            </div>

            <div className="col-span-3">
              <label className="block text-[11px] font-medium text-stone-600 mb-1">
                प्रारंभ (Start)
              </label>
              <input
                type="text"
                value={entry.startTime}
                onChange={(e) =>
                  handleItemChange(entry.id, 'startTime', e.target.value)
                }
                placeholder="08:16"
                className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
              />
            </div>

            <div className="col-span-3">
              <label className="block text-[11px] font-medium text-stone-600 mb-1">
                समाप्ति (End)
              </label>
              <input
                type="text"
                value={entry.endTime}
                onChange={(e) =>
                  handleItemChange(entry.id, 'endTime', e.target.value)
                }
                placeholder="09:34"
                className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-sm text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
              />
            </div>

            <div className="col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => handleDelete(entry.id)}
                title="चौघड़िया हटाएं"
                aria-label="Delete Choghadiya"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-md border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-rose-300 bg-rose-50/50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100/70 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Add Another Choghadiya (चौघड़िया जोड़ें)
      </button>
    </CollapsibleSection>
  );
};
