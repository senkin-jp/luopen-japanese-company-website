"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
              ABOUT
            </p>
            <h2 className="font-serif text-3xl md:text-4xl mb-6">会社紹介</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80"
                alt="SENKIN 株式会社"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="space-y-6">
              <p className="text-foreground leading-relaxed text-pretty">
                SENKIN株式会社は、日本市場に特化した越境EC企業です。
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                フィットネスおよびアウトドア分野の商品を中心に、商品選定から販売、運営まで一貫した体制を構築し、ブランドの日本市場展開を支援しています。
              </p>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                特にTikTokを活用したコンテンツ型販売に注力し、商品価値を最大限に引き出す販売モデルを展開しています。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
