"use client"

// PRODUCTS セクション。
// オンラインストア（https://shop.senkin.jp）の取扱商品を紹介し、各商品から購入ページへご案内する。
// 価格は税込表示。在庫・配送・返品等の条件は、ストア内の各ポリシーに従う。

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const SHOP_URL = "https://shop.senkin.jp"
const SHOP_IMAGE_BASE = "https://cdn.shopify.com/s/files/1/1023/4848/9000/files/"

// 取扱商品の構造。
// - name: 商品名 / brand: ブランド / scene: 使用シーン / description: 商品概要
// - price: 税込価格（円） / image: Shopify 上の画像ファイル名 / handle: ストア内の商品ページ識別子
const products = [
  {
    name: "ナクシュ スポーツサングラス TR90フレーム",
    brand: "ナクシュ",
    scene: "サイクリング・ランニングなどのスポーツシーンに。",
    description:
      "TR90フレームとPCレンズを採用した、約38gの軽量スポーツサングラス。",
    price: 2680,
    image: "27ee700b46054f2f868a1dfba797fc67_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "ナクシュ-スポーツサングラス-tr90フレーム-pcレンズ-約38g-サイクリング-ランニング用",
  },
  {
    name: "TAJEZZO N7L リュック 25L",
    brand: "TAJEZZO",
    scene: "通勤・通学・出張・旅行に。",
    description:
      "25L容量でポーチ1L付き。CORDURA素材でPC収納にも対応するブラックのリュック。",
    price: 28880,
    image: "e34ad91bf2754ce2acb2e515531be37b_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "tajezzo-n7l-リュック-25l-ポーチ1l付き-cordura素材-pc収納-ブラック",
  },
  {
    name: "TAJEZZO N9 レッグバッグ",
    brand: "TAJEZZO",
    scene: "街歩きやサイクリングなど、身軽に動きたい日に。",
    description:
      "約300gの軽量レッグバッグ。CORDURA素材で、ウエストは90〜145cmで調節できます。",
    price: 12880,
    image: "2a632a87994b41dda4d69226ca08b2f4_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "tajezzo-n9-レッグバッグ-約300g-cordura素材-ウエスト調節90-145cm-ブラック",
  },
  {
    name: "TAJEZZO N12 バックパック 17L",
    brand: "TAJEZZO",
    scene: "通勤・通学・旅行に。",
    description:
      "17L容量でPC収納に対応。撥水仕様のバックパック。",
    price: 16880,
    image: "58f86a59b89940ab8a1c0683bf7cde0e_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "tajezzo-n12-バックパック-17l-pc収納-通勤-通学-旅行-撥水",
  },
  {
    name: "TAJEZZO N10 ボストンバッグ 35L",
    brand: "TAJEZZO",
    scene: "旅行・ジムに。",
    description:
      "35L容量の2WAYボストンバッグ。ショルダーストラップ付き。",
    price: 17880,
    image: "1e2f6273151e4098b7c5bf1c8c022a91_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "tajezzo-n10-ボストンバッグ-35l-2way-ショルダーストラップ付き-旅行-ジム用-ブラック",
  },
  {
    name: "TAJEZZO N12 PRO バックパック 20L",
    brand: "TAJEZZO",
    scene: "通勤・出張・旅行に。",
    description:
      "20L容量のブラックのバックパック。",
    price: 36822,
    image: "505b794346944be99245d5935b278e00_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "tajezzo-n12-pro-バックパック-20l-ブラック-通勤-出張-旅行",
  },
  {
    name: "SHIXING トレッキングポール 3Kカーボン",
    brand: "SHIXING（時行）",
    scene: "登山・トレッキングに。",
    description:
      "3Kカーボン製で伸縮57〜120cm、約159g。レバーロック式のトレッキングポール（1本）。",
    price: 2580,
    image: "e0d4bc77036c451d8dab309f4d1ce983_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "shixing-トレッキングポール-3kカーボン-伸縮57-120cm-約159g-レバーロック-1本",
  },
  {
    name: "SHIXING 探跡 トレッキングポール 7075",
    brand: "SHIXING（時行）",
    scene: "登山・トレッキングに。",
    description:
      "7075アルミ製の3段伸縮（63〜135cm）。コルクグリップのトレッキングポール（1本）。",
    price: 1980,
    image: "56dd52ba6a334f4392e39828e2eee5c8_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "shixing-探跡-トレッキングポール-7075アルミ-3段伸縮63-135cm-コルクグリップ-1本",
  },
  {
    name: "SHIXING 折りたたみトレッキングポール 5段式",
    brand: "SHIXING（時行）",
    scene: "登山・トレッキングで、持ち運びやすさを重視する方に。",
    description:
      "5段式で収納時は約35cm。長さ105〜120cm、約189gの折りたたみトレッキングポール（1本）。",
    price: 2180,
    image: "b72b7a60e45b433695ec87f2bd34ad0d_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "shixing-折りたたみトレッキングポール-5段式-収納約35cm-長さ105-120cm-約189g-1本",
  },
  {
    name: "CATCH WIND スポーツサングラス TR90",
    brand: "CATCH WIND",
    scene: "ランニング・サイクリング・アウトドアに。",
    description:
      "TR90フレームでインナーフレーム付き。レッドのスポーツサングラス。",
    price: 2480,
    image: "cd87673a9c074a40a7b72dca8ab20b55_tplv-aphluv4xwc-origin-jpeg.jpg",
    handle: "catch-wind-スポーツサングラス-tr90フレーム-インナーフレーム付き-レッド",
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
            SENKIN株式会社のオンラインストアで取り扱う主な商品をご紹介します。
            ご購入は各商品の「購入する」からオンラインストアへお進みください。
            法人のお取引・卸売のご相談は、お問い合わせフォームよりご連絡ください。
          </p>
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-8 bg-foreground text-background px-8 py-3 text-sm tracking-wider hover:opacity-90 transition-opacity"
          >
            オンラインストアを見る
          </a>
        </motion.div>

        {/* 商品グリッド */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.handle} product={product} index={index} />
          ))}
        </div>

        {/* 最下部の案内 */}
        <p className="text-center text-sm text-muted-foreground mt-12">
          ※ 在庫・配送・返品等の条件は、
          <a
            href={`${SHOP_URL}/policies/legal-notice`}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 mx-1"
          >
            特定商取引法に基づく表記
          </a>
          をご確認ください。
        </p>
      </div>
    </section>
  )
}

// 個別商品カード。
// 商品画像 + ブランド + 商品名 + 使用シーン + 説明文 + 税込価格 + 購入ボタン の構成。
function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const productUrl = `${SHOP_URL}/products/${product.handle}`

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
          src={`${SHOP_IMAGE_BASE}${product.image}?width=700`}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        {/* ブランド */}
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
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between gap-4">
          <p className="text-base font-medium">
            ¥{product.price.toLocaleString("ja-JP")}
            <span className="text-xs text-muted-foreground ml-1">（税込）</span>
          </p>
          <a
            href={productUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-foreground text-background px-5 py-2 text-xs tracking-wider hover:opacity-90 transition-opacity"
          >
            購入する
          </a>
        </div>
      </div>
    </motion.div>
  )
}
