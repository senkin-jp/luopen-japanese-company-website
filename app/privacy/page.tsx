// プライバシーポリシーページ。
// コーポレートサイトとして必要な、個人情報の取扱いに関する基本方針を掲載する。

import type { Metadata } from "next"
import { LegalLayout, LegalSection } from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "プライバシーポリシー | SENKIN株式会社",
  description:
    "SENKIN株式会社のプライバシーポリシーです。個人情報の取得、利用目的、管理、第三者提供、お問い合わせ窓口等を記載しています。",
}

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="プライバシーポリシー"
      subtitle="PRIVACY POLICY"
      updatedAt="2026年4月26日"
    >
      {/* 基本方針 */}
      <LegalSection heading="基本方針">
        <p>
          SENKIN株式会社（以下「当社」といいます）は、
          当社が運営するコーポレートサイトおよび事業活動を通じてお客様より取得する個人情報について、
          関係法令およびガイドラインを遵守し、適切に取り扱うことをお約束します。
        </p>
      </LegalSection>

      {/* 個人情報の取得 */}
      <LegalSection heading="1. 個人情報の取得">
        <p>
          当社は、お問い合わせフォームのご利用、お取引、各種ご相談などの過程において、
          適法かつ公正な手段によって個人情報を取得します。
          取得する情報には、会社名、ご担当者名、メールアドレス、お問い合わせ内容などが含まれます。
        </p>
        <p className="pt-4">
          お問い合わせフォームの送信は、当社が利用する
          <strong> Formspree, Inc.</strong>
          （以下「Formspree」）のサーバーへ通信されます。
          Formspree は送信内容を処理し、当社が指定する通知先メールアドレスへ転送するために利用されます。
          Formspree の取扱いについては、同社のプライバシーポリシー
          （
          <a
            href="https://formspree.io/legal/privacy-policy/"
            className="underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            https://formspree.io/legal/privacy-policy/
          </a>
          ）をご参照ください。
        </p>
        <p className="pt-4">
          不正送信の防止のため、当社が設定する場合には
          <strong> hCaptcha</strong>
          （Intuition Machines, Inc.）による認証が表示されます。
          その際、hCaptcha が端末情報等を取得する場合があります。
          詳細は hCaptcha のプライバシーポリシーをご参照ください。
        </p>
      </LegalSection>

      {/* 利用目的 */}
      <LegalSection heading="2. 利用目的">
        <p>当社は、取得した個人情報を以下の目的のために利用します。</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>お問い合わせへのご回答および関連するご連絡のため</li>
          <li>
            TikTok Shop運営・ブランド支援・卸売等の事業に関するご提案・ご案内のため
          </li>
          <li>お取引先様との契約履行および業務遂行のため</li>
          <li>法令・ガイドラインの遵守および行政対応のため</li>
          <li>当社サービス・事業の品質向上および改善のため</li>
        </ul>
      </LegalSection>

      {/* 第三者提供 */}
      <LegalSection heading="3. 第三者提供">
        <p>
          当社は、以下のいずれかに該当する場合を除き、
          お客様の同意なく個人情報を第三者に提供することはありません。
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>法令に基づく場合</li>
          <li>人の生命、身体または財産の保護のために必要がある場合</li>
          <li>
            国の機関もしくは地方公共団体、またはその委託を受けた者が法令の定める事務を遂行することに協力する必要がある場合
          </li>
        </ul>
      </LegalSection>

      {/* 安全管理措置 */}
      <LegalSection heading="4. 安全管理措置">
        <p>
          当社は、個人情報の漏えい、滅失、毀損の防止およびその他個人情報の安全管理のため、
          適切な組織的・人的・物理的・技術的安全管理措置を講じます。
        </p>
      </LegalSection>

      {/* 開示・訂正等の請求 */}
      <LegalSection heading="5. 開示・訂正・利用停止等の請求">
        <p>
          お客様は、当社が保有する自己の個人情報について、
          開示、訂正、追加、削除、利用停止等を求めることができます。
          ご請求にあたっては、下記のお問い合わせ窓口までご連絡ください。
        </p>
      </LegalSection>

      {/* Cookie */}
      <LegalSection heading="6. Cookieおよびアクセス解析">
        <p>
          当社のウェブサイトでは、サービス向上を目的として、
          Cookieおよび類似の技術を利用する場合があります。
          お客様のブラウザ設定によりCookieの受け入れを制限することが可能です。
        </p>
      </LegalSection>

      {/* 改定 */}
      <LegalSection heading="7. 本ポリシーの改定">
        <p>
          当社は、法令の変更や事業内容の変化に応じて、
          本プライバシーポリシーを改定することがあります。
          改定後のプライバシーポリシーは、本ウェブサイトに掲載した時点で効力を生じます。
        </p>
      </LegalSection>

      {/* お問い合わせ */}
      <LegalSection heading="8. お問い合わせ窓口">
        <p>
          本ポリシーに関するお問い合わせ、ならびに個人情報の取扱いに関するご質問は、
          下記までご連絡ください。
        </p>
        <p className="pt-2">
          SENKIN株式会社
          <br />
          〒557-0015 大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室
          <br />
          メールアドレス：info@senkin.jp
          <br />
          公式サイト：
          <a
            href="https://www.senkin.jp"
            className="underline underline-offset-4"
            target="_blank"
            rel="noreferrer"
          >
            www.senkin.jp
          </a>
        </p>
      </LegalSection>
    </LegalLayout>
  )
}
