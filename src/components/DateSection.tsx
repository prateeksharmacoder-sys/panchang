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
import { FormInput } from './FormField';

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
        <FormInput
          label="Gregorian Date (दिनांक)"
          type="date"
          value={data.gregorianDate}
          onChange={handleDateChange}
        />
        <FormInput
          label="Day (वार)"
          list="hindi-days-list"
          value={data.day}
          onChange={(day) => onChange({ day })}
          placeholder="जैसे: गुरुवार"
        />
        <FormInput
          label="Hindu Season (ऋतु)"
          list="hindu-seasons-list"
          value={data.hinduSeason}
          onChange={(hinduSeason) => onChange({ hinduSeason })}
          placeholder="जैसे: हेमन्त ऋतु"
        />
        <FormInput
          label="Hindu Month (हिन्दू मास)"
          list="hindu-months-list"
          value={data.hinduMonth}
          onChange={(hinduMonth) => onChange({ hinduMonth })}
          placeholder="जैसे: मार्गशीर्ष"
        />
        <FormInput
          label="Paksha (पक्ष)"
          list="paksha-list"
          value={data.paksha}
          onChange={(paksha) => onChange({ paksha })}
          placeholder="जैसे: कृष्ण पक्ष"
        />
        <FormInput
          label="Vikram Samvat (विक्रम संवत)"
          value={data.vikramSamvat}
          onChange={(vikramSamvat) => onChange({ vikramSamvat })}
          placeholder="जैसे: 2083"
        />
      </div>

      <datalist id="hindi-days-list">
        {HINDI_DAYS.map((d) => <option key={d} value={d} />)}
      </datalist>
      <datalist id="hindu-seasons-list">
        {HINDU_SEASONS.map((s) => <option key={s} value={s} />)}
      </datalist>
      <datalist id="hindu-months-list">
        {HINDU_MONTHS.map((m) => <option key={m} value={m} />)}
      </datalist>
      <datalist id="paksha-list">
        {PAKSHA_OPTIONS.map((p) => <option key={p} value={p} />)}
      </datalist>
    </CollapsibleSection>
  );
};
