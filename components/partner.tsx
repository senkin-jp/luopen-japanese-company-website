"use client"

// PARTNER セクション。
// 「募集対象」と「当社と組むメリット」を明記し、
// ブランドオーナー・製造業者・EC セラー・コンテンツクリエイターを広く募集する。

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Factory, Store, Video, Building2, ArrowRight } from "lucide-react"

// 募集対象のカード定義。
// 各カードはアイコン + ターゲット名 + 解説文で構成する。
const targets = [
  {
    icon: Building2,
    title: "ブランドオーナー",
    subtitle: "Brand Owner",
    description:
      "自社ブランドを日本・米国・南米市場へ展開したいブランドホルダー。TikTok Shopを中心に越境ECでのブランド成長を一緒に目指します。",
  },
  {
    icon: Factory,
    title: "メーカー／製造業者",
    subtitle: "Manufacturer",
    description:
      "高品質な商品を供給できるメーカー。EC販売・卸売の両チャネルを通じて、安定した販路拡大をサポートします。",
  },
  {
    icon: Store,
    title: "EC事業者／セラー",
    subtitle: "E-Commerce Seller",
    description:
      "TikTok Shopや各種ECモールで販売を行うセラー。運営代行・仕入れ・コンテンツ支援など、越境ECを共に成長させるパートナーを募集します。",
  },
  {
    icon: Video,
    title: "コンテンツクリエイター",
    subtitle: "Content Creator",
    description:
      "TikTokを中心に影響力を持つクリエイター／ライバー。ブランドとのコラボレーションや TikTok Shop アフィリエイトで継続的な協業を進めます。",
  },
]

export function Partner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="partner" className="py-24 md:py-32 bg-background">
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
            PARTNER
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">パートナー募集</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社は、TikTok Shopを中心とした
            クロスボーダーEC事業の成長を共に目指すパートナーを広く募集しています。
            ブランド展開、商品供給、EC運営、コンテンツ制作など、
            幅広い領域での協業が可能です。
          </p>
        </motion.div>

        {/* 募集対象 4 カード */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {targets.map((target, index) => {
            const Icon = target.icon
            return (
              <motion.div
                key={target.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
                className="bg-card border border-border p-8 hover:shadow-lg transition-shadow"
              >
                <Icon className="w-7 h-7 mb-5 text-foreground" />
                <h3 className="font-serif text-xl mb-1">{target.title}</h3>
                <p className="text-xs tracking-[0.25em] text-muted-foreground mb-4">
                  {target.subtitle}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {target.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA：お問い合わせへ誘導 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-14"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wider hover:bg-primary/90 transition-colors"
          >
            パートナー協業のご相談
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
