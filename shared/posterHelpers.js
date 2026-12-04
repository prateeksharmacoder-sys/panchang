export const HINDI_MONTHS = [
  'जनवरी',
  'फरवरी',
  'मार्च',
  'अप्रैल',
  'मई',
  'जून',
  'जुलाई',
  'अगस्त',
  'सितम्बर',
  'अक्टूबर',
  'नवम्बर',
  'दिसम्बर',
];

export const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const HINDI_DAYS = [
  'रविवार',
  'सोमवार',
  'मंगलवार',
  'बुधवार',
  'गुरुवार',
  'शुक्रवार',
  'शनिवार',
];

export const HINDU_SEASONS = [
  'वसन्त ऋतु',
  'ग्रीष्म ऋतु',
  'वर्षा ऋतु',
  'शरद ऋतु',
  'हेमन्त ऋतु',
  'शिशिर ऋतु',
];

export const HINDU_MONTHS = [
  'चैत्र',
  'वैशाख',
  'ज्येष्ठ',
  'आषाढ़',
  'श्रावण',
  'भाद्रपद',
  'आश्विन',
  'कार्तिक',
  'मार्गशीर्ष',
  'पौष',
  'माघ',
  'फाल्गुन',
];

export const PAKSHA_OPTIONS = ['कृष्ण पक्ष', 'शुक्ल पक्ष'];

export const CHOGHADIYA_NAMES = [
  'लाभ',
  'अमृत',
  'शुभ',
  'चर',
  'उद्वेग',
  'रोग',
  'काल',
];

/**
 * Formats YYYY-MM-DD into Hindi date string like "03 दिसम्बर 2026".
 */
export function formatGregorianDateHindi(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, year, monthStr, dayStr] = match;
  const monthIdx = parseInt(monthStr, 10) - 1;
  const monthName = HINDI_MONTHS[monthIdx] || monthStr;
  return `${dayStr} ${monthName} ${year}`;
}

/**
 * Computes Hindi weekday name from YYYY-MM-DD.
 */
export function getHindiDayFromDate(isoDate) {
  if (!isoDate) return '';
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return '';
  const [, y, m, d] = match;
  const dt = new Date(Number(y), Number(m) - 1, Number(d));
  if (Number.isNaN(dt.getTime())) return '';
  return HINDI_DAYS[dt.getDay()] || '';
}

/**
 * Generates export filename: Panchang_DD_Month_YYYY.png
 */
export function buildExportFilename(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') {
    return 'Panchang_Poster.png';
  }
  const match = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return 'Panchang_Poster.png';
  const [, year, monthStr, dayStr] = match;
  const monthIdx = parseInt(monthStr, 10) - 1;
  const monthName = ENGLISH_MONTHS[monthIdx] || monthStr;
  return `Panchang_${dayStr}_${monthName}_${year}.png`;
}

/**
 * Combines a Panchang element and optional ending time cleanly.
 */
export function combineValueWithEnd(value, endTime) {
  const v = (value || '').trim();
  const e = (endTime || '').trim();
  if (!v && !e) return '';
  if (v && e) {
    // Avoid double parentheses if user already wrapped it
    const wrapped = e.startsWith('(') && e.endsWith(')') ? e : `(${e})`;
    return `${v} ${wrapped}`;
  }
  return v || e;
}

/**
 * Builds the 2 header lines matching the reference poster.
 */
export function buildHeaderLines(data) {
  const dateHindi = formatGregorianDateHindi(data.gregorianDate);
  const day = (data.day || '').trim();
  const datePart = [dateHindi, day].filter(Boolean).join(', ');
  const line1 = datePart ? `पंचांग – ${datePart}` : 'पंचांग';

  const season = (data.hinduSeason || '').trim();
  const monthPaksha = [(data.hinduMonth || '').trim(), (data.paksha || '').trim()]
    .filter(Boolean)
    .join(' ');
  const samvat = (data.vikramSamvat || '').trim();
  const samvatPart = samvat ? `(विक्रम संवत ${samvat})` : '';
  const leftMeta = [season, monthPaksha].filter(Boolean).join(', ');
  const line2 = [leftMeta, samvatPart].filter(Boolean).join(' ');

  return { line1, line2 };
}

/**
 * Builds special information display text.
 */
export function buildSpecialText(data) {
  const fest = (data.festivalVrat || '').trim();
  const msg = (data.specialMessage || '').trim();
  if (fest && msg) return `${fest} — ${msg}`;
  return fest || msg;
}

/**
 * Builds contact phones string.
 */
export function buildPhoneLine(data) {
  const phones = [(data.phone1 || '').trim(), (data.phone2 || '').trim()].filter(Boolean);
  if (phones.length === 0) return '';
  return `संपर्क सूत्र: ${phones.join(', ')}`;
}

/**
 * Adaptive font sizes so long text never overflows or breaks layout.
 */
export function computeHeaderFontSizes(line1, line2) {
  const len1 = (line1 || '').length;
  const len2 = (line2 || '').length;
  const size1 = len1 <= 34 ? 55 : Math.max(32, Math.floor((55 * 34) / len1));
  const size2 = len2 <= 46 ? 45 : Math.max(28, Math.floor((45 * 46) / len2));
  return { size1, size2 };
}

export function computeBannerFontSize(name) {
  const len = (name || '').trim().length;
  if (len <= 25) return 40;
  return Math.max(24, Math.floor((40 * 25) / len));
}

export function computeValueFontSize(text, isProtectedZone) {
  const len = (text || '').trim().length;
  if (!isProtectedZone) {
    if (len <= 34) return 38;
    if (len <= 44) return 33;
    return 28;
  }
  // Rows overlapping horizontally with portrait need tighter wrapping
  if (len <= 22) return 38;
  if (len <= 34) return 32;
  return 27;
}

export function computeChoghadiyaSizing(count) {
  if (count <= 3) return { fontSize: 38, lineHeight: 1.32 };
  if (count === 4) return { fontSize: 31, lineHeight: 1.24 };
  return { fontSize: 26, lineHeight: 1.18 };
}

/**
 * Builds the ordered list of Panchang rows for rendering.
 */
export function buildPosterRows(data) {
  const choghadiyaList = Array.isArray(data.choghadiya) ? data.choghadiya : [];
  const choghadiyaLines = choghadiyaList
    .map((item) => {
      const name = (item?.name || '').trim();
      const start = (item?.startTime || '').trim();
      const end = (item?.endTime || '').trim();
      if (!name && !start && !end) return '';
      const timeRange = [start, end].filter(Boolean).join(' – ');
      if (name && timeRange) return `${name}: ${timeRange}`;
      return name || timeRange;
    })
    .filter(Boolean);

  return [
    {
      key: 'tithi',
      label: 'तिथि-',
      value: combineValueWithEnd(data.tithi, data.tithiEnd),
      rowType: 'standard',
      variant: 'white',
      protectedZone: false,
    },
    {
      key: 'nakshatra',
      label: 'नक्षत्र-',
      value: combineValueWithEnd(data.nakshatra, data.nakshatraEnd),
      rowType: 'standard',
      variant: 'pink',
      protectedZone: false,
    },
    {
      key: 'yoga',
      label: 'योग-',
      value: combineValueWithEnd(data.yoga, data.yogaEnd),
      rowType: 'standard',
      variant: 'white',
      protectedZone: false,
    },
    {
      key: 'karana',
      label: 'करण-',
      value: combineValueWithEnd(data.karana, data.karanaEnd),
      rowType: 'standard',
      variant: 'pink',
      protectedZone: false,
    },
    {
      key: 'rahuKaal',
      label: 'राहुकाल-',
      value: (data.rahuKaal || '').trim(),
      rowType: 'standard',
      variant: 'white',
      protectedZone: false,
    },
    {
      key: 'sunrise',
      label: 'सूर्योदय-',
      value: (data.sunrise || '').trim(),
      rowType: 'standard',
      variant: 'pink',
      protectedZone: false,
    },
    {
      key: 'sunset',
      label: 'सूर्यास्त-',
      value: (data.sunset || '').trim(),
      rowType: 'standard',
      variant: 'white',
      protectedZone: false,
    },
    {
      key: 'chandraRashi',
      label: 'चंद्र राशि-',
      value: combineValueWithEnd(data.chandraRashi, data.chandraRashiEnd),
      rowType: 'standard',
      variant: 'pink',
      protectedZone: 'rashi',
    },
    {
      key: 'choghadiya',
      label: 'चौघड़िया-',
      lines: choghadiyaLines,
      rowType: 'choghadiya',
      variant: 'white',
      protectedZone: 'choghadiya',
    },
    {
      key: 'special',
      label: 'विशेष-',
      value: buildSpecialText(data),
      rowType: 'special',
      variant: 'pink',
      protectedZone: 'special',
    },
  ];
}
