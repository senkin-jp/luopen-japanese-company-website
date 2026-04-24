// 法務系ページ（特商法 / プライバシーポリシー）用の共通レイアウト。
// サイトのヘッダーとフッターを再利用しつつ、コンテンツ領域を読み物向けの
// シンプルな余白設計で表示する。

import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

import { Footer } from "@/components/footer"

type LegalLayoutProps = {
  // ページタイトル（例：特定商取引法に基づく表記）
  title: string
  // 英語のサブ見出し（例：Specified Commercial Transactions Act）
  subtitle: string
  // 最終更新日。サイト運用時の差し替えが容易なよう props 化。
  updatedAt: string
  // ページ本文
  children: ReactNode
}

// 法務ページ用のシェル。
// トップへ戻るリンク、大見出し、本文、共通フッターを提供する。
export function LegalLayout({
  title,
  subtitle,
  updatedAt,
  children,
}: LegalLayoutProps) {
  return (
    <main className="min-h-screen bg-background">
      {/* 簡易ヘッダー：トップへ戻るリンクのみ */}
      <header className="border-b border-border bg-background">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-lg font-medium tracking-wider">SENKIN株式会社</span>
            <span className="text-[10px] tracking-[0.2em] text-muted-foreground">
              CROSS-BORDER EC · TIKTOK SHOP
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            トップへ戻る
          </Link>
        </div>
      </header>

      {/* 本文コンテナ */}
      <article className="max-w-4xl mx-auto px-6 lg:px-12 py-16 md:py-24">
        <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
          {subtitle}
        </p>
        <h1 className="font-serif text-3xl md:text-4xl mb-3">{title}</h1>
        <p className="text-xs text-muted-foreground mb-12">
          最終更新日：{updatedAt}
        </p>

        {/* 本文本体（prose 的な余白を手動で管理） */}
        <div className="space-y-8 text-sm md:text-base leading-relaxed text-foreground/90">
          {children}
        </div>
      </article>

      <Footer />
    </main>
  )
}

// 各セクションの見出し + 本文のユーティリティコンポーネント。
// 法務ページで共通に用いる、見出し + 説明 のブロック表現。
export function LegalSection({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <section>
      <h2 className="font-serif text-xl md:text-2xl mb-4 pb-2 border-b border-border">
        {heading}
      </h2>
      <div className="space-y-3 text-foreground/80">{children}</div>
    </section>
  )
}

// 表形式の項目表示（特商法ページ用）。
// 「項目名 / 内容」の 2 カラム表示を標準化する。
export function LegalRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-6 py-4 border-b border-border last:border-0">
      <dt className="text-sm font-medium">{label}</dt>
      <dd className="text-sm text-foreground/80 leading-relaxed">{children}</dd>
    </div>
  )
}
