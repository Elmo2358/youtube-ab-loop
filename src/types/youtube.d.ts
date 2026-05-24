// YouTube IFrame APIの型定義

declare global {
  namespace YT {
    // プレイヤーの状態
    enum PlayerState {
      UNSTARTED = -1,
      ENDED = 0,
      PLAYING = 1,
      PAUSED = 2,
      BUFFERING = 3,
      CUED = 5,
    }

    // プレイヤーのエラー
    enum PlayerError {
      INVALID_PARAM = 2,
      HTML5_ERROR = 5,
      NOT_FOUND = 100,
      NOT_ALLOWED = 101,
      NOT_ALLOWED_EMBED = 150,
    }

    // プレイヤーのオプション
    interface PlayerOptions {
      height?: number | string;
      width?: number | string;
      videoId?: string;
      playerVars?: {
        autoplay?: 0 | 1;
        controls?: 0 | 1;
        modestbranding?: 0 | 1;
        rel?: 0 | 1;
        [key: string]: any;
      };
      events?: {
        onReady?: (event: Event) => void;
        onStateChange?: (event: OnStateChangeEvent) => void;
        onError?: (event: OnErrorEvent) => void;
        [key: string]: any;
      };
    }

    // プレイヤーのイベント
    interface Event {
      target: Player;
    }

    interface OnStateChangeEvent extends Event {
      data: PlayerState;
    }

    interface OnErrorEvent extends Event {
      data: PlayerError;
    }

    // プレイヤークラス
    class Player {
      constructor(elementId: string | HTMLElement, options: PlayerOptions);

      playVideo(): void;
      pauseVideo(): void;
      stopVideo(): void;
      seekTo(seconds: number, allowSeekAhead: boolean): void;
      getCurrentTime(): number;
      getDuration(): number;
      getPlaybackRate(): number;
      setPlaybackRate(suggestedRate: number): void;
      getAvailablePlaybackRates(): number[];
      getVolume(): number;
      setVolume(volume: number): void;
      mute(): void;
      unMute(): void;
      isMuted(): boolean;
      getVideoUrl(): string;
      getVideoEmbedCode(): string;
      loadVideoById(videoId: string, startSeconds?: number, suggestedQuality?: string): void;
      cueVideoById(videoId: string, startSeconds?: number, suggestedQuality?: string): void;
      destroy(): void;
    }
  }
}

export {};
