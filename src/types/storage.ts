// ローカルストレージに保存するデータ型
export interface StorageData {
  presets: Preset[];
  settings: UserSettings;
}

// プリセットデータ型
export interface Preset {
  id: string;
  videoId: string;
  videoTitle?: string;
  pointA: number | null;
  pointB: number | null;
  loopCount: number;
  createdAt: number;
}

// ユーザー設定
export interface UserSettings {
  defaultLoopCount: number;
  defaultPlaybackRate: number;
  autoPlay: boolean;
}

// ローカルストレージのキー
export const STORAGE_KEYS = {
  PRESETS: 'youtube-ab-loop-presets',
  SETTINGS: 'youtube-ab-loop-settings',
} as const;
