import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Heart,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { GameCanvas, GameCanvasHandle } from './components/GameCanvas';
import { ShipEmblem } from './components/ShipEmblem';
import { soundEngine } from './game/sound';
import { loadStats, saveStats } from './game/storage';
import {
  GameScreen,
  HudSnapshot,
  PersistedStats,
  SHIPS,
  ShipId,
  UPGRADE_CATALOG,
  UpgradeId,
  UpgradeOption,
} from './game/types';

const INITIAL_HUD: HudSnapshot = {
  score: 0,
  wave: 1,
  hp: 4,
  maxHp: 4,
  kills: 0,
  waveProgress: 0,
  shieldActiveTime: 0,
  shieldCooldownRemaining: 0,
  shieldCooldownMax: 12,
  novaCooldownRemaining: 0,
  novaCooldownMax: 16,
  overdriveTime: 0,
  bossName: null,
  bossHp: 0,
  bossMaxHp: 0,
  activeUpgrades: {},
};

function formatScore(val: number): string {
  return val.toLocaleString('id-ID');
}

function pickThreeUpgrades(activeUpgrades: Record<string, number>): UpgradeOption[] {
  const multishotCount = activeUpgrades.multishot || 0;
  const droneCount = activeUpgrades.drone || 0;
  const pool = UPGRADE_CATALOG.filter((u) => {
    if (u.id === 'multishot' && multishotCount >= 4) return false;
    if (u.id === 'drone' && droneCount >= 4) return false;
    return true;
  });
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export default function App() {
  const canvasRef = useRef<GameCanvasHandle | null>(null);

  const [stats, setStats] = useState<PersistedStats>(() => loadStats());
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);
  const [upgradeChoices, setUpgradeChoices] = useState<UpgradeOption[]>([]);
  const [clearedWave, setClearedWave] = useState<number>(1);
  const [showGuide, setShowGuide] = useState<boolean>(false);
  const [isNewRecord, setIsNewRecord] = useState<boolean>(false);

  useEffect(() => {
    soundEngine.setEnabled(stats.soundEnabled);
    saveStats(stats);
  }, [stats]);

  const selectedShipConfig = SHIPS[stats.selectedShip];

  const handleToggleSound = useCallback(() => {
    soundEngine.unlock();
    setStats((prev) => {
      const nextEnabled = !prev.soundEnabled;
      soundEngine.setEnabled(nextEnabled);
      if (nextEnabled) {
        soundEngine.playClick();
      }
      return { ...prev, soundEnabled: nextEnabled };
    });
  }, []);

  const handleToggleTouchArrows = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playClick();
    setStats((prev) => ({ ...prev, touchArrowsVisible: !prev.touchArrowsVisible }));
  }, []);

  const handleSelectShip = useCallback((shipId: ShipId) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setStats((prev) => ({ ...prev, selectedShip: shipId }));
  }, []);

  const handleStartGame = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playClick();
    setIsNewRecord(false);
    setShowGuide(false);
    setScreen('PLAYING');
    canvasRef.current?.startNewGame(stats.selectedShip);
  }, [stats.selectedShip]);

  const handlePause = useCallback(() => {
    if (screen !== 'PLAYING') return;
    soundEngine.playClick();
    canvasRef.current?.setPaused(true);
    setScreen('PAUSED');
  }, [screen]);

  const handleResume = useCallback(() => {
    if (screen !== 'PAUSED') return;
    soundEngine.playClick();
    canvasRef.current?.setPaused(false);
    setScreen('PLAYING');
  }, [screen]);

  const handleBackToMenu = useCallback(() => {
    soundEngine.playClick();
    canvasRef.current?.setRunning(false);
    canvasRef.current?.setPaused(false);
    setScreen('TITLE_MENU');
  }, []);

  const handleWaveClear = useCallback((waveNumber: number) => {
    setClearedWave(waveNumber);
    setUpgradeChoices((prev) => {
      void prev;
      return pickThreeUpgrades(hud.activeUpgrades);
    });
    setScreen('WAVE_UPGRADE');
  }, [hud.activeUpgrades]);

  const handlePickUpgrade = useCallback((id: UpgradeId) => {
    soundEngine.playClick();
    canvasRef.current?.applyUpgrade(id);
    setScreen('PLAYING');
  }, []);

  const handleGameOver = useCallback(
    (finalHud: HudSnapshot) => {
      setHud(finalHud);
      setStats((prev) => {
        const beatRecord = finalHud.score > prev.highScore;
        setIsNewRecord(beatRecord);
        return {
          ...prev,
          highScore: Math.max(prev.highScore, finalHud.score),
          bestWave: Math.max(prev.bestWave, finalHud.wave),
          totalKills: prev.totalKills + finalHud.kills,
        };
      });
      setScreen('GAME_OVER');
    },
    []
  );

  // Tombol Escape untuk Jeda cepat di desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (showGuide) {
          setShowGuide(false);
        } else if (screen === 'PLAYING') {
          handlePause();
        } else if (screen === 'PAUSED') {
          handleResume();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, showGuide, handlePause, handleResume]);

  const activeUpgradeList = useMemo(() => {
    return UPGRADE_CATALOG.filter((u) => (hud.activeUpgrades[u.id] || 0) > 0).map((u) => ({
      ...u,
      level: hud.activeUpgrades[u.id],
    }));
  }, [hud.activeUpgrades]);

  const shieldReady = hud.shieldCooldownRemaining <= 0 && hud.shieldActiveTime <= 0;
  const novaReady = hud.novaCooldownRemaining <= 0;

  return (
    <div className="min-h-[100dvh] w-full bg-[#070B14] text-slate-100 flex flex-col lg:items-center lg:justify-center lg:p-6 overflow-hidden">
      <div className="w-full h-[100dvh] lg:h-[min(860px,92dvh)] lg:max-w-5xl flex flex-col lg:flex-row lg:gap-6 items-stretch justify-center">
        {/* Wadah Utama Arena Portrait */}
        <main className="relative flex-1 lg:flex-none lg:w-[440px] h-full bg-[#0B1120] lg:rounded-2xl lg:border lg:border-slate-800 overflow-hidden flex flex-col shadow-2xl shadow-black/60">
          {/* HUD Atas Saat Bermain / Jeda / Upgrade */}
          {screen !== 'TITLE_MENU' && (
            <header className="relative z-20 shrink-0 bg-[#0B1120]/90 backdrop-blur-sm border-b border-slate-800/80 px-3 py-2 flex items-center justify-between gap-2">
              {/* Nyawa & Perisai */}
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 text-rose-400">
                  <Heart className="w-4 h-4 fill-rose-500/30 shrink-0" />
                  <span className="font-mono-num text-sm font-bold text-slate-100">
                    {hud.hp}/{hud.maxHp}
                  </span>
                </div>
                {hud.shieldActiveTime > 0 && (
                  <span className="text-xs font-semibold text-sky-400 whitespace-nowrap">
                    Perisai {hud.shieldActiveTime.toFixed(1)}d
                  </span>
                )}
              </div>

              {/* Gelombang */}
              <div className="flex flex-col items-center min-w-[92px]">
                <span className="text-xs font-semibold text-slate-200 whitespace-nowrap">
                  Gelombang {hud.wave}
                </span>
                <div className="w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1">
                  <div
                    className="h-full bg-amber-400 transition-transform duration-150 origin-left"
                    style={{ width: `${Math.round(hud.waveProgress * 100)}%` }}
                  />
                </div>
              </div>

              {/* Skor & Aksi */}
              <div className="flex items-center gap-1">
                <span className="font-mono-num text-sm font-bold text-amber-400 mr-1 whitespace-nowrap">
                  {formatScore(hud.score)}
                </span>
                <button
                  type="button"
                  onClick={handleToggleSound}
                  aria-label={stats.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 active:scale-95 transition-transform"
                >
                  {stats.soundEnabled ? (
                    <Volume2 className="w-5 h-5" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-slate-500" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={screen === 'PAUSED' ? handleResume : handlePause}
                  aria-label={screen === 'PAUSED' ? 'Lanjutkan permainan' : 'Jeda permainan'}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg bg-slate-800/90 text-slate-100 hover:bg-slate-700 active:scale-95 transition-transform"
                >
                  {screen === 'PAUSED' ? (
                    <Play className="w-5 h-5" />
                  ) : (
                    <Pause className="w-5 h-5" />
                  )}
                </button>
              </div>
            </header>
          )}

          {/* Bar Darah Bos */}
          {screen === 'PLAYING' && hud.bossName && (
            <div className="relative z-20 shrink-0 bg-slate-900/90 border-b border-rose-500/30 px-3 py-1.5">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-semibold text-rose-300">{hud.bossName}</span>
                <span className="font-mono-num text-slate-300">
                  {hud.bossHp} / {hud.bossMaxHp}
                </span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500 transition-all duration-100"
                  style={{
                    width: `${
                      hud.bossMaxHp > 0 ? Math.max(0, (hud.bossHp / hud.bossMaxHp) * 100) : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Area Kanvas Utama */}
          <div className="relative flex-1 min-h-0">
            <GameCanvas
              ref={canvasRef}
              onHudUpdate={setHud}
              onWaveClear={handleWaveClear}
              onGameOver={handleGameOver}
            />

            {/* Status Overdrive Ringkas */}
            {screen === 'PLAYING' && hud.overdriveTime > 0 && (
              <div className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-semibold whitespace-nowrap">
                Overdrive Aktif · {hud.overdriveTime.toFixed(1)}d
              </div>
            )}

            {/* MENU UTAMA */}
            {screen === 'TITLE_MENU' && (
              <div className="absolute inset-0 z-30 flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-b from-[#070B14]/70 via-[#0B1120]/85 to-[#070B14]/95 overflow-y-auto">
                {/* Bagian Atas: Judul & Rekor */}
                <div className="pt-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-400 tracking-wide">
                      Misi Pertahanan Udara
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleSound}
                      aria-label={stats.soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-slate-900/90 border border-slate-700/80 text-slate-200 hover:bg-slate-800 active:scale-95 transition-transform"
                    >
                      {stats.soundEnabled ? (
                        <Volume2 className="w-5 h-5" />
                      ) : (
                        <VolumeX className="w-5 h-5 text-slate-500" />
                      )}
                    </button>
                  </div>

                  <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1 text-balance">
                    Penjaga Langit
                  </h1>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Kendalikan pesawat tempur dengan sentuhan jari, kumpulkan peningkatan senjata,
                    dan kalahkan komandan musuh.
                  </p>

                  {/* Rekor Terbaik */}
                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-300 border-y border-slate-800/90 py-2.5">
                    <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
                      <Trophy className="w-4 h-4 shrink-0" />
                      <span>Rekor:</span>
                      <span className="font-mono-num text-white">{formatScore(stats.highScore)}</span>
                    </div>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>
                      Gelombang Terbaik:{' '}
                      <strong className="font-mono-num text-white">{stats.bestWave}</strong>
                    </span>
                  </div>
                </div>

                {/* Bagian Tengah: Pilih Pesawat */}
                <div className="my-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-slate-200">Pilih Pesawat</h2>
                    <span className="text-xs text-slate-400">30 Unit Tersedia</span>
                  </div>

                  <div className="max-h-[290px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {(Object.keys(SHIPS) as ShipId[]).map((id) => {
                      const ship = SHIPS[id];
                      const selected = stats.selectedShip === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleSelectShip(id)}
                          className={`w-full text-left p-3 rounded-xl border transition-colors flex items-center gap-3.5 min-h-[76px] active:scale-[0.99] ${
                            selected
                              ? 'bg-slate-800/90 border-amber-400/80 shadow-md shadow-amber-500/10'
                              : 'bg-slate-900/75 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <ShipEmblem
                            src={ship.imageSrc}
                            alt={`Pesawat ${ship.name}`}
                            accentColor={ship.accentColor}
                            hullColor={ship.hullColor}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display font-bold text-base text-white truncate">
                                {ship.name}
                              </span>
                              <span
                                className={`text-xs font-semibold shrink-0 ${
                                  selected ? 'text-amber-400' : 'text-slate-400'
                                }`}
                              >
                                {selected ? 'Dipilih' : ship.role}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 mt-0.5 line-clamp-2 leading-snug">
                              {ship.summary}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1.5 font-mono-num">
                              <span>Nyawa {ship.maxHp}</span>
                              <span aria-hidden="true">·</span>
                              <span>Peluru {ship.bulletCount}x</span>
                              <span aria-hidden="true">·</span>
                              <span>Perisai {ship.shieldDuration}d</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bagian Bawah: Zona Jempol Aksi Utama */}
                <div className="space-y-2.5 pb-1">
                  <button
                    type="button"
                    onClick={handleStartGame}
                    className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-amber-500/20"
                  >
                    <Play className="w-5 h-5 fill-slate-950" />
                    <span>Mulai Misi</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.unlock();
                        soundEngine.playClick();
                        setShowGuide(true);
                      }}
                      className="min-h-[48px] px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:bg-slate-800 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform whitespace-nowrap"
                    >
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <span>Cara Bermain</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleTouchArrows}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-sm font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform whitespace-nowrap ${
                        stats.touchArrowsVisible
                          ? 'bg-sky-500/15 border-sky-400/60 text-sky-300'
                          : 'bg-slate-900 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>Tombol Arah: {stats.touchArrowsVisible ? 'Aktif' : 'Mati'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* MODAL CARA BERMAIN */}
            {showGuide && (
              <div
                className="absolute inset-0 z-40 bg-slate-950/85 backdrop-blur-sm p-4 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="guide-title"
              >
                <div className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 id="guide-title" className="font-display text-lg font-bold text-white">
                      Cara Bermain
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setShowGuide(false);
                      }}
                      aria-label="Tutup panduan"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                    <div>
                      <p className="font-semibold text-white">1. Gerakkan Pesawat</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Geser jari di mana saja pada layar untuk mengarahkan pesawat. Senjata
                        menembak secara otomatis. Di komputer, gunakan tombol Panah atau WASD.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-white">2. Gunakan 2 Keahlian</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Tekan <strong>Perisai</strong> untuk kebal sementara dan menahan peluru, atau{' '}
                        <strong>Nova</strong> untuk menghancurkan semua peluru musuh dan melukai
                        seluruh musuh di layar.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-white">3. Pilih Peningkatan & Bos</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Setiap menyelesaikan gelombang, pilih 1 dari 3 peningkatan. Bersiaplah
                        melawan Bos setiap kelipatan Gelombang 5.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setShowGuide(false);
                    }}
                    className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
                  >
                    Mengerti
                  </button>
                </div>
              </div>
            )}

            {/* TOKO PENINGKATAN ANTAR GELOMBANG */}
            {screen === 'WAVE_UPGRADE' && (
              <div
                className="absolute inset-0 z-30 bg-slate-950/85 backdrop-blur-sm p-4 flex flex-col justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="upgrade-title"
              >
                <div className="mb-4 text-center">
                  <span className="text-xs font-semibold text-emerald-400">
                    Gelombang {clearedWave} Selesai
                  </span>
                  <h2 id="upgrade-title" className="font-display text-2xl font-bold text-white mt-1">
                    Pilih Peningkatan
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Ketuk salah satu kartu untuk melanjutkan ke gelombang {clearedWave + 1}
                  </p>
                </div>

                <div className="space-y-3">
                  {upgradeChoices.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handlePickUpgrade(u.id)}
                      className="w-full text-left p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 hover:bg-slate-800/90 active:scale-[0.98] transition-all min-h-[76px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-base text-white">
                          {u.title}
                        </span>
                        <span className="text-xs font-semibold text-amber-400 shrink-0">
                          {u.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{u.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* MODAL JEDA */}
            {screen === 'PAUSED' && (
              <div
                className="absolute inset-0 z-30 bg-slate-950/85 backdrop-blur-sm p-5 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="pause-title"
              >
                <div className="w-full max-w-xs bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-3">
                  <div className="text-center pb-1">
                    <h2 id="pause-title" className="font-display text-2xl font-bold text-white">
                      Permainan Dijeda
                    </h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono-num">
                      Gelombang {hud.wave} · Skor {formatScore(hud.score)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleResume}
                    className="w-full min-h-[48px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>Lanjutkan</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartGame}
                    className="w-full min-h-[48px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Mulai Ulang</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleTouchArrows}
                    className="w-full min-h-[48px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center active:scale-[0.98] transition-transform"
                  >
                    Tombol Arah Sentuh: {stats.touchArrowsVisible ? 'Aktif' : 'Mati'}
                  </button>

                  <button
                    type="button"
                    onClick={handleBackToMenu}
                    className="w-full min-h-[48px] rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 font-semibold text-sm flex items-center justify-center active:scale-[0.98] transition-transform"
                  >
                    Kembali ke Menu
                  </button>
                </div>
              </div>
            )}

            {/* LAYAR GAME OVER */}
            {screen === 'GAME_OVER' && (
              <div
                className="absolute inset-0 z-30 bg-slate-950/90 backdrop-blur-sm p-5 flex items-center justify-center"
                role="dialog"
                aria-modal="true"
                aria-labelledby="gameover-title"
              >
                <div className="w-full max-w-xs bg-slate-900 border border-slate-700 rounded-2xl p-5 space-y-4 text-center">
                  <div>
                    {isNewRecord && (
                      <span className="text-xs font-bold text-amber-400 block mb-1">
                        Rekor Baru Tercapai
                      </span>
                    )}
                    <h2 id="gameover-title" className="font-display text-2xl font-extrabold text-white">
                      Misi Berakhir
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Pesawat {selectedShipConfig.name} hancur di Gelombang {hud.wave}
                    </p>
                  </div>

                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Skor Akhir</span>
                      <span className="font-mono-num font-bold text-amber-400 text-base">
                        {formatScore(hud.score)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Rekor Terbaik</span>
                      <span className="font-mono-num font-semibold text-slate-100">
                        {formatScore(stats.highScore)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Musuh Ditembak</span>
                      <span className="font-mono-num font-semibold text-slate-100">{hud.kills}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleStartGame}
                      className="w-full min-h-[52px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Main Lagi</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleBackToMenu}
                      className="w-full min-h-[48px] rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center active:scale-[0.98] transition-transform"
                    >
                      Menu Utama
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ZONA JEMPOL BAWAH (KONTROL SKILL & ARAH SENTUH) */}
          {screen !== 'TITLE_MENU' && (
            <footer className="relative z-20 shrink-0 bg-[#0B1120]/95 border-t border-slate-800/90 px-3 pt-2.5 pb-3 space-y-2">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!shieldReady || screen !== 'PLAYING'}
                  onClick={() => {
                    soundEngine.unlock();
                    canvasRef.current?.activateShield();
                  }}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border font-semibold text-sm flex items-center justify-between gap-2 transition-transform active:scale-[0.97] ${
                    hud.shieldActiveTime > 0
                      ? 'bg-sky-500/25 border-sky-400 text-sky-200'
                      : shieldReady
                      ? 'bg-slate-800 border-sky-500/50 text-sky-300 hover:bg-slate-700'
                      : 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <Shield className="w-4 h-4 shrink-0" />
                    <span>Perisai</span>
                  </span>
                  <span className="font-mono-num text-xs">
                    {hud.shieldActiveTime > 0
                      ? `${hud.shieldActiveTime.toFixed(1)}d`
                      : shieldReady
                      ? 'Siap'
                      : `${Math.ceil(hud.shieldCooldownRemaining)}d`}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!novaReady || screen !== 'PLAYING'}
                  onClick={() => {
                    soundEngine.unlock();
                    canvasRef.current?.activateNova();
                  }}
                  className={`min-h-[48px] px-3 py-2 rounded-xl border font-semibold text-sm flex items-center justify-between gap-2 transition-transform active:scale-[0.97] ${
                    novaReady
                      ? 'bg-slate-800 border-amber-500/60 text-amber-300 hover:bg-slate-700'
                      : 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <Flame className="w-4 h-4 shrink-0" />
                    <span>Nova</span>
                  </span>
                  <span className="font-mono-num text-xs">
                    {novaReady ? 'Siap' : `${Math.ceil(hud.novaCooldownRemaining)}d`}
                  </span>
                </button>
              </div>

              {stats.touchArrowsVisible && (
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    aria-label="Gerak ke kiri"
                    onPointerDown={() => canvasRef.current?.setVirtualSteer(-1)}
                    onPointerUp={() => canvasRef.current?.setVirtualSteer(0)}
                    onPointerLeave={() => canvasRef.current?.setVirtualSteer(0)}
                    onPointerCancel={() => canvasRef.current?.setVirtualSteer(0)}
                    className="min-h-[48px] rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 active:bg-slate-700 flex items-center justify-center gap-1.5 text-sm font-semibold select-none touch-none"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Kiri</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Gerak ke kanan"
                    onPointerDown={() => canvasRef.current?.setVirtualSteer(1)}
                    onPointerUp={() => canvasRef.current?.setVirtualSteer(0)}
                    onPointerLeave={() => canvasRef.current?.setVirtualSteer(0)}
                    onPointerCancel={() => canvasRef.current?.setVirtualSteer(0)}
                    className="min-h-[48px] rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 active:bg-slate-700 flex items-center justify-center gap-1.5 text-sm font-semibold select-none touch-none"
                  >
                    <span>Kanan</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </footer>
          )}
        </main>

        {/* Panel Informasi Taktis Desktop (Tersembunyi di HP Portrait agar fokus penuh) */}
        <aside className="hidden lg:flex flex-col justify-between flex-1 bg-[#0B1120] border border-slate-800 rounded-2xl p-6">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold text-amber-400">Ringkasan Misi</span>
              <h2 className="font-display text-2xl font-bold text-white mt-1">
                {selectedShipConfig.name}
              </h2>
              <p className="text-sm text-slate-400 mt-1">{selectedShipConfig.summary}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-slate-800 py-4">
              <div>
                <div className="text-xs text-slate-400">Rekor Skor</div>
                <div className="font-mono-num text-xl font-bold text-amber-400 mt-1">
                  {formatScore(stats.highScore)}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Gelombang Terbaik</div>
                <div className="font-mono-num text-xl font-bold text-white mt-1">
                  {stats.bestWave}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Total Musuh</div>
                <div className="font-mono-num text-xl font-bold text-white mt-1">
                  {formatScore(stats.totalKills)}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-200 mb-3">
                Peningkatan Aktif ({activeUpgradeList.length})
              </h3>
              {activeUpgradeList.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Belum ada peningkatan terpasang. Selesaikan gelombang untuk memilih peningkatan
                  senjata dan pertahanan.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {activeUpgradeList.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm py-2 border-b border-slate-800/70"
                    >
                      <div>
                        <div className="font-semibold text-slate-100">{item.title}</div>
                        <div className="text-xs text-slate-400">{item.description}</div>
                      </div>
                      <span className="font-mono-num text-xs font-bold text-amber-400 shrink-0 ml-3">
                        Lv. {item.level}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 text-xs text-slate-400 space-y-1.5">
            <div className="font-semibold text-slate-200">Kontrol Komputer & Sentuh</div>
            <p>
              Sentuh & Geser layar atau gunakan tombol Panah / WASD untuk bergerak. Tekan{' '}
              <strong className="text-slate-200">E / Shift</strong> untuk Perisai dan{' '}
              <strong className="text-slate-200">Spasi</strong> untuk Gelombang Nova.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
