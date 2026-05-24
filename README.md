# YouTube ABループツール

YouTube動画のABループ再生（区間リピート）ができる無料Webツールです。ギター練習、語学学習、ダンスレッスン等に最適です。

## 🚀 特徴

- **ABループ再生**: A点とB点を設定するだけで、特定区間をリピート再生
- **再生速度調整**: 0.25x〜2.0xの速度調整が可能
- **ループ回数設定**: 無制限、または指定回数でループ
- **プリセット保存**: よく使う区間を保存可能（ローカルストレージ）
- **レスポンシブデザイン**: スマホ・タブレット・PCに対応
- **完全無料**: 個人情報不収集、広告表示のみで運営

## 🛠️ 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **ホスティング**: Cloudflare Pages（商用利用無料、帯域幅無制限）
- **API**: YouTube IFrame Player API

## 📦 インストール

```bash
# リポジトリをクローン
git clone https://github.com/your-username/youtube-ab-loop.git

# ディレクトリに移動
cd youtube-ab-loop

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 🏗️ ビルド

```bash
# プロダクションビルド
npm run build

# プロダクションサーバーを起動
npm start
```

## 🚀 デプロイ

### Cloudflare Pagesへのデプロイ

1. GitHubリポジトリにコードをプッシュ
2. Cloudflareダッシュボードで「Create a project」を選択
3. GitHubリポジトリを連携
4. ビルド設定:
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`
   - **Node.js version**: `18`

### 環境変数（任意）

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXXXX
```

## 📖 使い方

1. YouTube動画のURLを入力欄に貼り付けて「読み込み」をクリック
2. 動画が再生されたら、ループを開始したい位置で「A点を設定」をクリック
3. ループを終了したい位置で「B点を設定」をクリック
4. 「ループ開始」ボタンをクリックすると、A点からB点までがリピート再生されます

## 💡 活用シーン

- **ギター練習**: 難しいフレーズを繰り返し練習
- **語学学習**: リスニング教材を繰り返し聴く
- **ダンスレッスン**: 振り付けの確認
- **スポーツ**: フォームチェック

## 🔧 開発

### プロジェクト構成

```
youtube-ab-loop/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # Reactコンポーネント
│   ├── hooks/           # カスタムフック
│   ├── lib/             # ユーティリティ
│   └── types/           # TypeScript型定義
├── public/              # 静的ファイル
└── package.json
```

### 主要コンポーネント

- `YouTubePlayer`: YouTubeプレイヤーのラッパー
- `ABPointSelector`: A点/B点設定UI
- `LoopSettings`: 再生速度・ループ回数設定
- `useYouTubePlayer`: YouTube API統合フック
- `useABLoop`: ABループロジックフック

## 📄 ライセンス

MIT License

## 🙏 免責事項

本ツールはYouTube公式APIを使用しており、YouTubeの利用規約に従ってご利用ください。
動画のコンテンツに関する権利は、それぞれの投稿者に帰属します。

---

**開発**: Claude Codeを活用した個人開発プロジェクト
**URL**: https://your-domain.com
