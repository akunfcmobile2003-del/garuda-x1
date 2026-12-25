import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { GAME_H, GAME_W, GameEngine } from '../game/engine';
import { HudSnapshot, ShipId, UpgradeId } from '../game/types';

export interface GameCanvasHandle {
  startNewGame: (shipId: ShipId) => void;
  setPaused: (paused: boolean) => void;
  setRunning: (running: boolean) => void;
  activateShield: () => void;
  activateNova: () => void;
  applyUpgrade: (id: UpgradeId) => void;
  setVirtualSteer: (dir: number) => void;
}

interface GameCanvasProps {
  onHudUpdate: (hud: HudSnapshot) => void;
  onWaveClear: (wave: number) => void;
  onGameOver: (hud: HudSnapshot) => void;
}

export const GameCanvas = React.forwardRef<GameCanvasHandle, GameCanvasProps>(
  ({ onHudUpdate, onWaveClear, onGameOver }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const engineRef = useRef<GameEngine | null>(null);
    const pointerActiveRef = useRef(false);
    const lastPointerPosRef = useRef<{ x: number; y: number } | null>(null);

    const callbacksRef = useRef({ onHudUpdate, onWaveClear, onGameOver });
    callbacksRef.current = { onHudUpdate, onWaveClear, onGameOver };

    if (!engineRef.current) {
      engineRef.current = new GameEngine({
        onHudUpdate: (hud) => callbacksRef.current.onHudUpdate(hud),
        onWaveClear: (wave) => callbacksRef.current.onWaveClear(wave),
        onGameOver: (hud) => callbacksRef.current.onGameOver(hud),
      });
    }

    useImperativeHandle(ref, () => ({
      startNewGame: (shipId) => engineRef.current?.startNewGame(shipId),
      setPaused: (paused) => engineRef.current?.setPaused(paused),
      setRunning: (running) => engineRef.current?.setRunning(running),
      activateShield: () => {
        engineRef.current?.activateShield();
      },
      activateNova: () => {
        engineRef.current?.activateNova();
      },
      applyUpgrade: (id) => engineRef.current?.applyUpgrade(id),
      setVirtualSteer: (dir) => engineRef.current?.setVirtualSteer(dir),
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      const engine = engineRef.current;
      if (!canvas || !engine) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const syncSize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = GAME_W * dpr;
        canvas.height = GAME_H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      syncSize();

      let rafId = 0;
      let lastTime = performance.now();

      const loop = (now: number) => {
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;
        engine.update(dt);
        engine.render(ctx);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      const onKeyDown = (e: KeyboardEvent) => {
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) {
          e.preventDefault();
        }
        engine.setKey(e.code, true);
        if (e.code === 'Space') engine.activateNova();
        if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE') {
          engine.activateShield();
        }
      };

      const onKeyUp = (e: KeyboardEvent) => {
        engine.setKey(e.code, false);
      };

      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('resize', syncSize);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('resize', syncSize);
      };
    }, []);

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      pointerActiveRef.current = true;
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!pointerActiveRef.current || !lastPointerPosRef.current || !canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const scaleX = GAME_W / rect.width;
      const scaleY = GAME_H / rect.height;

      const dx = (e.clientX - lastPointerPosRef.current.x) * scaleX;
      const dy = (e.clientY - lastPointerPosRef.current.y) * scaleY;
      lastPointerPosRef.current = { x: e.clientX, y: e.clientY };

      engineRef.current?.movePlayerByDelta(dx, dy);
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      pointerActiveRef.current = false;
      lastPointerPosRef.current = null;
    };

    return (
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full block touch-none select-none cursor-crosshair"
        aria-label="Arena permainan Penjaga Langit"
      />
    );
  }
);

GameCanvas.displayName = 'GameCanvas';
