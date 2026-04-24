"use client"

// HOME セクション（ヒーロー）。
// 「日本市場向け TikTok 電商運営会社」であることを一目で伝えるファーストビュー。
// 指示書に基づき、主見出し・副見出し・会社紹介文・3 つの CTA ボタンを配置する。

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Handshake, MessageSquare } from "lucide-react"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* 背景グリッド：企業らしい静けさを演出する装飾 */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* アニメーション光源（左上） */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary-foreground/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      {/* アニメーション光源（右下） */}
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary-foreground/5 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        {/* 英文社名：ブランドアイデンティティ */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-primary-foreground/60 text-sm tracking-[0.3em] mb-6"
        >
          SENKIN CO., LTD.
        </motion.p>

        {/* 主見出し：事業定位（TikTok 電商 × クロスボーダー EC） */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6 text-balance"
        >
          日本市場向け
          <br className="md:hidden" />
          TikTok電商運営会社
        </motion.h1>

        {/* 副見出し：対応市場と提供価値 */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-primary-foreground/80 text-base md:text-xl max-w-3xl mx-auto leading-relaxed mb-8 text-pretty"
        >
          TikTok Shopを中心に、日本・米国・南米市場における
          EC運営・ブランド展開・販売チャネル構築を支援します。
        </motion.p>

        {/* 会社紹介リード */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-primary-foreground/60 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-12 text-pretty"
        >
          SENKIN株式会社は、クロスボーダーECに特化し、
          TikTok電商を軸にブランドの成長を支援する運営会社です。
        </motion.p>

        {/* 3 つの CTA：事業内容 / パートナー募集 / お問い合わせ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#business"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary font-medium tracking-wider hover:bg-primary-foreground/90 transition-colors"
          >
            事業内容を見る
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#partner"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-medium tracking-wider hover:bg-primary-foreground/10 transition-colors"
          >
            <Handshake className="w-4 h-4" />
            パートナー募集
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-medium tracking-wider hover:bg-primary-foreground/10 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            お問い合わせ
          </Link>
        </motion.div>

        {/* 対応マーケットのラベル：銀行・ビザ審査時のエビデンスとして重要 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mt-14 text-[11px] md:text-xs tracking-[0.25em] text-primary-foreground/60"
        >
          <span>JAPAN MARKET</span>
          <span>US MARKET</span>
          <span>LATIN AMERICA MARKET</span>
        </motion.div>
      </div>

      {/* スクロールインジケーター */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-px h-16 bg-primary-foreground/30" />
      </motion.div>
    </section>
  )
}
