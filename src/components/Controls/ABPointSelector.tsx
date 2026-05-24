'use client';

import React from 'react';
import { formatTime } from '@/lib/youtube-api';

interface ABPointSelectorProps {
  currentTime: number;
  pointA: number | null;
  pointB: number | null;
  isPlaying: boolean;
  onSetA: () => void;
  onSetB: () => void;
  onClear: () => void;
  onStartLoop: () => void;
  onStopLoop: () => void;
  isActive: boolean;
  loopCount: number;
  maxLoops: number;
}

export function ABPointSelector({
  currentTime,
  pointA,
  pointB,
  isPlaying,
  onSetA,
  onSetB,
  onClear,
  onStartLoop,
  onStopLoop,
  isActive,
  loopCount,
  maxLoops,
}: ABPointSelectorProps) {
  const displayLoopCount = maxLoops === Infinity ? '∞' : `${loopCount}/${maxLoops}`;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3 text-gray-800">ABループ設定</h2>

      {/* 現在時刻表示 */}
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">現在時刻</span>
          <span className="text-2xl font-bold text-blue-600">{formatTime(currentTime)}</span>
        </div>
      </div>

      {/* A/Bポイント表示 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* A点 */}
        <div className="bg-green-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-green-700">A点（開始）</span>
            {pointA !== null && (
              <span className="text-lg font-bold text-green-600">{formatTime(pointA)}</span>
            )}
          </div>
          <button
            onClick={onSetA}
            disabled={isPlaying || !isPlaying}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {pointA === null ? 'A点を設定' : 'A点再設定'}
          </button>
        </div>

        {/* B点 */}
        <div className="bg-red-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-red-700">B点（終了）</span>
            {pointB !== null && (
              <span className="text-lg font-bold text-red-600">{formatTime(pointB)}</span>
            )}
          </div>
          <button
            onClick={onSetB}
            disabled={isPlaying || !isPlaying}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {pointB === null ? 'B点を設定' : 'B点再設定'}
          </button>
        </div>
      </div>

      {/* ループコントロール */}
      <div className="space-y-2">
        {/* ループ開始/停止ボタン */}
        {pointA !== null && pointB !== null && (
          <div className="flex gap-2">
            {!isActive ? (
              <button
                onClick={onStartLoop}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                ループ開始
              </button>
            ) : (
              <button
                onClick={onStopLoop}
                className="flex-1 px-4 py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors font-medium"
              >
                ループ停止
              </button>
            )}
          </div>
        )}

        {/* ループ回数表示 */}
        {isActive && (
          <div className="text-center p-2 bg-blue-50 rounded-md">
            <span className="text-sm text-gray-600">ループ回数: </span>
            <span className="text-lg font-bold text-blue-600">{displayLoopCount}</span>
          </div>
        )}

        {/* クリアボタン */}
        {(pointA !== null || pointB !== null) && (
          <button
            onClick={onClear}
            className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
          >
            クリア
          </button>
        )}
      </div>

      {/* 設定されていない場合のヒント */}
      {pointA === null && pointB === null && (
        <div className="mt-3 text-sm text-gray-500 text-center">
          A点とB点を設定してループ再生を開始してください
        </div>
      )}
    </div>
  );
}
