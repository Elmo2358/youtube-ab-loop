'use client';

import { useState, useEffect, useCallback } from 'react';
import { LocalStorageManager } from '@/lib/storage';
import type { Preset, UserSettings } from '@/types';

/**
 * プリセット管理フック
 */
export function usePresets() {
  const [presets, setPresets] = useState<Preset[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // プリセット一覧を読み込み
  useEffect(() => {
    try {
      const loadedPresets = LocalStorageManager.loadPresets();
      setPresets(loadedPresets);
    } catch (error) {
      console.error('プリセット読み込みエラー:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // プリセットを保存
  const savePreset = useCallback(
    (preset: Omit<Preset, 'id' | 'createdAt'>) => {
      try {
        const newPreset = LocalStorageManager.savePreset(preset);
        setPresets((prev) => [...prev, newPreset]);
        return newPreset;
      } catch (error) {
        console.error('プリセット保存エラー:', error);
        throw error;
      }
    },
    []
  );

  // プリセットを削除
  const deletePreset = useCallback((id: string) => {
    try {
      LocalStorageManager.deletePreset(id);
      setPresets((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error('プリセット削除エラー:', error);
      throw error;
    }
  }, []);

  return {
    presets,
    isLoading,
    savePreset,
    deletePreset,
  };
}

/**
 * ユーザー設定管理フック
 */
export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>({
    defaultLoopCount: Infinity,
    defaultPlaybackRate: 1.0,
    autoPlay: false,
  });

  const [isInitialized, setIsInitialized] = useState(false);

  // 設定を読み込み
  useEffect(() => {
    try {
      const loadedSettings = LocalStorageManager.loadSettings();
      setSettings(loadedSettings);
    } catch (error) {
      console.error('設定読み込みエラー:', error);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // 設定を更新
  const updateSettings = useCallback((updates: Partial<UserSettings>) => {
    try {
      const updatedSettings = LocalStorageManager.saveSettings(updates);
      setSettings(updatedSettings);
      return updatedSettings;
    } catch (error) {
      console.error('設定更新エラー:', error);
      throw error;
    }
  }, []);

  return {
    settings,
    isInitialized,
    updateSettings,
  };
}

/**
 * ローカルストレージが利用可能か確認するフック
 */
export function useStorageAvailable() {
  const [isAvailable, setIsAvailable] = useState(false);

  useEffect(() => {
    setIsAvailable(LocalStorageManager.isAvailable());
  }, []);

  return isAvailable;
}
