// YouTube APIのグローバル型宣言
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

// YouTube API読み込みクラス
export class YouTubeAPILoader {
  private static isLoaded = false;
  private static loadPromise: Promise<void> | null = null;
  private static retryCount = 0;
  private static readonly MAX_RETRIES = 3;

  /**
   * YouTube IFrame APIを読み込む
   * @returns Promise<void>
   */
  static load(): Promise<void> {
    // 既に読み込まれている場合は即座に解決
    if (this.isLoaded && window.YT) {
      return Promise.resolve();
    }

    // 既に読み込み中の場合は同じPromiseを返す
    if (this.loadPromise) {
      return this.loadPromise;
    }

    // 新しいPromiseを作成して読み込みを開始
    this.loadPromise = new Promise((resolve, reject) => {
      // YouTube IFrame APIスクリプトタグを作成
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];

      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }

      // API読み込み完了時のコールバック
      window.onYouTubeIframeAPIReady = () => {
        this.isLoaded = true;
        this.retryCount = 0;
        resolve();
      };

      // エラーハンドリング（スクリプト読み込み失敗）
      tag.onerror = () => {
        this.retryCount++;

        if (this.retryCount < this.MAX_RETRIES) {
          // リトライ
          this.loadPromise = null;
          setTimeout(() => {
            this.load().then(resolve).catch(reject);
          }, 1000 * this.retryCount); // 指数バックオフ
        } else {
          // リトライ回数超過
          this.loadPromise = null;
          reject(new Error('YouTube APIの読み込みに失敗しました'));
        }
      };

      // タイムアウト処理（10秒）
      setTimeout(() => {
        if (!this.isLoaded) {
          this.loadPromise = null;
          reject(new Error('YouTube APIの読み込みがタイムアウトしました'));
        }
      }, 10000);
    });

    return this.loadPromise;
  }

  /**
   * APIが読み込まれているか確認
   */
  static isReady(): boolean {
    return this.isLoaded && typeof window.YT !== 'undefined';
  }

  /**
   * リセット（テスト用）
   */
  static reset(): void {
    this.isLoaded = false;
    this.loadPromise = null;
    this.retryCount = 0;
  }
}

/**
 * YouTube動画URLからvideoIdを抽出する
 * @param url YouTube動画URL
 * @returns videoId または null
 */
export function extractVideoId(url: string): string | null {
  if (!url) return null;

  // 様々なYouTube URL形式に対応
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1] && match[1].length === 11) {
      return match[1];
    }
  }

  return null;
}

/**
 * 秒数を mm:ss 形式に変換する
 * @param seconds 秒数
 * @returns mm:ss 形式の文字列
 */
export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) return '00:00';

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
