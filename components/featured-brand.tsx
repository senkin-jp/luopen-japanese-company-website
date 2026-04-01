"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function FeaturedBrand() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="brands" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            FEATURED BRAND
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            TAJEZZO
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            TAJEZZO は、都市生活に求められる機能性とミニマルな美しさを融合したバッグブランドです。
            収納力、使いやすさ、スタイリングへのなじみやすさを兼ね備え、
            通勤・通学・移動・旅行などさまざまな日常シーンに自然に寄り添います。
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-primary/5">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80"
                alt="TAJEZZO Bag"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
              BRAND STORY
            </p>
            <h3 className="font-serif text-2xl md:text-3xl mb-6">
              都市のための機能美。
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
              シンプルでありながら存在感のあるデザイン、実用性を重視した構造、
              そして現代的なライフスタイルに調和する世界観。
              それが TAJEZZO の魅力です。
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              都市的な感性と高い収納性、そして移動を快適にする実用性を通じて、
              日常そのものをアップデートする価値を提案します。
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
