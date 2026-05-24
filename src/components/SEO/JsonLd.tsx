'use client';

import React from 'react';

interface JsonLdProps {
  data: Record<string, any>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

// WebApplication用のJSON-LDデータ生成関数
export function generateWebApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'YouTube ABループツール',
    description: 'YouTube動画のABループ再生を可能にするWebアプリケーション',
    url: 'https://your-domain.com',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'JPY',
    },
    featureList: [
      'ABループ再生',
      '再生速度調整',
      'ループ回数設定',
      'プリセット保存',
    ],
    browserRequirements: 'JavaScriptを有効にする必要があります',
    softwareVersion: '1.0.0',
    author: {
      '@type': 'Organization',
      name: 'YouTube ABループツール',
    },
  };
}
