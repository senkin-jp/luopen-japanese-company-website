"use client"

// PRODUCTS セクション。
// 展示のみ（価格・購入ボタンは一切表示しない）、使用シーン説明を含む。
// 各カードの末尾に「※詳細はお問い合わせください」を統一文言として表示する。

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

// 取扱商品の構造。
// - name: 商品名
// - brand: 所属ブランド
// - scene: 使用シーン説明（指示書要件）
// - description: 商品概要
// - image: 使用画像
const products = [
  {
    name: "TAJEZZO N6mini",
    brand: "TAJEZZO",
    scene: "通勤・通学・街歩きなど、毎日の都市移動に。",
    description:
      "ミニマルな外観と高い収納性を兼ね備えたコンパクトモデル。日常のあらゆるシーンに寄り添います。",
    image:
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=700&q=80",
  },
  {
    name: "TAJEZZO N2",
    brand: "TAJEZZO",
    scene: "移動の多いビジネスシーンや旅先に。",
    description:
      "軽快さを重視したショルダースタイル。必要なものをコンパクトにまとめられる実用性を備えています。",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700&q=80",
  },
  {
    name: "TAJEZZO N6S",
    brand: "TAJEZZO",
    scene: "通勤・通学・短距離移動のデイリーユースに。",
    description:
      "ミニマルさと収納力のバランスに優れたデイリーバッグ。シンプルなスタイリングに自然になじみます。",
    image:
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=700&q=80",
  },
  {
    name: "TAJEZZO N13",
    brand: "TAJEZZO",
    scene: "都市から旅先まで、幅広いライフスタイルに。",
    description:
      "都市的なルックスと旅先での実用性を両立。長時間の使用にも配慮した設計が特徴です。",
    image:
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=700&q=80",
  },
  {
    name: "時行 トレッキングポール",
    brand: "時行",
    scene: "登山・トレッキング・フィールドワークに。",
    description:
      "安定した歩行を支える実用性重視のトレッキングポール。長時間のアウトドア利用にも適しています。",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=700&q=80",
  },
  {
    name: "catchwind アウトドアアイウェア",
    brand: "catchwind",
    scene: "ランニング・サイクリング・アウトドアアクティビティに。",
    description:
      "風や光、砂ぼこりから視界を守り、快適な視認性を保つアウトドア用アイウェア。機能性とスポーティーなデザインを両立。",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&q=80",
  },
]

export function Products() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="products" className="py-24 md:py-32 bg-secondary">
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
            PRODUCTS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">取扱商品</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社で取り扱う主要商品をご紹介します。
            本ページは商品のご紹介を目的としており、販売・購入機能は設けておりません。
            具体的な価格・在庫・お取引条件につきましては、
            お問い合わせフォームよりご連絡ください。
          </p>
        </motion.div>

        {/* 商品グリッド */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>

        {/* 最下部の統一説明 */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          ※ 詳細は
          <a href="#contact" className="underline underline-offset-4 mx-1">
            お問い合わせ
          </a>
          ください。
        </p>
      </div>
    </section>
  )
}

// 個別商品カード。
// 商品画像 + ブランドバッジ + 商品名 + 使用シーン + 説明文 の構成。
// 価格・購入ボタンは一切表示しない（指示書要件）。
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
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group bg-card border border-border overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-square overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {/* ブランドバッジ */}
        <p className="text-[10px] tracking-[0.25em] text-muted-foreground mb-2">
          {product.brand}
        </p>
        <h3 className="font-medium text-base mb-2">{product.name}</h3>
        <p className="text-xs text-muted-foreground mb-3">
          使用シーン：{product.scene}
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
          {product.description}
        </p>
        <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
          ※ 詳細はお問い合わせください
        </p>
      </div>
    </motion.div>
  )
}
