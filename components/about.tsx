"use client"

// ABOUT セクション。
// 会社定位・事業概要・想定顧客の 3 点セットで、
// 「クロスボーダーEC × TikTok運営 × 多市場」の軸を明確に伝える。

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Globe2, Layers, Users } from "lucide-react"

// ABOUT 本文を構成する 3 つのハイライト。
// アイコンは会社の事業性格を簡潔に視覚化するために使用。
const highlights = [
  {
    icon: Globe2,
    title: "クロスボーダーEC運営会社",
    description:
      "日本・米国・南米の各市場を横断する越境EC事業を専門とし、現地ニーズと越境ロジスティクスの双方を踏まえた運営を行います。",
  },
  {
    icon: Layers,
    title: "TikTok Shopを軸とした事業設計",
    description:
      "TikTok Shopを主戦場とし、動画コンテンツ・ライブコマース・広告運用を組み合わせたブランド成長の仕組みを構築します。",
  },
  {
    icon: Users,
    title: "多様な顧客・パートナー",
    description:
      "メーカー、ブランドホルダー、EC事業者、コンテンツクリエイターなど、越境ECに関わる法人・個人をパートナーとして支援します。",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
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
            ABOUT
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">会社紹介</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社は、
            <strong className="text-foreground font-medium">
              TikTok電商を軸としたクロスボーダーEC運営会社
            </strong>
            です。
            日本市場におけるTikTok Shop運営を主力としながら、
            米国・南米を含むグローバルなEC展開を支援し、
            ブランドの越境ECビジネスを総合的にサポートしています。
          </p>
        </motion.div>

        {/* 3 ハイライトカード */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-card border border-border p-8 hover:shadow-lg transition-shadow"
              >
                <Icon className="w-7 h-7 mb-5 text-foreground" />
                <h3 className="font-serif text-xl mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* 事業サマリー：バンク審査・ビザ更新などで必要になる、 */}
        {/* 会社の業態が一行で伝わるステートメントを下部に配置する。 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 border-l-4 border-primary bg-secondary p-8 md:p-10 max-w-4xl mx-auto"
        >
          <p className="text-sm tracking-[0.25em] text-muted-foreground mb-3">
            BUSINESS SUMMARY
          </p>
          <p className="text-base md:text-lg leading-relaxed text-pretty">
            当社は、<strong>日本市場向けTikTok Shop運営</strong>を中核に据え、
            <strong>米国・南米市場</strong>への展開を進める
            <strong>クロスボーダーEC運営会社</strong>です。
            EC運営、TikTok電商孵化、ブランド代運営、卸売チャネルの
            4領域を通じて、ブランドの越境EC事業を支援しています。
          </p>
        </motion.div>
      </div>
    </section>
  )
}
