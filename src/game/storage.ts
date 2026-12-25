import { PersistedStats, SHIPS, ShipId } from './types';

const STORAGE_KEY = 'penjaga_langit_stats_v1';

const DEFAULT_STATS: PersistedStats = {
  highScore: 0,
  bestWave: 1,
  totalKills: 0,
  soundEnabled: true,
  selectedShip: 'garuda',
  touchArrowsVisible: false,
};

export function loadStats(): PersistedStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATS };
    const parsed = JSON.parse(raw) as Partial<PersistedStats>;
    const shipId = parsed.selectedShip;
    const ship: ShipId = (shipId && SHIPS[shipId]) ? shipId : 'garuda';
    return {
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      bestWave: typeof parsed.bestWave === 'number' ? parsed.bestWave : 1,
      totalKills: typeof parsed.totalKills === 'number' ? parsed.totalKills : 0,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      selectedShip: ship,
      touchArrowsVisible:
        typeof parsed.touchArrowsVisible === 'boolean' ? parsed.touchArrowsVisible : false,
    };
  } catch {
    return { ...DEFAULT_STATS };
  }
}

export function saveStats(stats: PersistedStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Abaikan jika penyimpanan penuh atau diblokir
  }
}
