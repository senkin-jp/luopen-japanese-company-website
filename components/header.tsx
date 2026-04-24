"use client"

// グローバルヘッダー。
// サイト全体に固定表示され、8 つのセクションへのアンカーリンクを提供する。
// スクロール位置によって背景と境界線のスタイルを切り替え、トップのヒーロー上では透過、
// それ以降は背景色＋ブラーで可読性を確保する。

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

// ナビゲーションは要件書に準拠した 8 セクション構成。
// 外部ページ（特商法・プライバシーポリシー）はフッターにのみ配置する。
const navItems = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#business", label: "BUSINESS" },
  { href: "#brands", label: "BRANDS" },
  { href: "#products", label: "PRODUCTS" },
  { href: "#partner", label: "PARTNER" },
  { href: "#company", label: "COMPANY" },
  { href: "#contact", label: "CONTACT" },
]

export function Header() {
  // スクロール状態：閾値（50px）を超えたら背景を描画する。
  const [isScrolled, setIsScrolled] = useState(false)
  // モバイル用ドロワーの開閉状態。
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // スクロール量の監視。頻繁に発火するがスタイル切替のみなので素朴に実装する。
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* ロゴ：クリックでトップへ戻る */}
          <Link href="#home" className="flex flex-col leading-tight">
            <span className="text-lg font-medium tracking-wider">SENKIN株式会社</span>
            <span className="text-[10px] tracking-[0.2em] text-muted-foreground">
              CROSS-BORDER EC · TIKTOK SHOP
            </span>
          </Link>

          {/* デスクトップナビゲーション */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* モバイルトグル */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* モバイルナビゲーション：開いている時のみ描画 */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="flex flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors border-b border-border last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
