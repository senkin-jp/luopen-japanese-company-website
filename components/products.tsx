"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const products = [
  {
    name: "フィットネス用品",
    description: "トレーニングに必要な機能性と実用性を兼ね備えたアイテム。",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
  },
  {
    name: "アウトドア製品",
    description: "アクティブなシーンで活躍する高品質なギア。",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
  },
  {
    name: "スポーツウェア",
    description: "日常からアクティブシーンまで対応するウェア。",
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&q=80",
  },
  {
    name: "アクセサリー",
    description: "機能性を重視した実用的なアイテム。",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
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
          <h2 className="font-serif text-3xl md:text-4xl mb-6">取扱商品</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            フィットネス用品・アウトドア製品を中心に、機能性と実用性を重視した商品ラインアップを展開しています。日常からアクティブシーンまで幅広く対応する商品を取り扱っています。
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
