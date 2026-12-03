import type { PanchangPosterData } from '../src/types/panchang';

export const HINDI_MONTHS: string[];
export const ENGLISH_MONTHS: string[];
export const HINDI_DAYS: string[];
export const HINDU_SEASONS: string[];
export const HINDU_MONTHS: string[];
export const PAKSHA_OPTIONS: string[];
export const CHOGHADIYA_NAMES: string[];

export interface PosterRow {
  key: string;
  label: string;
  value?: string;
  lines?: string[];
  rowType: 'standard' | 'choghadiya' | 'special';
  variant: 'white' | 'pink';
  protectedZone: false | 'rashi' | 'choghadiya' | 'special';
}

export function formatGregorianDateHindi(isoDate: string): string;
export function getHindiDayFromDate(isoDate: string): string;
export function buildExportFilename(isoDate: string): string;
export function combineValueWithEnd(value: string, endTime: string): string;
export function buildHeaderLines(data: PanchangPosterData): { line1: string; line2: string };
export function buildSpecialText(data: PanchangPosterData): string;
export function buildPhoneLine(data: PanchangPosterData): string;
export function computeHeaderFontSizes(line1: string, line2: string): { size1: number; size2: number };
export function computeBannerFontSize(name: string): number;
export function computeValueFontSize(text: string, isProtectedZone: boolean): number;
export function computeChoghadiyaSizing(count: number): { fontSize: number; lineHeight: number };
export function buildPosterRows(data: PanchangPosterData): PosterRow[];
