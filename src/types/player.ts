// YouTubeプレイヤーの状態管理
export interface YouTubePlayerState {
  videoId: string | null;
  isReady: boolean;
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  playbackRate: number;
}

// ABループの状態管理
export interface ABLoopState {
  pointA: number | null;
  pointB: number | null;
  loopCount: number;
  maxLoops: number;
  isActive: boolean;
}

// プレイヤーの設定
export interface PlayerConfig {
  height: number;
  width: number;
  playerVars: {
    autoplay: 0 | 1;
    controls: 0 | 1;
    modestbranding: 0 | 1;
    rel: 0 | 1;
  };
}

// YouTubeプレイヤーのイベント
export interface PlayerEvents {
  onReady?: (event: YT.Event) => void;
  onStateChange?: (event: YT.OnStateChangeEvent) => void;
  onError?: (event: YT.OnErrorEvent) => void;
}
