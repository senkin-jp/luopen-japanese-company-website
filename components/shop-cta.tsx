"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ExternalLink } from "lucide-react"

export function ShopCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="tiktok" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-sm tracking-[0.3em] text-primary-foreground/60 mb-4">
            TIKTOK SHOP
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">販売チャネル</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-pretty">
            TikTokを活用した販売を軸に、コンテンツとECを融合した販売モデルを展開しています。現在、日本市場向けの販売体制を段階的に構築中です。
          </p>

          <div className="bg-primary-foreground/10 backdrop-blur-sm p-8 max-w-md mx-auto">
            <h3 className="font-medium mb-4">TikTok Shop</h3>
            <p className="text-sm text-primary-foreground/70 mb-6">
              商品ラインアップや最新情報は、TikTok Shop よりご覧いただけます。
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary-foreground text-primary font-medium tracking-wider hover:bg-primary-foreground/90 transition-colors"
            >
              SHOP NOW
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
