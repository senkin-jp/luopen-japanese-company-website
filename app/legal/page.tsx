// 特定商取引法に基づく表記ページ。
// 本サイトは商品のオンライン販売を行わないが、信頼性・コンプライアンス観点で
// 特商法に準ずる情報開示をコーポレートサイト上で行う。

import type { Metadata } from "next"
import {
  LegalLayout,
  LegalSection,
  LegalRow,
} from "@/components/legal-layout"

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | SENKIN株式会社",
  description:
    "SENKIN株式会社の特定商取引法に基づく表記ページです。事業者情報、事業内容、連絡先等を記載しています。",
}

export default function LegalPage() {
  return (
    <LegalLayout
      title="特定商取引法に基づく表記"
      subtitle="SPECIFIED COMMERCIAL TRANSACTIONS ACT"
      updatedAt="2026年4月"
    >
      {/* 冒頭注記：本サイトが販売機能を持たないことを明示 */}
      <LegalSection heading="本表記について">
        <p>
          本ページは、SENKIN株式会社が運営するコーポレートサイトにおける
          事業者情報の開示を目的としています。
          本サイトは商品・サービスのオンライン販売を行わない情報提供サイトですが、
          お取引先様・行政機関・金融機関等からのご確認に資するため、
          特定商取引法に基づく表記に準拠した形で事業者情報を掲載しています。
        </p>
      </LegalSection>

      {/* 事業者情報 */}
      <LegalSection heading="事業者情報">
        <dl>
          <LegalRow label="販売業者">SENKIN株式会社</LegalRow>
          <LegalRow label="運営責任者">代表取締役</LegalRow>
          <LegalRow label="所在地">
            〒557-0015
            <br />
            大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室
          </LegalRow>
          <LegalRow label="お問い合わせ">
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
            <br />
            ※ お電話でのお問い合わせは、メールにて事前にお問い合わせ時間を調整させていただきます。
          </LegalRow>
          <LegalRow label="事業内容">
            TikTok Shopを軸としたクロスボーダーEC運営／TikTok電商孵化／
            ブランド代運営／卸売チャネル（対応市場：日本・米国・南米）
          </LegalRow>
        </dl>
      </LegalSection>

      {/* 取引条件（本サイトには販売機能がないため、対面取引に関する旨のみ記載） */}
      <LegalSection heading="取引条件">
        <dl>
          <LegalRow label="販売価格">
            本サイト上では商品の販売および価格表示を行っておりません。
            お取引の価格につきましては、お問い合わせフォームよりご連絡の上、個別にご案内いたします。
          </LegalRow>
          <LegalRow label="商品代金以外の必要料金">
            お取引ごとに個別にご案内いたします。
          </LegalRow>
          <LegalRow label="お支払い方法">
            銀行振込など、お取引内容に応じて個別にご案内いたします。
          </LegalRow>
          <LegalRow label="お支払い時期">
            お取引内容に応じて個別にご案内いたします。
          </LegalRow>
          <LegalRow label="商品引渡時期">
            お取引内容に応じて個別にご案内いたします。
          </LegalRow>
          <LegalRow label="返品・交換について">
            本サイトは販売機能を備えておりません。お取引後の返品・交換等につきましては、
            個別契約に定める条件に従います。
          </LegalRow>
        </dl>
      </LegalSection>
    </LegalLayout>
  )
}
