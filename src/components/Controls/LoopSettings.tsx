'use client';

import React from 'react';
import { PLAYBACK_RATES, LOOP_COUNTS } from '@/lib/constants';

interface LoopSettingsProps {
  playbackRate: number;
  onPlaybackRateChange: (rate: number) => void;
  maxLoops: number;
  onMaxLoopsChange: (count: number) => void;
}

export function LoopSettings({
  playbackRate,
  onPlaybackRateChange,
  maxLoops,
  onMaxLoopsChange,
}: LoopSettingsProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h2 className="text-lg font-semibold mb-3 text-gray-800">再生設定</h2>

      {/* 再生速度 */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          再生速度: {playbackRate}x
        </label>
        <div className="grid grid-cols-4 gap-2">
          {PLAYBACK_RATES.map((rate) => (
            <button
              key={rate}
              onClick={() => onPlaybackRateChange(rate)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                playbackRate === rate
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>

      {/* ループ回数 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          ループ回数
        </label>
        <select
          value={maxLoops === Infinity ? 'Infinity' : maxLoops}
          onChange={(e) => {
            const value = e.target.value;
            onMaxLoopsChange(value === 'Infinity' ? Infinity : Number(value));
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {LOOP_COUNTS.map(({ value, label }) => (
            <option key={value} value={value === Infinity ? 'Infinity' : value}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
