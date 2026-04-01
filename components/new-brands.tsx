"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const newBrands = [
  {
    number: "01",
    name: "時行",
    nameEn: "SHIKOU",
    description:
      "時行は、登山やトレッキングシーンに寄り添う実用性を重視したブランドです。安定した使用感と携行性を兼ね備えた登山用品を通じて、自然の中での移動をより快適に支えます。",
    product: "時行 トレッキングポール",
    productDesc:
      "登山やトレッキング時の安定した歩行を支える、実用性に優れた登山杖です。",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
  },
  {
    number: "02",
    name: "catchwind",
    nameEn: "CATCHWIND",
    description:
      "catchwindは、アウトドアシーンにおける視界の快適性と保護性を追求するブランドです。機能性とスポーティーなデザイン性を兼ね備えたアイウェアを通じて、自然の中での体験価値を高めます。",
    product: "catchwind 護目鏡",
    productDesc:
      "風や光、砂ぼこりなどから視界を守り、快適性を高めるアウトドア用アイウェアです。",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
  },
] as const

export function NewBrands() {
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
            NEW BRANDS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            新たなブランド展開
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-pretty">
            今後の取扱ブランドとして、新たに2つのブランドをご紹介予定です。
            それぞれ異なる魅力と専門性を持ち、日本市場に向けて順次展開を進めてまいります。
          </p>
        </motion.div>

        <div className="space-y-24">
          {newBrands.map((brand, index) => (
            <BrandItem key={brand.name} brand={brand} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BrandItem({
  brand,
  index,
}: {
  brand: (typeof newBrands)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        isEven ? "" : "lg:grid-flow-dense"
      }`}
    >
      <div className={isEven ? "" : "lg:col-start-2"}>
        <p className="text-sm tracking-[0.3em] text-muted-foreground mb-2">
          BRAND {brand.number}
        </p>
        <h3 className="font-serif text-3xl md:text-4xl mb-6">{brand.name}</h3>
        <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
          {brand.description}
        </p>

        <div className="bg-secondary p-6">
          <h4 className="font-medium mb-2">{brand.product}</h4>
          <p className="text-sm text-muted-foreground">{brand.productDesc}</p>
        </div>
      </div>

      <div className={isEven ? "" : "lg:col-start-1 lg:row-start-1"}>
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <img
            src={brand.image}
            alt={brand.name}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </motion.div>
  )
}
