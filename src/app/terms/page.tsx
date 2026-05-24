import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">利用規約</h1>

          <div className="prose prose-blue max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">1. はじめに</h2>
              <p className="text-gray-700 leading-relaxed">
                本利用規約（以下、「本規約」）は、YouTube ABループツール（以下、「当サービス」）の利用条件を定めるものです。
                ユーザーの皆様には、本規約に同意いただいた上で当サービスをご利用いただきます。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">2. サービスの提供</h2>
              <p className="text-gray-700 leading-relaxed">
                当サービスは、YouTube動画のABループ再生機能を提供するWebアプリケーションです。
                当サービスは、原則として無料でご利用いただけます。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">3. ユーザーの責任</h2>
              <p className="text-gray-700 leading-relaxed mb-3">ユーザーは、以下の行為を行ってはなりません：</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>法令または本規約に違反する行為</li>
                <li>当サービスの正常な運営を妨げる行為</li>
                <li>他者の権利を侵害する行為</li>
                <li>不正な目的で当サービスを利用する行為</li>
                <li>YouTubeの利用規約に違反する行為</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">4. YouTubeの利用規約</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                当サービスは、YouTube APIを利用しています。ユーザーは、以下のYouTube利用規約を遵守する必要があります：
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>YouTubeの利用規約: <a href="https://www.youtube.com/t/terms" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://www.youtube.com/t/terms</a></li>
                <li>YouTube APIの利用規約: <a href="https://developers.google.com/youtube/terms/api-services-terms-of-service" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://developers.google.com/youtube/terms/api-services-terms-of-service</a></li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">5. 知的財産権</h2>
              <p className="text-gray-700 leading-relaxed">
                当サービスに関する知的財産権は、運営者に帰属します。
                ユーザーは、当サービスを通じてアクセスしたコンテンツ（YouTube動画等）の知的財産権を尊重する必要があります。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">6. 免責事項</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                当サービスは、以下についていかなる責任も負いません：
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>当サービスの利用により生じた損害</li>
                <li>YouTube動画の内容や品質</li>
                <li>当サービスの中断や停止</li>
                <li>ユーザーが保存したデータの消失</li>
                <li>第三者の行為による損害</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">7. サービスの変更・停止</h2>
              <p className="text-gray-700 leading-relaxed">
                運営者は、事前の通知なく当サービスの内容を変更・追加・削除したり、当サービスの全部または一部を停止したりすることができるものとします。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">8. 規約の変更</h2>
              <p className="text-gray-700 leading-relaxed">
                運営者は、本規約を随時変更できるものとします。
                変更後の本規約は、当サービスに掲載された時点で効力を生じるものとします。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">9. 準拠法</h2>
              <p className="text-gray-700 leading-relaxed">
                本規約の解釈にあたっては、日本法を準拠法とします。
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">10. お問い合わせ</h2>
              <p className="text-gray-700 leading-relaxed">
                本規約に関するお問い合わせは、以下の連絡先までお願いします：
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
