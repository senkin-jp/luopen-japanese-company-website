// サイトフッター。
// 会社情報、サイトナビ、法的ページ（特商法・プライバシーポリシー）へのリンクを配置する。
// 電商機能は持たないため、旧 Shop CTA は撤去済み。

import Link from "next/link"

// メインナビ（ヘッダーと同じ 8 セクション）
const mainNav = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#business", label: "BUSINESS" },
  { href: "#brands", label: "BRANDS" },
  { href: "#products", label: "PRODUCTS" },
  { href: "#partner", label: "PARTNER" },
  { href: "#company", label: "COMPANY" },
  { href: "#contact", label: "CONTACT" },
]

// 法務・コンプライアンスリンク
const legalNav = [
  { href: "/legal/", label: "特定商取引法に基づく表記" },
  { href: "/privacy/", label: "プライバシーポリシー" },
]

export function Footer() {
  return (
    <footer className="py-14 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10">
          {/* 会社ブロック */}
          <div>
            <p className="text-lg font-medium tracking-wider mb-2">
              SENKIN株式会社
            </p>
            <p className="text-sm text-primary-foreground/60 mb-4">
              SENKIN Co., Ltd.
            </p>
            <p className="text-sm text-primary-foreground/70 leading-relaxed max-w-md mb-4">
              TikTok Shopを軸としたクロスボーダーEC運営会社。
              日本・米国・南米市場におけるEC運営・ブランド支援・卸売チャネル構築を展開しています。
            </p>
            {/* 連絡先ブロック：銀行・ビザ・お取引時の確認用途で活用される情報 */}
            <ul className="space-y-1 text-sm text-primary-foreground/70">
              <li>
                〒557-0015 大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室
              </li>
              <li>
                Email：
                <a
                  href="mailto:info@senkin.jp"
                  className="hover:text-primary-foreground underline underline-offset-4"
                >
                  info@senkin.jp
                </a>
              </li>
              <li>
                Web：
                <a
                  href="https://www.senkin.jp"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary-foreground underline underline-offset-4"
                >
                  www.senkin.jp
                </a>
              </li>
            </ul>
          </div>

          {/* サイトナビ */}
          <nav aria-label="site navigation">
            <p className="text-xs tracking-[0.25em] text-primary-foreground/50 mb-4">
              SITE MAP
            </p>
            <ul className="space-y-2">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 法務リンク */}
          <nav aria-label="legal navigation">
            <p className="text-xs tracking-[0.25em] text-primary-foreground/50 mb-4">
              LEGAL
            </p>
            <ul className="space-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* コピーライト */}
        <div className="border-t border-primary-foreground/10 mt-10 pt-8 text-center">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} SENKIN株式会社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
