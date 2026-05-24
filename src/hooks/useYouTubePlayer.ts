'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { YouTubeAPILoader, extractVideoId } from '@/lib/youtube-api';
import type { YouTubePlayerState, PlayerConfig, PlayerEvents } from '@/types';

interface UseYouTubePlayerOptions extends Partial<PlayerConfig>, Partial<PlayerEvents> {
  videoId: string | null;
}

interface UseYouTubePlayerReturn {
  player: YT.Player | null;
  state: YouTubePlayerState;
  containerRef: React.RefObject<HTMLDivElement | null>;
  loadVideo: (videoId: string) => void;
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  setPlaybackRate: (rate: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  isReady: boolean;
}

/**
 * YouTubeプレイヤーのカスタムフック
 */
export function useYouTubePlayer(options: UseYouTubePlayerOptions): UseYouTubePlayerReturn {
  const { videoId, onReady, onStateChange, onError } = options;

  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YT.Player | null>(null);

  const [state, setState] = useState<YouTubePlayerState>({
    videoId: null,
    isReady: false,
    currentTime: 0,
    duration: 0,
    isPlaying: false,
    playbackRate: 1.0,
  });

  // YouTube APIの読み込み
  useEffect(() => {
    let isMounted = true;

    const loadAPI = async () => {
      try {
        await YouTubeAPILoader.load();
        if (isMounted && containerRef.current) {
          // プレイヤーの初期化はcreatePlayerで行う
        }
      } catch (error) {
        console.error('YouTube API読み込みエラー:', error);
      }
    };

    loadAPI();

    return () => {
      isMounted = false;
    };
  }, []);

  // プレイヤーの作成
  useEffect(() => {
    if (!containerRef.current || !YouTubeAPILoader.isReady()) return;

    // プレイヤー設定
    const playerConfig: PlayerConfig = {
      height: 360,
      width: 720,
      playerVars: {
        autoplay: 0,
        controls: 1,
        modestbranding: 1,
        rel: 0,
      },
      ...options,
    };

    // プレイヤーの初期化
    const player = new YT.Player(containerRef.current, {
      ...playerConfig,
      events: {
        onReady: (event) => {
          playerRef.current = event.target;
          setState((prev) => ({ ...prev, isReady: true }));
          onReady?.(event);
        },
        onStateChange: (event) => {
          const isPlaying = event.data === YT.PlayerState.PLAYING;
          setState((prev) => ({ ...prev, isPlaying }));
          onStateChange?.(event);
        },
        onError: (event) => {
          console.error('YouTubeプレイヤーエラー:', event.data);
          onError?.(event);
        },
      },
    });

    return () => {
      if (player && player.destroy) {
        player.destroy();
      }
    };
  }, []);

  // 動画の読み込み
  useEffect(() => {
    if (!playerRef.current || !videoId) return;

    const extractedId = extractVideoId(videoId);
    if (!extractedId) {
      console.error('無効なYouTube URL:', videoId);
      return;
    }

    playerRef.current.loadVideoById(extractedId);
    setState((prev) => ({ ...prev, videoId: extractedId }));
  }, [videoId]);

  // 現在時刻の更新（1秒ごと）
  useEffect(() => {
    if (!state.isPlaying || !playerRef.current) return;

    const interval = setInterval(() => {
      if (playerRef.current) {
        const currentTime = playerRef.current.getCurrentTime() || 0;
        const duration = playerRef.current.getDuration() || 0;
        setState((prev) => ({ ...prev, currentTime, duration }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [state.isPlaying]);

  // 動画を読み込む関数
  const loadVideo = useCallback((newVideoId: string) => {
    if (!playerRef.current) return;

    const extractedId = extractVideoId(newVideoId);
    if (!extractedId) {
      console.error('無効なYouTube URL:', newVideoId);
      return;
    }

    playerRef.current.loadVideoById(extractedId);
    setState((prev) => ({ ...prev, videoId: extractedId }));
  }, []);

  // 再生
  const play = useCallback(() => {
    if (playerRef.current) {
      playerRef.current.playVideo();
    }
  }, []);

  // 一時停止
  const pause = useCallback(() => {
    if (playerRef.current) {
      playerRef.current.pauseVideo();
    }
  }, []);

  // シーク
  const seekTo = useCallback((seconds: number) => {
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, true);
      setState((prev) => ({ ...prev, currentTime: seconds }));
    }
  }, []);

  // 再生速度の設定
  const setPlaybackRate = useCallback((rate: number) => {
    if (playerRef.current) {
      playerRef.current.setPlaybackRate(rate);
      setState((prev) => ({ ...prev, playbackRate: rate }));
    }
  }, []);

  // 現在時刻の取得
  const getCurrentTime = useCallback(() => {
    if (playerRef.current) {
      return playerRef.current.getCurrentTime() || 0;
    }
    return 0;
  }, []);

  // 動画の長さを取得
  const getDuration = useCallback(() => {
    if (playerRef.current) {
      return playerRef.current.getDuration() || 0;
    }
    return 0;
  }, []);

  return {
    player: playerRef.current,
    state,
    containerRef,
    loadVideo,
    play,
    pause,
    seekTo,
    setPlaybackRate,
    getCurrentTime,
    getDuration,
    isReady: state.isReady,
  };
}
