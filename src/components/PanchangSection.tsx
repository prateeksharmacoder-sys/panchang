import React from 'react';
import { Sun } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { CollapsibleSection } from './CollapsibleSection';

interface PanchangSectionProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
}

export const PanchangSection: React.FC<PanchangSectionProps> = ({ data, onChange }) => {
  return (
    <CollapsibleSection
      title="B. Panchang Details"
      subtitle="तिथि, नक्षत्र, योग, करण, राहुकाल, सूर्योदय, सूर्यास्त, चंद्र राशि"
      icon={<Sun className="w-4 h-4" />}
      defaultOpen
    >
      {/* Tithi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Tithi (तिथि)
          </label>
          <input
            type="text"
            value={data.tithi}
            onChange={(e) => onChange({ tithi: e.target.value })}
            placeholder="जैसे: कृष्ण एकादशी"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Tithi Ending Time (समाप्ति समय)
          </label>
          <input
            type="text"
            value={data.tithiEnd}
            onChange={(e) => onChange({ tithiEnd: e.target.value })}
            placeholder="जैसे: रात्रि 11:45 बजे तक"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      {/* Nakshatra */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Nakshatra (नक्षत्र)
          </label>
          <input
            type="text"
            value={data.nakshatra}
            onChange={(e) => onChange({ nakshatra: e.target.value })}
            placeholder="जैसे: हस्त"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Nakshatra Ending Time (समाप्ति समय)
          </label>
          <input
            type="text"
            value={data.nakshatraEnd}
            onChange={(e) => onChange({ nakshatraEnd: e.target.value })}
            placeholder="जैसे: सुबह 10:22 बजे तक"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      {/* Yoga */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Yoga (योग)
          </label>
          <input
            type="text"
            value={data.yoga}
            onChange={(e) => onChange({ yoga: e.target.value })}
            placeholder="जैसे: आयुष्मान"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Yoga Ending Time (समाप्ति समय)
          </label>
          <input
            type="text"
            value={data.yogaEnd}
            onChange={(e) => onChange({ yogaEnd: e.target.value })}
            placeholder="जैसे: सुबह 08:23 बजे तक"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      {/* Karana */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Karana (करण)
          </label>
          <input
            type="text"
            value={data.karana}
            onChange={(e) => onChange({ karana: e.target.value })}
            placeholder="जैसे: बव"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Karana Ending Time (समाप्ति समय)
          </label>
          <input
            type="text"
            value={data.karanaEnd}
            onChange={(e) => onChange({ karanaEnd: e.target.value })}
            placeholder="जैसे: सुबह 11:21 बजे तक"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      {/* Rahu Kaal */}
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-1.5">
          Rahu Kaal (राहुकाल)
        </label>
        <input
          type="text"
          value={data.rahuKaal}
          onChange={(e) => onChange({ rahuKaal: e.target.value })}
          placeholder="जैसे: सुबह 10:53 से दोपहर 12:11 बजे तक"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
      </div>

      {/* Sunrise & Sunset */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Sunrise (सूर्योदय)
          </label>
          <input
            type="text"
            value={data.sunrise}
            onChange={(e) => onChange({ sunrise: e.target.value })}
            placeholder="जैसे: सुबह 06:58 बजे"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Sunset (सूर्यास्त)
          </label>
          <input
            type="text"
            value={data.sunset}
            onChange={(e) => onChange({ sunset: e.target.value })}
            placeholder="जैसे: शाम 05:23 बजे"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      {/* Chandra Rashi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Chandra Rashi (चंद्र राशि)
          </label>
          <input
            type="text"
            value={data.chandraRashi}
            onChange={(e) => onChange({ chandraRashi: e.target.value })}
            placeholder="जैसे: कन्या"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Chandra Rashi Timing (समय - वैकल्पिक)
          </label>
          <input
            type="text"
            value={data.chandraRashiEnd}
            onChange={(e) => onChange({ chandraRashiEnd: e.target.value })}
            placeholder="जैसे: रात्रि 11:02 बजे तक"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>
    </CollapsibleSection>
  );
};
