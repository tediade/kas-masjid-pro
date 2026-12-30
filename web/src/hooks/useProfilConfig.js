import { useState } from 'react';
import { DEFAULT_PROFILE } from '../data.js';

const STORAGE_KEY = 'kasMasjidProfilConfig';

const stripWib = (t) => (t || '').replace(/\s*WIB/i, '');

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const cfg = JSON.parse(raw);
    if (!cfg || typeof cfg !== 'object') return DEFAULT_PROFILE;
    const prayerTimes = { ...DEFAULT_PROFILE.prayerTimes, ...(cfg.prayerTimes || {}) };
    return {
      ...DEFAULT_PROFILE,
      ...cfg,
      prayerTimes: {
        ...prayerTimes,
        subuh: stripWib(prayerTimes.subuh),
        dzuhur: stripWib(prayerTimes.dzuhur),
        ashar: stripWib(prayerTimes.ashar),
        maghrib: stripWib(prayerTimes.maghrib),
        isya: stripWib(prayerTimes.isya),
      },
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function useProfilConfig() {
  const [profile] = useState(loadProfile);
  return profile;
}
