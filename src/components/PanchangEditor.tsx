import React from 'react';
import type { PanchangPosterData } from '../types/panchang';
import { DateSection } from './DateSection';
import { PanchangSection } from './PanchangSection';
import { ChoghadiyaEditor } from './ChoghadiyaEditor';
import { SpecialSection } from './SpecialSection';
import { PanditProfileEditor } from './PanditProfileEditor';

interface PanchangEditorProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
  onSaveProfile: () => void;
  profileSavedNotice: boolean;
}

export const PanchangEditor: React.FC<PanchangEditorProps> = ({
  data,
  onChange,
  onSaveProfile,
  profileSavedNotice,
}) => {
  return (
    <div className="space-y-4 pb-8">
      <DateSection data={data} onChange={onChange} />
      <PanchangSection data={data} onChange={onChange} />
      <ChoghadiyaEditor
        entries={data.choghadiya}
        onChange={(choghadiya) => onChange({ choghadiya })}
      />
      <SpecialSection data={data} onChange={onChange} />
      <PanditProfileEditor
        data={data}
        onChange={onChange}
        onSaveProfile={onSaveProfile}
        profileSavedNotice={profileSavedNotice}
      />
    </div>
  );
};
