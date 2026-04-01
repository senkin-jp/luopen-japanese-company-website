"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const products = [
  {
    name: "TAJEZZO N6mini",
    description: "ミニマルな外観と高い収納性を兼ね備えた定番モデル。",
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&q=80",
  },
  {
    name: "TAJEZZO N2",
    description: "移動の多い日常にフィットする、軽快なショルダースタイル。",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
  },
  {
    name: "TAJEZZO N6S",
    description: "通勤・通学・短距離移動に適したバランスの良いモデル。",
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80",
  },
  {
    name: "TAJEZZO N13",
    description: "都市的なルックスと旅先での実用性を両立したデザイン。",
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&q=80",
  },
]

export function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="products" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            PRODUCTS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            TAJEZZO 商品展示
          </h2>
          <p className="text-muted-foreground">
            TAJEZZO の代表的なアイテムをご紹介します。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <h3 className="font-medium mb-2">{product.name}</h3>
      <p className="text-sm text-muted-foreground">{product.description}</p>
    </motion.div>
  )
}
