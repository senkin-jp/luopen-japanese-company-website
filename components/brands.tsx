"use client"

// BRANDS セクション。
// 指示書に基づき以下 3 ブランドを日本販売パートナー / 取扱ブランドとして掲載する。
//   - TAJEZZO   … 日本販売パートナー
//   - 時行       … 取扱ブランド
//   - catchwind  … 取扱ブランド

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

// ブランド情報の型定義。
// relation は「日本販売パートナー」か「取扱ブランド」かを示すバッジ文言。
type Brand = {
  name: string
  nameEn: string
  relation: string
  description: string
  image: string
}

const brands: Brand[] = [
  {
    name: "TAJEZZO",
    nameEn: "TAJEZZO",
    relation: "日本販売パートナー",
    description:
      "都市生活に求められる機能性とミニマルな美しさを融合したバッグブランド。SENKIN株式会社は、TAJEZZOの日本市場における販売パートナーとして、TikTok Shopを中心に日本向けEC運営とブランド認知拡大を担当しています。",
    image:
      "https://cdn.shopify.com/s/files/1/1023/4848/9000/files/1e2f6273151e4098b7c5bf1c8c022a91_tplv-aphluv4xwc-origin-jpeg.jpg?width=900",
  },
  {
    name: "時行",
    nameEn: "SHIKOU",
    relation: "取扱ブランド",
    description:
      "登山・トレッキングシーンに寄り添う実用性重視のアウトドアブランド。クロスボーダーECチャネルを通じて、日本市場に向けてトレッキングポールなどのコア商品を展開しています。",
    image:
      "https://cdn.shopify.com/s/files/1/1023/4848/9000/files/e0d4bc77036c451d8dab309f4d1ce983_tplv-aphluv4xwc-origin-jpeg.jpg?width=900",
  },
  {
    name: "catchwind",
    nameEn: "CATCHWIND",
    relation: "取扱ブランド",
    description:
      "アウトドアシーンの視界快適性と保護性を追求するアイウェアブランド。TikTok Shopをはじめとする各種ECチャネルを通じて、日本市場への本格展開を進めています。",
    image:
      "https://cdn.shopify.com/s/files/1/1023/4848/9000/files/cd87673a9c074a40a7b72dca8ab20b55_tplv-aphluv4xwc-origin-jpeg.jpg?width=900",
  },
]

export function Brands() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="brands" className="py-24 md:py-32 bg-background">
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
            BRANDS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">取扱・提携ブランド</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            SENKIN株式会社は、クロスボーダーECを通じて複数のブランドと連携し、
            日本市場への販売パートナー・取扱代理として事業を展開しています。
            各ブランドの個性を尊重し、TikTok Shopを中心とした販売チャネルで
            認知と販売の両面を支援します。
          </p>
        </motion.div>

        {/* ブランドカード一覧：縦並びで各ブランドを大きく掲載する */}
        <div className="space-y-16 md:space-y-20">
          {brands.map((brand, index) => (
            <BrandRow key={brand.name} brand={brand} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ブランドカード行。
// 左右交互にイメージ／テキストを配置する 2 カラムレイアウト。
function BrandRow({ brand, index }: { brand: Brand; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
        isEven ? "" : "lg:grid-flow-dense"
      }`}
    >
      {/* テキスト側 */}
      <div className={isEven ? "" : "lg:col-start-2"}>
        {/* 関係性バッジ：日本販売パートナー／取扱ブランド */}
        <span className="inline-block text-xs tracking-[0.25em] px-3 py-1 border border-border bg-secondary text-muted-foreground mb-4">
          {brand.relation}
        </span>
        <h3 className="font-serif text-3xl md:text-4xl mb-2">{brand.name}</h3>
        <p className="text-xs tracking-[0.3em] text-muted-foreground mb-6">
          {brand.nameEn}
        </p>
        <p className="text-muted-foreground leading-relaxed text-pretty">
          {brand.description}
        </p>
      </div>

      {/* 画像側：グレースケールから着色へのホバーエフェクト */}
      <div className={isEven ? "" : "lg:col-start-1 lg:row-start-1"}>
        <div className="relative aspect-square overflow-hidden bg-secondary">
          <img
            src={brand.image}
            alt={brand.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </motion.div>
  )
}
