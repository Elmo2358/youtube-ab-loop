import type { Preset, UserSettings, StorageData } from '@/types';
import { STORAGE_KEYS } from '@/types/storage';
import { DEFAULT_SETTINGS } from '@/lib/constants';

/**
 * ローカルストレージユーティリティクラス
 */
export class LocalStorageManager {
  /**
   * プリセットを保存
   */
  static savePreset(preset: Omit<Preset, 'id' | 'createdAt'>): Preset {
    const presets = this.loadPresets();
    const newPreset: Preset = {
      ...preset,
      id: Date.now().toString(),
      createdAt: Date.now(),
    };

    try {
      const updatedPresets = [...presets, newPreset];
      localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(updatedPresets));
      return newPreset;
    } catch (error) {
      console.error('プリセット保存エラー:', error);
      throw new Error('プリセットの保存に失敗しました');
    }
  }

  /**
   * プリセット一覧を取得
   */
  static loadPresets(): Preset[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRESETS);
      if (!data) return [];
      return JSON.parse(data);
    } catch (error) {
      console.error('プリセット読み込みエラー:', error);
      return [];
    }
  }

  /**
   * プリセットを削除
   */
  static deletePreset(id: string): void {
    try {
      const presets = this.loadPresets();
      const updatedPresets = presets.filter((preset) => preset.id !== id);
      localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(updatedPresets));
    } catch (error) {
      console.error('プリセット削除エラー:', error);
      throw new Error('プリセットの削除に失敗しました');
    }
  }

  /**
   * ユーザー設定を保存
   */
  static saveSettings(settings: Partial<UserSettings>): UserSettings {
    try {
      const currentSettings = this.loadSettings();
      const updatedSettings = { ...currentSettings, ...settings };
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(updatedSettings));
      return updatedSettings;
    } catch (error) {
      console.error('設定保存エラー:', error);
      throw new Error('設定の保存に失敗しました');
    }
  }

  /**
   * ユーザー設定を取得
   */
  static loadSettings(): UserSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!data) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch (error) {
      console.error('設定読み込みエラー:', error);
      return DEFAULT_SETTINGS;
    }
  }

  /**
   * 全データをクリア
   */
  static clearAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.PRESETS);
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
    } catch (error) {
      console.error('データクリアエラー:', error);
      throw new Error('データのクリアに失敗しました');
    }
  }

  /**
   * ローカルストレージが利用可能か確認
   */
  static isAvailable(): boolean {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * プリセット管理フック用ユーティリティ関数
 */
export function updatePreset(id: string, updates: Partial<Preset>): Preset | null {
  try {
    const presets = LocalStorageManager.loadPresets();
    const index = presets.findIndex((p) => p.id === id);

    if (index === -1) return null;

    const updatedPreset = { ...presets[index], ...updates };
    presets[index] = updatedPreset;

    localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(presets));
    return updatedPreset;
  } catch (error) {
    console.error('プリセット更新エラー:', error);
    return null;
  }
}

export function getPresetById(id: string): Preset | null {
  try {
    const presets = LocalStorageManager.loadPresets();
    return presets.find((p) => p.id === id) || null;
  } catch (error) {
    console.error('プリセット取得エラー:', error);
    return null;
  }
}
