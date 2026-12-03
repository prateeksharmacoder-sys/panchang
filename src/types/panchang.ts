export interface ChoghadiyaEntry {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
}

export type PortraitStyle = 'cutout' | 'circle';

export interface PanchangPosterData {
  // Date & Hindu Calendar
  gregorianDate: string; // YYYY-MM-DD
  day: string;
  hinduSeason: string;
  hinduMonth: string;
  paksha: string;
  vikramSamvat: string;

  // Panchang
  tithi: string;
  tithiEnd: string;
  nakshatra: string;
  nakshatraEnd: string;
  yoga: string;
  yogaEnd: string;
  karana: string;
  karanaEnd: string;
  rahuKaal: string;
  sunrise: string;
  sunset: string;
  chandraRashi: string;
  chandraRashiEnd: string;

  // Choghadiya
  choghadiya: ChoghadiyaEntry[];

  // Special Info
  festivalVrat: string;
  specialMessage: string;

  // Pandit Ji Profile
  panditName: string;
  phone1: string;
  phone2: string;
  servicesText: string;
  portraitUrl: string;
  portraitStyle: PortraitStyle;
}

export interface SavedPosterRecord {
  id: string;
  label: string;
  savedAt: string;
  data: PanchangPosterData;
}

export interface SavedPanditProfile {
  panditName: string;
  phone1: string;
  phone2: string;
  servicesText: string;
  portraitUrl: string;
  portraitStyle: PortraitStyle;
}

export const DEFAULT_PANCHANG_DATA: PanchangPosterData = {
  gregorianDate: '2026-12-03',
  day: 'गुरुवार',
  hinduSeason: 'हेमन्त ऋतु',
  hinduMonth: 'मार्गशीर्ष',
  paksha: 'कृष्ण पक्ष',
  vikramSamvat: '2083',

  tithi: 'कृष्ण एकादशी',
  tithiEnd: 'रात्रि 11:45 बजे तक',
  nakshatra: 'हस्त',
  nakshatraEnd: 'सुबह 10:22 बजे तक',
  yoga: 'आयुष्मान',
  yogaEnd: 'सुबह 08:23 बजे तक',
  karana: 'बव',
  karanaEnd: 'सुबह 11:21 बजे तक',
  rahuKaal: 'सुबह 10:53 से दोपहर 12:11 बजे तक',
  sunrise: 'सुबह 06:58 बजे',
  sunset: 'शाम 05:23 बजे',
  chandraRashi: 'कन्या',
  chandraRashiEnd: 'रात्रि 11:02 बजे तक',

  choghadiya: [
    { id: 'ch-1', name: 'लाभ', startTime: '08:16', endTime: '09:34' },
    { id: 'ch-2', name: 'अमृत', startTime: '09:34', endTime: '10:52' },
    { id: 'ch-3', name: 'शुभ', startTime: '12:11', endTime: '01:29' },
  ],

  festivalVrat: 'उत्पन्ना एकादशी',
  specialMessage: '',

  panditName: 'आचार्य विष्णु प्रसाद शर्मा',
  phone1: '9873204305',
  phone2: '9873204304',
  servicesText: 'ज्योतिष, कर्मकांड एवं पूजा-पाठ हेतु संपर्क करें।',
  portraitUrl: '/images/pandit-default.png',
  portraitStyle: 'cutout',
};
