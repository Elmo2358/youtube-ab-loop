'use client';

import React from 'react';
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';

interface YouTubePlayerProps {
  videoId: string | null;
  onReady?: (event: YT.Event) => void;
  onStateChange?: (event: YT.OnStateChangeEvent) => void;
  onError?: (event: YT.OnErrorEvent) => void;
  className?: string;
}

export function YouTubePlayer({
  videoId,
  onReady,
  onStateChange,
  onError,
  className = '',
}: YouTubePlayerProps) {
  const { containerRef, isReady } = useYouTubePlayer({
    videoId,
    onReady,
    onStateChange,
    onError,
  });

  return (
    <div className={`relative w-full ${className}`}>
      {/* ローディング表示 */}
      {!isReady && (
        <div className="flex items-center justify-center aspect-video bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">YouTubeプレイヤーを初期化中...</p>
          </div>
        </div>
      )}

      {/* YouTubeプレイヤー */}
      <div
        ref={containerRef}
        className={`aspect-video w-full ${isReady ? 'block' : 'hidden'}`}
      />

      {/* エラー表示 */}
      {!isReady && videoId && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
          <div className="text-center p-6">
            <svg
              className="w-16 h-16 text-red-500 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-gray-700 font-medium mb-2">動画を読み込めませんでした</p>
            <p className="text-sm text-gray-500">
              YouTube URLを確認してください
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
