// 再生速度のオプション
export const PLAYBACK_RATES = [0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0] as const;

// ループ回数のオプション
export const LOOP_COUNTS = [
  { value: Infinity, label: '無制限' },
  { value: 3, label: '3回' },
  { value: 5, label: '5回' },
  { value: 10, label: '10回' },
  { value: 20, label: '20回' },
  { value: 50, label: '50回' },
  { value: 100, label: '100回' },
] as const;

// ABループ監視間隔（ミリ秒）
export const LOOP_CHECK_INTERVAL = 100;

// YouTube APIのタイムアウト（ミリ秒）
export const API_TIMEOUT = 10000;

// 最大リトライ回数
export const MAX_RETRIES = 3;

// デフォルト設定
export const DEFAULT_SETTINGS = {
  autoplay: 0 as 0 | 1,
  controls: 1 as 0 | 1,
  modestbranding: 1 as 0 | 1,
  rel: 0 as 0 | 1,
  defaultLoopCount: Infinity,
  defaultPlaybackRate: 1.0,
  autoPlay: false,
} as const;
