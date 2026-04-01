"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const partners = [
  { name: "TAJEZZO" },
  { name: "時行" },
  { name: "catchwind" },
  { name: "PARTNER" },
  { name: "BRAND" },
  { name: "LIFESTYLE" },
]

export function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            PARTNER BRANDS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            取扱・提携ブランド
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-pretty">
            拓海商貿株式会社では、主力ブランドに加え、多様なアウトドア・ライフスタイル関連ブランドとの連携を進めています。
            各ブランドの個性と専門性を尊重しながら、日本市場にふさわしい形で順次ご紹介してまいります。
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="aspect-square bg-secondary flex items-center justify-center p-4 hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              <span className="text-sm font-medium tracking-wider text-center">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
