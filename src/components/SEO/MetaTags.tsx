'use client';

import React from 'react';
import Head from 'next/head';

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogUrl?: string;
}

export function MetaTags({
  title = 'YouTube ABループツール | 無料で簡単区間再生',
  description = 'YouTube動画をABループ再生できる無料ツール。ギター練習、語学学習、ダンスレッスンに最適。スマホ対応で操作簡単。',
  keywords = ['YouTube ABループ', '区間再生', 'ギター練習', '語学学習', '動画リピート'],
  ogImage = '/og-image.png',
  ogUrl = 'https://your-domain.com',
}: MetaTagsProps) {
  return (
    <>
      {/* 基本メタタグ */}
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />

      {/* OpenGraph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="ja_JP" />
      <meta property="og:site_name" content="YouTube ABループツール" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* 追加のSEOタグ */}
      <meta name="author" content="YouTube ABループツール" />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />

      {/* キャノニカルURL */}
      <link rel="canonical" href={ogUrl} />

      {/* ファビコン */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    </>
  );
}
