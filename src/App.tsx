import React, { useEffect, useRef, useState } from 'react';
import { Edit3, Eye } from 'lucide-react';
import {
  DEFAULT_PANCHANG_DATA,
  type PanchangPosterData,
  type SavedPosterRecord,
} from './types/panchang';
import {
  advanceDateByOneDay,
  deleteSavedPosterRecord,
  loadDraftData,
  loadPanditProfile,
  loadSavedPosters,
  saveDraftData,
  savePanditProfile,
  savePosterRecord,
} from './utils/storage';
import { Header } from './components/Header';
import { PanchangEditor } from './components/PanchangEditor';
import { PosterPreview } from './components/PosterPreview';
import { DownloadButton } from './components/DownloadButton';
import { SavedPostersModal } from './components/SavedPostersModal';

export function App() {
  const [posterData, setPosterData] = useState<PanchangPosterData>(() => {
    const draft = loadDraftData();
    const savedProfile = loadPanditProfile();
    if (savedProfile && !localStorage.getItem('panchang_current_draft_v1')) {
      return { ...draft, ...savedProfile };
    }
    return draft;
  });

  const [savedPosters, setSavedPosters] = useState<SavedPosterRecord[]>(() =>
    loadSavedPosters()
  );
  const [savedModalOpen, setSavedModalOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);
  const statusTimerRef = useRef<number | null>(null);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
    }, 3000);
  };

  // Auto-save every edit to LocalStorage
  useEffect(() => {
    saveDraftData(posterData);
  }, [posterData]);

  const handlePatchData = (patch: Partial<PanchangPosterData>) => {
    setPosterData((prev) => ({ ...prev, ...patch }));
  };

  const handleSavePoster = () => {
    const updated = savePosterRecord(posterData);
    setSavedPosters(updated);
    showStatus('Poster saved');
  };

  const handleLoadPoster = (record: SavedPosterRecord) => {
    setPosterData(record.data);
    setSavedModalOpen(false);
    showStatus(`Loaded: ${record.label}`);
  };

  const handleDeletePoster = (id: string) => {
    const updated = deleteSavedPosterRecord(id);
    setSavedPosters(updated);
  };

  const handleDuplicatePrevDay = () => {
    // Use latest saved poster if available, otherwise duplicate current state and advance +1 day
    const baseData = savedPosters.length > 0 ? savedPosters[0].data : posterData;
    const { nextDate, nextDayHindi } = advanceDateByOneDay(baseData.gregorianDate);
    setPosterData({
      ...structuredClone(baseData),
      gregorianDate: nextDate,
      day: nextDayHindi || baseData.day,
    });
    showStatus(`Prepared next day (${nextDate})`);
  };

  const handleResetForm = () => {
    const savedProfile = loadPanditProfile();
    setPosterData(
      savedProfile
        ? { ...structuredClone(DEFAULT_PANCHANG_DATA), ...savedProfile }
        : structuredClone(DEFAULT_PANCHANG_DATA)
    );
    showStatus('Reset to default template');
  };

  const handleSaveProfile = () => {
    savePanditProfile({
      panditName: posterData.panditName,
      phone1: posterData.phone1,
      phone2: posterData.phone2,
      servicesText: posterData.servicesText,
      portraitUrl: posterData.portraitUrl,
      portraitStyle: posterData.portraitStyle,
    });
    setProfileSavedNotice(true);
    showStatus('Pandit Ji profile saved');
    window.setTimeout(() => setProfileSavedNotice(false), 2500);
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-stone-100">
      <Header
        data={posterData}
        savedCount={savedPosters.length}
        statusMessage={statusMessage}
        onSavePoster={handleSavePoster}
        onOpenSaved={() => setSavedModalOpen(true)}
        onDuplicatePrevDay={handleDuplicatePrevDay}
        onResetForm={handleResetForm}
      />

      {/* Mobile Tabs + Easy Download Bar */}
      <div className="lg:hidden flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-3 py-2 shrink-0">
        <div className="inline-flex rounded-lg bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => setMobileTab('editor')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              mobileTab === 'editor'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-stone-600'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Editor
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-white text-rose-700 shadow-xs'
                : 'text-stone-600'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
        </div>

        <div className="sm:hidden">
          <DownloadButton data={posterData} compact />
        </div>
      </div>

      {/* Main Split Dashboard: 60% Editor / 40% Preview on Desktop */}
      <main className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT PANEL – EDIT PANCHANG (60%) */}
        <section
          className={`${
            mobileTab === 'editor' ? 'flex' : 'hidden'
          } lg:flex flex-col w-full lg:w-[60%] h-full border-r border-stone-200 bg-stone-50 overflow-y-auto panel-scroll p-4`}
          aria-label="Edit Panchang"
        >
          <PanchangEditor
            data={posterData}
            onChange={handlePatchData}
            onSaveProfile={handleSaveProfile}
            profileSavedNotice={profileSavedNotice}
          />
        </section>

        {/* RIGHT PANEL – LIVE POSTER PREVIEW (40%) */}
        <section
          className={`${
            mobileTab === 'preview' ? 'flex' : 'hidden'
          } lg:flex flex-col w-full lg:w-[40%] lg:min-w-[360px] h-full overflow-hidden`}
          aria-label="Live Poster Preview"
        >
          <PosterPreview data={posterData} />
        </section>
      </main>

      <SavedPostersModal
        open={savedModalOpen}
        records={savedPosters}
        onClose={() => setSavedModalOpen(false)}
        onLoad={handleLoadPoster}
        onDelete={handleDeletePoster}
      />
    </div>
  );
}

export default App;
