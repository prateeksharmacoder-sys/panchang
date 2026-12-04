import React, { useRef } from 'react';
import { Check, RotateCcw, Save, Upload, User } from 'lucide-react';
import {
  DEFAULT_PANCHANG_DATA,
  type PanchangPosterData,
  type PortraitStyle,
} from '../types/panchang';
import { CollapsibleSection } from './CollapsibleSection';

interface PanditProfileEditorProps {
  data: PanchangPosterData;
  onChange: (patch: Partial<PanchangPosterData>) => void;
  onSaveProfile: () => void;
  profileSavedNotice: boolean;
}

export const PanditProfileEditor: React.FC<PanditProfileEditorProps> = ({
  data,
  onChange,
  onSaveProfile,
  profileSavedNotice,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({ portraitUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleResetPortrait = () => {
    onChange({
      portraitUrl: DEFAULT_PANCHANG_DATA.portraitUrl,
      portraitStyle: 'cutout',
    });
  };

  return (
    <CollapsibleSection
      title="E. Pandit Ji Profile (पंडित जी विवरण)"
      subtitle="नाम, संपर्क सूत्र, सेवा विवरण एवं चित्र"
      icon={<User className="w-4 h-4" />}
      defaultOpen
    >
      <div>
        <label className="block text-base font-medium text-stone-700 mb-1.5">
          Pandit Ji Name (नाम)
        </label>
        <input
          type="text"
          value={data.panditName}
          onChange={(e) => onChange({ panditName: e.target.value })}
          placeholder="आचार्य विष्णु प्रसाद शर्मा"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Phone Number 1 (संपर्क 1)
          </label>
          <input
            type="text"
            value={data.phone1}
            onChange={(e) => onChange({ phone1: e.target.value })}
            placeholder="9873204305"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
        <div>
          <label className="block text-base font-medium text-stone-700 mb-1.5">
            Phone Number 2 (संपर्क 2)
          </label>
          <input
            type="text"
            value={data.phone2}
            onChange={(e) => onChange({ phone2: e.target.value })}
            placeholder="9873204304"
            className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-base font-medium text-stone-700 mb-1.5">
          Services Description (सेवा विवरण)
        </label>
        <textarea
          rows={2}
          value={data.servicesText}
          onChange={(e) => onChange({ servicesText: e.target.value })}
          placeholder="ज्योतिष, कर्मकांड एवं पूजा-पाठ हेतु संपर्क करें।"
          className="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-lg text-stone-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none resize-y"
        />
      </div>

      {/* Portrait Upload & Options */}
      <div className="rounded-lg border border-stone-200 bg-stone-50 p-3 space-y-3">
        <div className="flex items-center gap-3">
          <div className="h-16 w-16 shrink-0 rounded-lg border border-stone-200 bg-white overflow-hidden flex items-center justify-center">
            {data.portraitUrl ? (
              <img
                src={data.portraitUrl}
                alt="Portrait preview"
                className="h-full w-full object-contain"
              />
            ) : (
              <User className="w-6 h-6 text-stone-400" />
            )}
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <p className="text-base font-medium text-stone-700">
              Profile Photograph (पारदर्शी PNG या फ़ोटो अपलोड करें)
            </p>
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-3 py-2 text-base font-semibold text-white hover:bg-rose-700 transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Upload / Change Portrait
              </button>
              <button
                type="button"
                onClick={handleResetPortrait}
                className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-3 py-2 text-base font-medium text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Default
              </button>
              {data.portraitUrl ? (
                <button
                  type="button"
                  onClick={() => onChange({ portraitUrl: '' })}
                  className="inline-flex items-center rounded-md border border-stone-300 bg-white px-3 py-2 text-base font-medium text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Hide
                </button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-stone-200">
          <span className="text-base text-stone-600">Portrait Appearance:</span>
          <div className="inline-flex rounded-md border border-stone-300 bg-white p-0.5">
            {(['cutout', 'circle'] as PortraitStyle[]).map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => onChange({ portraitStyle: style })}
                className={`px-3 py-1.5 text-base font-medium rounded transition-colors cursor-pointer ${
                  data.portraitStyle === style
                    ? 'bg-rose-600 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {style === 'cutout' ? 'Natural Cutout' : 'Circular Frame'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onSaveProfile}
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2.5 text-base font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer"
      >
        {profileSavedNotice ? (
          <>
            <Check className="w-4 h-4" />
            Pandit Ji Profile Saved! (प्रोफ़ाइल सुरक्षित हो गई)
          </>
        ) : (
          <>
            <Save className="w-4 h-4" />
            Save Pandit Ji Profile (प्रोफ़ाइल सेव करें)
          </>
        )}
      </button>
    </CollapsibleSection>
  );
};
