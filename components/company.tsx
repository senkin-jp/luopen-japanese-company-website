"use client"

// COMPANY セクション（会社概要）。
// 銀行口座開設・ビザ更新・商談時の提示資料として必要となる基本情報を
// 定義リスト形式で明確に掲載する。

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

// 会社概要の項目。
// 所在地やメールアドレスは取材時に差し替え可能なよう、配列として定義する。
// - link: 値を外部リンク／mailto として描画したい場合に指定（指定がなければ純テキスト）。
// - linkLabel: リンクとして表示する文言（省略時は link と同じ値を表示）。
type InfoRow = {
  label: string
  value: string
  link?: string
  linkLabel?: string
}

const infoRows: InfoRow[] = [
  { label: "会社名", value: "SENKIN株式会社（SENKIN Co., Ltd.）" },
  {
    label: "事業内容",
    value:
      "TikTok Shopを軸としたクロスボーダーEC運営／TikTok電商孵化／ブランド代運営／卸売チャネル",
  },
  {
    label: "対応市場",
    value: "日本市場 / 米国市場 / 南米市場",
  },
  {
    label: "主な取扱・提携ブランド",
    value: "TAJEZZO（日本販売パートナー）／時行（取扱ブランド）／catchwind（取扱ブランド）",
  },
  {
    label: "本社所在地",
    value:
      "〒557-0015 大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室",
  },
  {
    label: "公式サイト",
    value: "https://www.senkin.jp",
    link: "https://www.senkin.jp",
    linkLabel: "www.senkin.jp",
  },
  {
    label: "お問い合わせ",
    value: "info@senkin.jp",
    link: "mailto:info@senkin.jp",
    linkLabel: "info@senkin.jp",
  },
]

export function Company() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="company" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* セクション見出し */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            COMPANY
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">会社情報</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社の会社情報および事業内容です。
            銀行・行政手続・お取引先様のご確認用途にもご利用いただけます。
          </p>
        </motion.div>

        {/* 会社情報テーブル（定義リスト形式） */}
        <motion.dl
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card border border-border divide-y divide-border"
        >
          {infoRows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr]"
            >
              <dt className="bg-secondary/60 p-5 md:p-6 text-sm font-medium tracking-wide">
                {row.label}
              </dt>
              <dd className="p-5 md:p-6 text-sm text-foreground/90 leading-relaxed break-words">
                {row.link ? (
                  <a
                    href={row.link}
                    target={row.link.startsWith("http") ? "_blank" : undefined}
                    rel={
                      row.link.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    {row.linkLabel ?? row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
