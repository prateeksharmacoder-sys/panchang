import React from 'react';
import { Sparkles } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { CollapsibleSection } from './CollapsibleSection';

interface SpecialSectionProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
}

export const SpecialSection: React.FC<SpecialSectionProps> = ({ data, onChange }) => {
  return (
    <CollapsibleSection
      title="D. Special Information (विशेष)"
      subtitle="व्रत, पर्व एवं विशेष संदेश"
      icon={<Sparkles className="w-4 h-4" />}
      defaultOpen
    >
      <div>
        <label className="block text-base font-medium text-stone-700 mb-1.5">
          Festival / Vrat (व्रत / पर्व)
        </label>
        <input
          type="text"
          value={data.festivalVrat}
          onChange={(e) => onChange({ festivalVrat: e.target.value })}
          placeholder="जैसे: उत्पन्ना एकादशी"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
      </div>

      <div>
        <label className="block text-base font-medium text-stone-700 mb-1.5">
          Special Message (विशेष संदेश - वैकल्पिक)
        </label>
        <textarea
          rows={2}
          value={data.specialMessage}
          onChange={(e) => onChange({ specialMessage: e.target.value })}
          placeholder="अतिरिक्त संदेश (यदि हो)..."
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none resize-y"
        />
      </div>
    </CollapsibleSection>
  );
};
