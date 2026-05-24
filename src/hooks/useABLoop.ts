'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import type { ABLoopState } from '@/types';
import { LOOP_CHECK_INTERVAL } from '@/lib/constants';

interface UseABLoopOptions {
  player: YT.Player | null;
  onLoopComplete?: () => void;
}

interface UseABLoopReturn {
  abLoop: ABLoopState;
  setPointA: (time: number) => void;
  setPointB: (time: number) => void;
  clearPoints: () => void;
  startLoop: () => void;
  stopLoop: () => void;
  toggleLoop: () => void;
  setMaxLoops: (count: number) => void;
}

/**
 * ABループ機能のカスタムフック
 */
export function useABLoop({ player, onLoopComplete }: UseABLoopOptions): UseABLoopReturn {
  const [abLoop, setABLoopState] = useState<ABLoopState>({
    pointA: null,
    pointB: null,
    loopCount: 0,
    maxLoops: Infinity,
    isActive: false,
  });

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // A点を設定
  const setPointA = useCallback((time: number) => {
    setABLoopState((prev) => ({
      ...prev,
      pointA: time,
      loopCount: 0, // A点再設定時はループ回数をリセット
    }));
  }, []);

  // B点を設定
  const setPointB = useCallback((time: number) => {
    setABLoopState((prev) => ({
      ...prev,
      pointB: time,
    }));
  }, []);

  // ループを停止
  const stopLoop = useCallback(() => {
    setABLoopState((prev) => ({ ...prev, isActive: false }));
  }, []);

  // A/B点をクリア
  const clearPoints = useCallback(() => {
    stopLoop();
    setABLoopState({
      pointA: null,
      pointB: null,
      loopCount: 0,
      maxLoops: Infinity,
      isActive: false,
    });
  }, [stopLoop]);

  // ループを開始
  const startLoop = useCallback(() => {
    if (abLoop.pointA === null || abLoop.pointB === null) {
      console.warn('A点とB点を設定してください');
      return;
    }

    if (abLoop.pointA >= abLoop.pointB) {
      console.warn('B点はA点より後にある必要があります');
      return;
    }

    setABLoopState((prev) => ({ ...prev, isActive: true, loopCount: 0 }));

    // A点に移動して再生
    if (player) {
      player.seekTo(abLoop.pointA, true);
      player.playVideo();
    }
  }, [abLoop.pointA, abLoop.pointB, player]);

  // ループのON/OFFを切り替え
  const toggleLoop = useCallback(() => {
    if (abLoop.isActive) {
      stopLoop();
    } else {
      startLoop();
    }
  }, [abLoop.isActive, startLoop, stopLoop]);

  // 最大ループ回数を設定
  const setMaxLoops = useCallback((count: number) => {
    setABLoopState((prev) => ({ ...prev, maxLoops: count }));
  }, []);

  // ABループの監視
  useEffect(() => {
    if (!player || !abLoop.isActive || abLoop.pointA === null || abLoop.pointB === null) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      if (!player) return;

      const currentTime = player.getCurrentTime();

      // B点に到達したらA点に戻る
      if (currentTime >= abLoop.pointB!) {
        if (abLoop.loopCount < abLoop.maxLoops) {
          // A点に戻る
          player.seekTo(abLoop.pointA!, true);

          // ループ回数をインクリメント
          setABLoopState((prev) => ({
            ...prev,
            loopCount: prev.loopCount + 1,
          }));
        } else {
          // ループ完了
          stopLoop();
          player.pauseVideo();
          onLoopComplete?.();

          // ループ回数をリセット
          setABLoopState((prev) => ({
            ...prev,
            loopCount: 0,
          }));
        }
      }
    }, LOOP_CHECK_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [player, abLoop.isActive, abLoop.pointA, abLoop.pointB, abLoop.loopCount, abLoop.maxLoops, stopLoop, onLoopComplete]);

  return {
    abLoop,
    setPointA,
    setPointB,
    clearPoints,
    startLoop,
    stopLoop,
    toggleLoop,
    setMaxLoops,
  };
}
