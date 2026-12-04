import React from 'react';
import { Calendar } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import {
  HINDI_DAYS,
  HINDU_MONTHS,
  HINDU_SEASONS,
  PAKSHA_OPTIONS,
  getHindiDayFromDate,
} from '../../shared/posterHelpers.js';
import { CollapsibleSection } from './CollapsibleSection';

interface DateSectionProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
}

export const DateSection: React.FC<DateSectionProps> = ({ data, onChange }) => {
  const handleDateChange = (isoDate: string) => {
    const autoDay = getHindiDayFromDate(isoDate);
    onChange({
      gregorianDate: isoDate,
      ...(autoDay ? { day: autoDay } : {}),
    });
  };

  return (
    <CollapsibleSection
      title="A. Date & Hindu Calendar"
      subtitle="दिनांक, वार, ऋतु, मास, पक्ष एवं विक्रम संवत"
      icon={<Calendar className="w-4 h-4" />}
      defaultOpen
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Gregorian Date (दिनांक)
          </label>
          <input
            type="date"
            value={data.gregorianDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>

        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Day (वार)
          </label>
          <input
            type="text"
            list="hindi-days-list"
            value={data.day}
            onChange={(e) => onChange({ day: e.target.value })}
            placeholder="जैसे: गुरुवार"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
          <datalist id="hindi-days-list">
            {HINDI_DAYS.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Hindu Season (ऋतु)
          </label>
          <input
            type="text"
            list="hindu-seasons-list"
            value={data.hinduSeason}
            onChange={(e) => onChange({ hinduSeason: e.target.value })}
            placeholder="जैसे: हेमन्त ऋतु"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
          <datalist id="hindu-seasons-list">
            {HINDU_SEASONS.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Hindu Month (हिन्दू मास)
          </label>
          <input
            type="text"
            list="hindu-months-list"
            value={data.hinduMonth}
            onChange={(e) => onChange({ hinduMonth: e.target.value })}
            placeholder="जैसे: मार्गशीर्ष"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
          <datalist id="hindu-months-list">
            {HINDU_MONTHS.map((m) => (
              <option key={m} value={m} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Paksha (पक्ष)
          </label>
          <input
            type="text"
            list="paksha-list"
            value={data.paksha}
            onChange={(e) => onChange({ paksha: e.target.value })}
            placeholder="जैसे: कृष्ण पक्ष"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
          <datalist id="paksha-list">
            {PAKSHA_OPTIONS.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </div>

        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Vikram Samvat (विक्रम संवत)
          </label>
          <input
            type="text"
            value={data.vikramSamvat}
            onChange={(e) => onChange({ vikramSamvat: e.target.value })}
            placeholder="जैसे: 2083"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>
    </CollapsibleSection>
  );
};
