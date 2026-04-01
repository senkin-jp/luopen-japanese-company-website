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
  title: '拓海商貿株式会社 | Takumi Trading Co., Ltd.',
  description: '都市生活とアウトドアの価値を融合し、機能性とデザイン性を兼ね備えたバッグとライフスタイルプロダクトを日本市場へ届けます。',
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
