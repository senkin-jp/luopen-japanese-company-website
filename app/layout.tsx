import type { Metadata } from 'next'
import { Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google'
import { withBasePath } from '@/lib/base-path'
import { getSecurityMetaTagsForHead } from '@/lib/csp'
import './globals.css'

// 日本語メインの本文書体（サンセリフ）
const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: '--font-sans',
  weight: ['300', '400', '500', '700'],
})

// 見出し・キービジュアルで使う明朝系書体
const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
})

// コーポレートサイトの SEO / SNS シェア用メタデータ。
// 指示書のキーワード（TikTok Shop / クロスボーダーEC / 日本市場 / EC運営 / ブランド支援）を盛り込み、
// 銀行・ビザ・商談などで第三者が確認した際にも事業内容が一目で伝わる内容にする。
export const metadata: Metadata = {
  title: 'SENKIN株式会社 | TikTok Shopを軸としたクロスボーダーEC運営会社',
  // タブ・アドレスバー用ファビコン（public/ 配下）。SVG と PNG（16/32）を併用。
  icons: {
    icon: [
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon-16x16.png'), sizes: '16x16', type: 'image/png' },
      { url: withBasePath('/favicon-32x32.png'), sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      {
        url: withBasePath('/apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  description:
    'SENKIN株式会社は、TikTok Shopを軸とした日本・米国・南米市場向けのクロスボーダーEC運営会社です。EC運営、アカウント孵化、ブランド支援、卸売チャネルを通じて、ブランドの日本市場進出と海外展開を支援します。',
  keywords: [
    'TikTok Shop',
    'クロスボーダーEC',
    '越境EC',
    '日本市場',
    'EC運営',
    'ブランド支援',
    'SENKIN株式会社',
    'TikTok電商',
  ],
  openGraph: {
    title: 'SENKIN株式会社 | TikTok Shopを軸としたクロスボーダーEC運営会社',
    description:
      'TikTok Shopを中心に、日本・米国・南米市場におけるEC運営・ブランド展開・販売チャネル構築を支援するクロスボーダーEC運営会社です。',
    locale: 'ja_JP',
    type: 'website',
    siteName: 'SENKIN株式会社',
    url: 'https://www.senkin.jp',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // CSP 等は http-equiv の meta が必要（metadata.other は name= になるため使用しない）。
  const securityMeta = getSecurityMetaTagsForHead()

  return (
    <html lang="ja">
      <head>
        {securityMeta.map(({ httpEquiv, content }) => (
          <meta key={httpEquiv} httpEquiv={httpEquiv} content={content} />
        ))}
      </head>
      <body className={`${notoSansJP.variable} ${notoSerifJP.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
