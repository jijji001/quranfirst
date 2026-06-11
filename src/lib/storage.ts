// Local-first persistent state for Quran First.
import { useEffect, useState, useCallback, useSyncExternalStore } from "react";

export type OnboardingData = {
  dailyGoalMinutes: 5 | 10 | 15 | 30;
  reduceApps: string[];
  customApps: string[];
  completedAt: string;
};

export type StreakState = {
  current: number;
  longest: number;
  lastReadDate: string | null; // YYYY-MM-DD
  todayMinutes: number;
  todayDate: string | null;
  history: { date: string; minutes: number }[];
};

const KEY_ONBOARD = "qf:onboarding";
const KEY_STREAK = "qf:streak";
const KEY_LASTSURAH = "qf:last-surah";
const KEY_THEME = "qf:theme";

const listeners = new Map<string, Set<() => void>>();
function emit(k: string) {
  listeners.get(k)?.forEach((l) => l());
}
function subscribe(k: string, cb: () => void) {
  if (!listeners.has(k)) listeners.set(k, new Set());
  listeners.get(k)!.add(cb);
  return () => listeners.get(k)!.delete(cb);
}

export function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
export function setItem<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  emit(key);
}

export function useLocal<T>(key: string, fallback: T): [T, (v: T | ((prev: T) => T)) => void] {
  const value = useSyncExternalStore(
    (cb) => subscribe(key, cb),
    () => {
      try {
        const raw = localStorage.getItem(key);
        return raw ?? "__null__";
      } catch {
        return "__null__";
      }
    },
    () => "__null__",
  );
  const parsed: T = value === "__null__" || value === null ? fallback : (JSON.parse(value) as T);
  const setter = useCallback(
    (v: T | ((prev: T) => T)) => {
      const next = typeof v === "function" ? (v as (p: T) => T)(parsed) : v;
      setItem(key, next);
    },
    [key, parsed],
  );
  return [parsed, setter];
}

// Onboarding
export function getOnboarding(): OnboardingData | null {
  return getItem<OnboardingData | null>(KEY_ONBOARD, null);
}
export function saveOnboarding(d: OnboardingData) {
  setItem(KEY_ONBOARD, d);
}
export function useOnboarding() {
  return useLocal<OnboardingData | null>(KEY_ONBOARD, null);
}

// Streak
const emptyStreak: StreakState = {
  current: 0,
  longest: 0,
  lastReadDate: null,
  todayMinutes: 0,
  todayDate: null,
  history: [],
};
export function useStreak() {
  return useLocal<StreakState>(KEY_STREAK, emptyStreak);
}
function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}
export function recordReadingMinutes(minutes: number) {
  const s = getItem<StreakState>(KEY_STREAK, emptyStreak);
  const today = todayStr();
  const todayMin = (s.todayDate === today ? s.todayMinutes : 0) + minutes;
  let current = s.current;
  let lastReadDate = s.lastReadDate;
  if (s.lastReadDate !== today) {
    if (s.lastReadDate === yesterdayStr()) current = s.current + 1;
    else if (s.lastReadDate === null) current = 1;
    else current = 1;
    lastReadDate = today;
  }
  const longest = Math.max(s.longest, current);
  const history = [...s.history.filter((h) => h.date !== today), { date: today, minutes: todayMin }].slice(-30);
  setItem<StreakState>(KEY_STREAK, {
    current,
    longest,
    lastReadDate,
    todayMinutes: todayMin,
    todayDate: today,
    history,
  });
}
export function getTodayMinutes(): number {
  const s = getItem<StreakState>(KEY_STREAK, emptyStreak);
  return s.todayDate === todayStr() ? s.todayMinutes : 0;
}

// Last surah
export function useLastSurah() {
  return useLocal<{ surah: number; ayah: number } | null>(KEY_LASTSURAH, null);
}

// Theme
export function useTheme() {
  const [theme, setTheme] = useLocal<"light" | "dark">(KEY_THEME, "light");
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return [theme, setTheme] as const;
}

// SSR-safe hasMounted hook
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
