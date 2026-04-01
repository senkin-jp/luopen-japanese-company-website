"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="partners" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            PARTNERS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">提携について</h2>
          <p className="text-muted-foreground text-pretty">
            今後、複数ブランドとの連携を予定しており、日本市場における販売ネットワークを拡大していきます。
          </p>
        </motion.div>
      </div>
    </section>
  )
}
