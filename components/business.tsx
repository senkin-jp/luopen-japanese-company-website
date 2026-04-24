"use client"

// BUSINESS セクション。
// 4 つの事業ピラーを明確化：
//   1. TikTok電商運営
//   2. TikTok電商孵化
//   3. ブランド代運営
//   4. 卸売チャネル

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ShoppingBag, Sprout, Rocket, Truck } from "lucide-react"

// 各事業ピラーの詳細。
// items はその事業における具体的な提供メニューを示し、
// 銀行・ビザ・商談等の第三者が読んでも業務内容が把握できる粒度で記述する。
const pillars = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "TikTok電商運営",
    subtitle: "TikTok Shop Operation",
    description:
      "TikTok Shopにおけるストア運営を包括的に支援します。ショートドラマや縦型動画、ライブ配信などのコンテンツ運営と広告運用を組み合わせ、データ分析に基づいた改善を継続的に行います。",
    items: [
      "TikTok Shop店舗運営・販売管理",
      "ショート動画・ライブコマース等のコンテンツ運営",
      "TikTok広告（TopView・In-Feed・Spark Ads 等）の運用",
      "販売・視聴データに基づく KPI 分析と改善",
    ],
  },
  {
    number: "02",
    icon: Sprout,
    title: "TikTok電商孵化",
    subtitle: "TikTok E-Commerce Incubation",
    description:
      "これからTikTok電商への参入を検討する事業者向けに、ゼロから立ち上げるためのインキュベーションを提供します。アカウント構築から運営オペレーションの内製化までを伴走支援します。",
    items: [
      "TikTokアカウント・ショップの開設と初期構築",
      "運営チームの採用・研修とオペレーション設計",
      "日本市場・海外市場に適した商品選定（選品）支援",
      "社内運営チームの立ち上げと運用マニュアル化",
    ],
  },
  {
    number: "03",
    icon: Rocket,
    title: "ブランド代運営",
    subtitle: "Brand Operation",
    description:
      "海外ブランドの日本市場進出や、国内ブランドの越境EC展開を総合的に代行します。ローカライズから販売戦略、EC運営までをワンストップで担います。",
    items: [
      "日本市場進出プランの策定とローカライズ",
      "TikTok Shop・各種ECモールにおける現地化運営",
      "ブランド訴求・販売戦略・価格設計",
      "受発注・カスタマー対応を含むEC運営全般の代行",
    ],
  },
  {
    number: "04",
    icon: Truck,
    title: "卸売チャネル",
    subtitle: "Wholesale Channel",
    description:
      "法人向けの卸売・流通チャネルを整備し、継続的な供給と販路拡大を支援します。短期的な販売にとどまらない、長期的な取引関係の構築を重視します。",
    items: [
      "法人向け卸売・BtoB販売チャネルの構築",
      "小売・EC事業者への販路拡大支援",
      "継続的な供給体制・在庫管理",
      "流通体系の最適化と長期パートナーシップ",
    ],
  },
]

export function Business() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="business" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* セクション見出し */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            BUSINESS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">事業内容</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社は、TikTok Shopを軸とした
            クロスボーダーEC運営会社として、
            <strong className="text-foreground font-medium">
              EC運営・孵化・ブランド代運営・卸売
            </strong>
            の4領域でブランドの成長を支援しています。
          </p>
        </motion.div>

        {/* 4 ピラー：2 カラムレイアウト */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

// BUSINESS セクションの各ピラーカード。
// タイトル + 説明 + 箇条書きメニューで構成し、
// 第三者が一目で業務の粒度を把握できるようにする。
function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const Icon = pillar.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-card p-8 hover:shadow-lg transition-shadow border border-border"
    >
      {/* ヘッダー：番号 + アイコン + タイトル */}
      <div className="flex items-start gap-4 mb-4">
        <span className="text-4xl font-light text-muted-foreground/40">
          {pillar.number}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <Icon className="w-5 h-5 text-foreground" />
            <h3 className="font-medium text-lg">{pillar.title}</h3>
          </div>
          <p className="text-xs tracking-[0.2em] text-muted-foreground">
            {pillar.subtitle}
          </p>
        </div>
      </div>

      {/* 本文説明 */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-5 text-pretty">
        {pillar.description}
      </p>

      {/* 提供メニュー一覧 */}
      <ul className="space-y-2">
        {pillar.items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm text-foreground/80"
          >
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
