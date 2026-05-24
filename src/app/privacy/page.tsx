import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">プライバシーポリシー</h1>

          <div className="prose prose-blue max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">1. はじめに</h2>
              <p className="text-gray-700 leading-relaxed">
                YouTube ABループツール（以下、「当サービス」）は、ユーザーのプライバシーを尊重し、個人情報保護に努めています。
                本ポリシーは、当サービスにおける個人情報の取り扱いについて説明します。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">2. 収集する情報</h2>
              <p className="text-gray-700 leading-relaxed mb-3">当サービスでは、以下の情報を収集する場合があります：</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>ローカルストレージデータ:</strong> プリセット（A点、B点、ループ回数等）はブラウザのローカルストレージに保存されます。このデータはユーザーのブラウザ内にのみ保存され、サーバーには送信されません。</li>
                <li><strong>アクセス解析データ:</strong> Google Analyticsを使用して、アクセス数、使用デバイス、地域等の統計データを収集しています。</li>
                <li><strong>Cookieデータ:</strong> Google AnalyticsとGoogle AdSenseがCookieを使用する場合があります。</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">3. 個人情報の利用目的</h2>
              <p className="text-gray-700 leading-relaxed mb-3">収集した情報は、以下の目的で使用します：</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>サービスの提供と改善</li>
                <li>アクセス解析と統計</li>
                <li>広告配信</li>
                <li>技術的な問題の解決</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">4. 第三者への開示</h2>
              <p className="text-gray-700 leading-relaxed mb-3">当サービスは、以下の場合を除き、第三者に個人情報を開示しません：</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>ユーザーの同意がある場合</li>
                <li>法令に基づき開示が要求された場合</li>
                <li>人の生命、身体、財産の保護に必要である場合</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">5. Googleサービスの使用</h2>
              <p className="text-gray-700 leading-relaxed mb-3">当サービスでは、以下のGoogleサービスを使用しています：</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Google Analytics:</strong> アクセス解析のためのツール</li>
                <li><strong>Google AdSense:</strong> 広告配信のためのツール</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                これらのサービスはGoogleのプライバシーポリシーに従ってデータを収集・使用する可能性があります。
                詳細は<a href="https://policies.google.com/privacy" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">Googleのプライバシーポリシー</a>をご確認ください。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">6. データの保存期間</h2>
              <p className="text-gray-700 leading-relaxed">
                ローカルストレージのデータは、ユーザーがブラウザのデータを削除するまで保持されます。
                Google Analyticsのデータは、Googleのポリシーに従って管理されます。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">7. プライバシーポリシーの変更</h2>
              <p className="text-gray-700 leading-relaxed">
                当サービスは、本ポリシーを随時更新する場合があります。
                変更後のポリシーは、本ページに掲載された時点で効力を生じるものとします。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">8. お問い合わせ</h2>
              <p className="text-gray-700 leading-relaxed">
                本ポリシーに関するお問い合わせは、以下の連絡先までお願いします：
              </p>
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <p className="text-gray-700">メール: contact@your-domain.com</p>
              </div>
            </section>

            <section className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                最終更新日: 2026年5月24日
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
