// 特定商取引法に基づく表記ページ。
// オンラインストア（https://shop.senkin.jp）での販売条件と、事業者情報を表示する。
// ストア内の「特定商取引法に基づく表記」と内容を一致させること。

import type { Metadata } from "next"
import {
  LegalLayout,
  LegalSection,
  LegalRow,
} from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | SENKIN株式会社",
  description:
    "SENKIN株式会社の特定商取引法に基づく表記ページです。事業者情報、オンラインストアでの販売条件、連絡先等を記載しています。",
}

export default function LegalPage() {
  return (
    <LegalLayout
      title="特定商取引法に基づく表記"
      subtitle="SPECIFIED COMMERCIAL TRANSACTIONS ACT"
      updatedAt="2026年12月"
    >
      <LegalSection heading="本表記について">
        <p>
          本ページは、SENKIN株式会社の事業者情報と、オンラインストア
          （https://shop.senkin.jp）での販売条件を表示するものです。
          ストア内の「特定商取引法に基づく表記」も併せてご確認ください。
          法人向けの卸売・運営支援などのお取引につきましては、
          お問い合わせのうえ、個別にご案内いたします。
        </p>
      </LegalSection>

      {/* 事業者情報 */}
      <LegalSection heading="事業者情報">
        <dl>
          <LegalRow label="販売業者">SENKIN株式会社</LegalRow>
          <LegalRow label="運営統括責任者">LUO PENG</LegalRow>
          <LegalRow label="所在地">
            〒557-0015
            <br />
            大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室
          </LegalRow>
          <LegalRow label="電話番号">
            080-6659-6999
            <br />
            受付時間：平日 10:00〜18:00（土日祝日・年末年始を除く）
          </LegalRow>
          <LegalRow label="メールアドレス">info@senkin.jp</LegalRow>
          <LegalRow label="公式サイト">
            <a
              href="https://www.senkin.jp"
              className="underline underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              www.senkin.jp
            </a>
          </LegalRow>
          <LegalRow label="オンラインストア">
            <a
              href="https://shop.senkin.jp"
              className="underline underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              shop.senkin.jp
            </a>
          </LegalRow>
          <LegalRow label="事業内容">
            TikTok Shopを軸としたクロスボーダーEC運営／TikTok電商孵化／
            ブランド代運営／卸売チャネル（対応市場：日本・米国・南米）
          </LegalRow>
        </dl>
      </LegalSection>

      {/* 取引条件（オンラインストア） */}
      <LegalSection heading="取引条件（オンラインストア）">
        <dl>
          <LegalRow label="販売価格">
            各商品ページに税込価格で表示しています。
          </LegalRow>
          <LegalRow label="商品代金以外の必要料金">
            送料は全国一律800円（税込）です。ご注文金額（税込）が10,000円以上の場合は送料無料です。
            銀行振込・コンビニ払いをご利用の場合の振込手数料等は、お客様のご負担となる場合があります。
            そのほかの決済手数料は当社が負担します。
          </LegalRow>
          <LegalRow label="お支払い方法">
            クレジットカード決済ほか、ご注文手続き画面に表示されるお支払い方法をご利用いただけます。
          </LegalRow>
          <LegalRow label="お支払い時期">
            ご注文確定時にお支払いが確定します。
            （銀行振込・コンビニ払いは、ご注文手続き画面に記載の期限までにお支払いください。）
          </LegalRow>
          <LegalRow label="商品の引渡し時期">
            ご注文確定後、2営業日以内に発送いたします。発送後、通常3〜5営業日でお届けします。
            在庫状況等により遅れる場合は、メールでご連絡します。
          </LegalRow>
          <LegalRow label="返品・交換について">
            商品に不良・破損がある場合、または誤った商品をお届けした場合は、
            商品到着後7日以内にメールでご連絡ください。当社負担で交換または返金いたします。
            お客様のご都合による返品は、未使用・未開封の商品に限り、商品到着後7日以内にご連絡いただいた場合にお受けします。
            この場合の返送料はお客様のご負担となります。詳細は
            <a
              href="https://shop.senkin.jp/policies/refund-policy"
              className="underline underline-offset-4"
              target="_blank"
              rel="noreferrer"
            >
              返品・返金ポリシー
            </a>
            をご確認ください。
          </LegalRow>
          <LegalRow label="法人のお取引">
            卸売・運営支援などの法人向けのお取引は、価格・条件を個別にご案内いたします。
          </LegalRow>
        </dl>
      </LegalSection>
    </LegalLayout>
  )
}
