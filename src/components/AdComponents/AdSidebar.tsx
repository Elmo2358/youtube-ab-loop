'use client';

import React, { useEffect, useRef } from 'react';

interface AdSidebarProps {
  adSlot: string;
  className?: string;
}

export function AdSidebar({ adSlot, className = '' }: AdSidebarProps) {
  const adContainerRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // AdSenseスクリプトの読み込み
    if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (error) {
        console.error('AdSense error:', error);
      }
    }
  }, []);

  return (
    <div className={`flex justify-center my-4 ${className}`}>
      <ins
        ref={adContainerRef}
        className="adsbygoogle"
        style={{ display: 'block', width: '300px', height: '250px' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={adSlot}
        data-ad-format="rectangle"
      />
    </div>
  );
}
