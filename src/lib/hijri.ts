// Lightweight Hijri date helpers using Intl with islamic-umalqura calendar.

export const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi al-Awwal", "Rabi ath-Thani",
  "Jumada al-Awwal", "Jumada ath-Thaniyah", "Rajab", "Sha'ban",
  "Ramadan", "Shawwal", "Dhul-Qi'dah", "Dhul-Hijjah",
];

export type HijriDate = { day: number; month: number; year: number; monthName: string };

export function toHijri(date: Date = new Date()): HijriDate {
  const fmt = new Intl.DateTimeFormat("en-TN-u-ca-islamic-umalqura", {
    day: "numeric", month: "numeric", year: "numeric",
  });
  const parts = fmt.formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const month = get("month");
  return { day: get("day"), month, year: get("year"), monthName: HIJRI_MONTHS[month - 1] ?? "" };
}

export function daysUntil(target: Date): number {
  const ms = target.getTime() - Date.now();
  return Math.ceil(ms / 86400000);
}

// Approximate Hijri → Gregorian using Um al-Qura formula via Intl probing.
// We binary-search for the first Gregorian date that matches a target Hijri d/m/y.
export function hijriToGregorian(hYear: number, hMonth: number, hDay: number): Date {
  // approximate seed
  const approxJD = Math.floor((hYear - 1) * 354.367 + (hMonth - 1) * 29.53 + hDay);
  const seed = new Date(Date.UTC(622, 6, 16) + approxJD * 86400000);
  // search ±15 days
  for (let i = -20; i <= 20; i++) {
    const candidate = new Date(seed.getTime() + i * 86400000);
    const h = toHijri(candidate);
    if (h.year === hYear && h.month === hMonth && h.day === hDay) return candidate;
  }
  return seed;
}

export function nextHijri(month: number, day: number): Date {
  const now = toHijri();
  let year = now.year;
  if (now.month > month || (now.month === month && now.day > day)) year++;
  return hijriToGregorian(year, month, day);
}

export type IslamicEvent = { name: string; month: number; day: number; note?: string };

export const ISLAMIC_EVENTS: IslamicEvent[] = [
  { name: "Islamic New Year", month: 1, day: 1 },
  { name: "Day of Ashura", month: 1, day: 10, note: "Recommended fast" },
  { name: "Mawlid (debated)", month: 3, day: 12 },
  { name: "Isra & Mi'raj (commemorated)", month: 7, day: 27 },
  { name: "1st of Ramadan", month: 9, day: 1, note: "Fasting begins" },
  { name: "Laylat al-Qadr (likely)", month: 9, day: 27, note: "Odd nights of last 10" },
  { name: "Eid al-Fitr", month: 10, day: 1 },
  { name: "Day of Arafah", month: 12, day: 9, note: "Recommended fast" },
  { name: "Eid al-Adha", month: 12, day: 10 },
];

export function isWhiteDay(h: HijriDate): boolean {
  return h.day === 13 || h.day === 14 || h.day === 15;
}

export function isMondayOrThursday(d: Date = new Date()): boolean {
  const dow = d.getDay();
  return dow === 1 || dow === 4;
}
