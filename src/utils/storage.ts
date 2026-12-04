import {
  DEFAULT_PANCHANG_DATA,
  type PanchangPosterData,
  type SavedPanditProfile,
  type SavedPosterRecord,
} from '../types/panchang';
import { formatGregorianDateHindi, getHindiDayFromDate } from '../../shared/posterHelpers.js';

const DRAFT_KEY = 'panchang_current_draft_v1';
const SAVED_LIST_KEY = 'panchang_saved_posters_v1';
const PROFILE_KEY = 'panchang_pandit_profile_v1';

export function loadDraftData(): PanchangPosterData {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) {
      const savedProfile = loadPanditProfile();
      return savedProfile
        ? { ...DEFAULT_PANCHANG_DATA, ...savedProfile }
        : { ...DEFAULT_PANCHANG_DATA };
    }
    const parsed = JSON.parse(raw) as Partial<PanchangPosterData>;
    return {
      ...DEFAULT_PANCHANG_DATA,
      ...parsed,
      choghadiya: Array.isArray(parsed.choghadiya)
        ? parsed.choghadiya
        : DEFAULT_PANCHANG_DATA.choghadiya,
    };
  } catch {
    return { ...DEFAULT_PANCHANG_DATA };
  }
}

export function saveDraftData(data: PanchangPosterData): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadSavedPosters(): SavedPosterRecord[] {
  try {
    const raw = localStorage.getItem(SAVED_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePosterRecord(data: PanchangPosterData): SavedPosterRecord[] {
  const existing = loadSavedPosters();
  const dateLabel = formatGregorianDateHindi(data.gregorianDate) || 'पंचांग';
  const label = data.festivalVrat?.trim()
    ? `${dateLabel} – ${data.festivalVrat.trim()}`
    : dateLabel;

  const newRecord: SavedPosterRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    label,
    savedAt: new Date().toISOString(),
    data: structuredClone(data),
  };

  const updated = [newRecord, ...existing].slice(0, 30);
  try {
    localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors
  }
  return updated;
}

export function deleteSavedPosterRecord(id: string): SavedPosterRecord[] {
  const updated = loadSavedPosters().filter((item) => item.id !== id);
  try {
    localStorage.setItem(SAVED_LIST_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function savePanditProfile(profile: SavedPanditProfile): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function loadPanditProfile(): SavedPanditProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedPanditProfile;
  } catch {
    return null;
  }
}

export function advanceDateByOneDay(isoDate: string): { nextDate: string; nextDayHindi: string } {
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const base = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date();
  base.setDate(base.getDate() + 1);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  const nextDate = `${y}-${m}-${d}`;
  return {
    nextDate,
    nextDayHindi: getHindiDayFromDate(nextDate),
  };
}
