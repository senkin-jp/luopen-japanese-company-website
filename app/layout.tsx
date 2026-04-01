import type { Metadata } from 'next'
import { Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const notoSansJP = Noto_Sans_JP({ 
  subsets: ["latin"],
  variable: '--font-sans',
  weight: ['300', '400', '500', '700']
})

const notoSerifJP = Noto_Serif_JP({ 
  subsets: ["latin"],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'SENKIN株式会社 | 日本市場向けクロスボーダーEC',
  description: 'SENKIN株式会社は日本市場に特化した越境EC企業です。TikTokを活用し、フィットネス・アウトドア分野の商品販売とブランド運営を支援しています。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${notoSerifJP.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
