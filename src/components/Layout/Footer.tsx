'use client';

import React from 'react';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">
            © 2026 YouTube ABループツール. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            このツールはYouTube公式APIを使用しています。YouTubeの利用規約に従ってご利用ください。
          </p>
          <div className="mt-3 flex justify-center space-x-4 text-sm">
            <a href="/privacy" className="text-blue-400 hover:text-blue-300">
              プライバシーポリシー
            </a>
            <a href="/terms" className="text-blue-400 hover:text-blue-300">
              利用規約
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
