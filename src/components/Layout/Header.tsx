'use client';

import React from 'react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">YouTube ABループツール</h1>
            <p className="text-blue-100">
              動画の特定区間をリピート再生できる無料ツール
            </p>
          </div>
          <div className="hidden md:block">
            <svg
              className="w-12 h-12"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
            </svg>
          </div>
        </div>

        {/* 説明文 */}
        <div className="mt-4 text-sm text-blue-100">
          <p>
            ギター練習・語学学習・ダンスレッスンに最適です。A点とB点を設定するだけで、簡単にループ再生できます。
          </p>
        </div>
      </div>
    </header>
  );
}
