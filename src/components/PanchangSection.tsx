import React from 'react';
import { Sun } from 'lucide-react';
import type { PanchangPosterData } from '../types/panchang';
import { CollapsibleSection } from './CollapsibleSection';
import { FormInput } from './FormField';

interface PanchangSectionProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
}

const PAIRED_PANCHANG_FIELDS: Array<{
  key: keyof PanchangPosterData;
  endKey: keyof PanchangPosterData;
  label: string;
  endLabel: string;
  placeholder: string;
  endPlaceholder: string;
}> = [
  {
    key: 'tithi',
    endKey: 'tithiEnd',
    label: 'Tithi (तिथि)',
    endLabel: 'Tithi Ending Time (समाप्ति समय)',
    placeholder: 'जैसे: कृष्ण एकादशी',
    endPlaceholder: 'जैसे: रात्रि 11:45 बजे तक',
  },
  {
    key: 'nakshatra',
    endKey: 'nakshatraEnd',
    label: 'Nakshatra (नक्षत्र)',
    endLabel: 'Nakshatra Ending Time (समाप्ति समय)',
    placeholder: 'जैसे: हस्त',
    endPlaceholder: 'जैसे: सुबह 10:22 बजे तक',
  },
  {
    key: 'yoga',
    endKey: 'yogaEnd',
    label: 'Yoga (योग)',
    endLabel: 'Yoga Ending Time (समाप्ति समय)',
    placeholder: 'जैसे: आयुष्मान',
    endPlaceholder: 'जैसे: सुबह 08:23 बजे तक',
  },
  {
    key: 'karana',
    endKey: 'karanaEnd',
    label: 'Karana (करण)',
    endLabel: 'Karana Ending Time (समाप्ति समय)',
    placeholder: 'जैसे: बव',
    endPlaceholder: 'जैसे: सुबह 11:21 बजे तक',
  },
];

export const PanchangSection: React.FC<PanchangSectionProps> = ({ data, onChange }) => {
  return (
    <CollapsibleSection
      title="B. Panchang Details"
      subtitle="तिथि, नक्षत्र, योग, करण, राहुकाल, सूर्योदय, सूर्यास्त, चंद्र राशि"
      icon={<Sun className="w-4 h-4" />}
      defaultOpen
    >
      {PAIRED_PANCHANG_FIELDS.map((f) => (
        <div key={f.key} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormInput
            label={f.label}
            value={String(data[f.key] ?? '')}
            onChange={(val) => onChange({ [f.key]: val })}
            placeholder={f.placeholder}
          />
          <FormInput
            label={f.endLabel}
            value={String(data[f.endKey] ?? '')}
            onChange={(val) => onChange({ [f.endKey]: val })}
            placeholder={f.endPlaceholder}
          />
        </div>
      ))}

      <FormInput
        label="Rahu Kaal (राहुकाल)"
        value={data.rahuKaal}
        onChange={(rahuKaal) => onChange({ rahuKaal })}
        placeholder="जैसे: सुबह 10:53 से दोपहर 12:11 बजे तक"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormInput
          label="Sunrise (सूर्योदय)"
          value={data.sunrise}
          onChange={(sunrise) => onChange({ sunrise })}
          placeholder="जैसे: सुबह 06:58 बजे"
        />
        <FormInput
          label="Sunset (सूर्यास्त)"
          value={data.sunset}
          onChange={(sunset) => onChange({ sunset })}
          placeholder="जैसे: शाम 05:23 बजे"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormInput
          label="Chandra Rashi (चंद्र राशि)"
          value={data.chandraRashi}
          onChange={(chandraRashi) => onChange({ chandraRashi })}
          placeholder="जैसे: कन्या"
        />
        <FormInput
          label="Chandra Rashi Timing (समय - वैकल्पिक)"
          value={data.chandraRashiEnd}
          onChange={(chandraRashiEnd) => onChange({ chandraRashiEnd })}
          placeholder="जैसे: रात्रि 11:02 बजे तक"
        />
      </div>
    </CollapsibleSection>
  );
};
