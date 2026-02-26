export type ThemePalette = {
  bgLight: string;
  bgBase: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
};

export type DayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';

// Index matches Date.getDay(): 0=Sun, 1=Mon, ..., 6=Sat
export const DAY_KEYS: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export const THEMES: Record<DayKey, ThemePalette> = {
  sun: {
    bgLight: 'hsl(10, 30%, 94%)',
    bgBase: 'hsl(10, 30%, 88%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(205, 92, 79, 0.12)',
    accent: 'hsl(10, 55%, 58%)',
    textPrimary: 'hsl(10, 20%, 18%)',
    textSecondary: 'hsl(10, 10%, 42%)',
  },
  mon: {
    bgLight: 'hsl(220, 25%, 94%)',
    bgBase: 'hsl(220, 25%, 88%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(79, 107, 176, 0.12)',
    accent: 'hsl(220, 50%, 55%)',
    textPrimary: 'hsl(220, 20%, 15%)',
    textSecondary: 'hsl(220, 10%, 40%)',
  },
  tue: {
    bgLight: 'hsl(145, 22%, 93%)',
    bgBase: 'hsl(145, 22%, 87%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(62, 150, 100, 0.12)',
    accent: 'hsl(145, 45%, 48%)',
    textPrimary: 'hsl(145, 20%, 14%)',
    textSecondary: 'hsl(145, 10%, 38%)',
  },
  wed: {
    bgLight: 'hsl(270, 20%, 94%)',
    bgBase: 'hsl(270, 20%, 88%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(130, 95, 180, 0.12)',
    accent: 'hsl(270, 45%, 58%)',
    textPrimary: 'hsl(270, 18%, 16%)',
    textSecondary: 'hsl(270, 8%, 40%)',
  },
  thu: {
    bgLight: 'hsl(40, 35%, 94%)',
    bgBase: 'hsl(40, 35%, 88%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(190, 145, 60, 0.12)',
    accent: 'hsl(40, 65%, 52%)',
    textPrimary: 'hsl(40, 20%, 16%)',
    textSecondary: 'hsl(40, 10%, 40%)',
  },
  fri: {
    bgLight: 'hsl(340, 28%, 94%)',
    bgBase: 'hsl(340, 28%, 88%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(190, 80, 115, 0.12)',
    accent: 'hsl(340, 55%, 58%)',
    textPrimary: 'hsl(340, 18%, 16%)',
    textSecondary: 'hsl(340, 8%, 40%)',
  },
  sat: {
    bgLight: 'hsl(190, 28%, 93%)',
    bgBase: 'hsl(190, 28%, 87%)',
    cardBg: 'rgba(255,255,255,0.55)',
    cardBorder: 'rgba(45, 155, 175, 0.12)',
    accent: 'hsl(190, 55%, 45%)',
    textPrimary: 'hsl(190, 20%, 14%)',
    textSecondary: 'hsl(190, 10%, 38%)',
  },
};
