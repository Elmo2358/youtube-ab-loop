'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';
import { YouTubePlayer } from '@/components/Player/YouTubePlayer';
import { PlayerControls } from '@/components/Player/PlayerControls';
import { ABPointSelector } from '@/components/Controls/ABPointSelector';
import { LoopSettings } from '@/components/Controls/LoopSettings';
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';
import { useABLoop } from '@/hooks/useABLoop';
import { DEFAULT_SETTINGS } from '@/lib/constants';

export default function Home() {
  const [videoUrl, setVideoUrl] = useState('');
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);

  // YouTubeプレイヤーフック
  const {
    player,
    state: playerState,
    containerRef,
    loadVideo,
    play,
    pause,
    seekTo,
    setPlaybackRate,
    getCurrentTime,
    getDuration,
  } = useYouTubePlayer({
    videoId: currentVideoId,
  });

  // ABループフック
  const { abLoop, setPointA, setPointB, clearPoints, startLoop, stopLoop, toggleLoop, setMaxLoops } = useABLoop({
    player,
    onLoopComplete: () => {
      console.log('ABループ完了');
    },
  });

  // URL読み込みハンドラー
  const handleLoadVideo = () => {
    if (!videoUrl.trim()) return;
    setCurrentVideoId(videoUrl);
  };

  // A点設定ハンドラー
  const handleSetPointA = () => {
    const currentTime = getCurrentTime();
    setPointA(currentTime);
  };

  // B点設定ハンドラー
  const handleSetPointB = () => {
    const currentTime = getCurrentTime();
    setPointB(currentTime);
  };

  // 再生速度変更ハンドラー
  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
  };

  // シークハンドラー
  const handleSeek = (time: number) => {
    seekTo(time);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* URL入力エリア */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">YouTube動画のURLを入力</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleLoadVideo();
                  }
                }}
              />
              <button
                onClick={handleLoadVideo}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                読み込み
              </button>
            </div>
          </div>

          {/* メインコンテンツエリア */}
          {currentVideoId && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 左側: プレイヤーとコントロール */}
              <div className="lg:col-span-2 space-y-4">
                {/* YouTubeプレイヤー */}
                <YouTubePlayer videoId={currentVideoId} />

                {/* 再生コントロール */}
                <PlayerControls
                  isPlaying={playerState.isPlaying}
                  onPlay={play}
                  onPause={pause}
                  currentTime={playerState.currentTime}
                  duration={playerState.duration}
                  onSeek={handleSeek}
                />
              </div>

              {/* 右側: ABループ設定とその他設定 */}
              <div className="space-y-4">
                {/* ABループ設定 */}
                <ABPointSelector
                  currentTime={playerState.currentTime}
                  pointA={abLoop.pointA}
                  pointB={abLoop.pointB}
                  isPlaying={playerState.isPlaying}
                  onSetA={handleSetPointA}
                  onSetB={handleSetPointB}
                  onClear={clearPoints}
                  onStartLoop={startLoop}
                  onStopLoop={stopLoop}
                  isActive={abLoop.isActive}
                  loopCount={abLoop.loopCount}
                  maxLoops={abLoop.maxLoops}
                />

                {/* 再生設定 */}
                <LoopSettings
                  playbackRate={playerState.playbackRate}
                  onPlaybackRateChange={handlePlaybackRateChange}
                  maxLoops={abLoop.maxLoops}
                  onMaxLoopsChange={setMaxLoops}
                />
              </div>
            </div>
          )}

          {/* 使い方ガイド */}
          {!currentVideoId && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800">使い方</h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>上の入力欄にYouTube動画のURLを貼り付けて「読み込み」をクリック</li>
                <li>動画が再生されたら、ループを開始したい位置で「A点を設定」をクリック</li>
                <li>ループを終了したい位置で「B点を設定」をクリック</li>
                <li>「ループ開始」ボタンをクリックすると、A点からB点までがリピート再生されます</li>
                <li>再生速度やループ回数も調整可能です</li>
              </ol>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">💡 活用シーン</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-blue-700">
                  <li>ギター練習：難しいフレーズを繰り返し練習</li>
                  <li>語学学習：リスニング教材を繰り返し聴く</li>
                  <li>ダンスレッスン：振り付けの確認</li>
                  <li>スポーツ：フォームチェック</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
