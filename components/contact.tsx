"use client"

// CONTACT セクション。
// 必須項目：会社名 / 担当者名 / メールアドレス / お問い合わせ内容。
// 静的サイト（GitHub Pages）上で完結させるため、
// 送信処理は mailto: リンクで既存メールクライアントを起動する方式で実装する。
// ※ 将来、フォーム送信サービス（Formspree・Basin 等）連携への差し替えは可能。

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, MapPin, Building2, Send, Globe } from "lucide-react"

// フォームデータの型。必須項目のみで構成する。
type ContactForm = {
  company: string
  name: string
  email: string
  content: string
}

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  // 入力値のステート管理。
  const [form, setForm] = useState<ContactForm>({
    company: "",
    name: "",
    email: "",
    content: "",
  })

  // フィールド変更ハンドラ。
  // input / textarea 共通で利用できるよう Union 型で受け取る。
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // 送信ハンドラ：
  // 静的サイトではサーバー送信が行えないため、フォーム内容をメール本文に整形して
  // mailto: プロトコルでユーザーのメールクライアントを起動する。
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `[お問い合わせ] ${form.company} / ${form.name} 様`
    )
    const body = encodeURIComponent(
      [
        `会社名: ${form.company}`,
        `ご担当者名: ${form.name}`,
        `メールアドレス: ${form.email}`,
        "",
        "■ お問い合わせ内容",
        form.content,
      ].join("\n")
    )
    window.location.href = `mailto:info@senkin.jp?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* セクション見出し */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            CONTACT
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">お問い合わせ</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            TikTok Shop運営、ブランド支援、卸売、パートナー協業など、
            事業に関するご相談はこちらのフォームよりお気軽にご連絡ください。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.3fr] gap-10 lg:gap-14">
          {/* 左：連絡先情報カード */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-secondary p-6">
              <Building2 className="w-5 h-5 mb-3 text-muted-foreground" />
              <p className="text-xs tracking-[0.2em] text-muted-foreground mb-2">
                Company
              </p>
              <p className="font-medium">SENKIN株式会社</p>
              <p className="text-sm text-muted-foreground">
                SENKIN Co., Ltd.
              </p>
            </div>

            <div className="bg-secondary p-6">
              <MapPin className="w-5 h-5 mb-3 text-muted-foreground" />
              <p className="text-xs tracking-[0.2em] text-muted-foreground mb-2">
                Address
              </p>
              <p className="font-medium leading-relaxed">
                〒557-0015
                <br />
                大阪府大阪市西成区花園南
                <br />
                二丁目7番-8 泰山ビル510室
              </p>
            </div>

            <div className="bg-secondary p-6">
              <Mail className="w-5 h-5 mb-3 text-muted-foreground" />
              <p className="text-xs tracking-[0.2em] text-muted-foreground mb-2">
                Email
              </p>
              <a
                href="mailto:info@senkin.jp"
                className="font-medium hover:underline"
              >
                info@senkin.jp
              </a>
            </div>

            <div className="bg-secondary p-6">
              <Globe className="w-5 h-5 mb-3 text-muted-foreground" />
              <p className="text-xs tracking-[0.2em] text-muted-foreground mb-2">
                Website
              </p>
              <a
                href="https://www.senkin.jp"
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:underline"
              >
                www.senkin.jp
              </a>
            </div>
          </motion.div>

          {/* 右：お問い合わせフォーム */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-card border border-border p-6 md:p-8 space-y-5"
          >
            {/* 会社名（必須） */}
            <div>
              <label htmlFor="company" className="block text-sm font-medium mb-2">
                会社名 <span className="text-destructive">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                value={form.company}
                onChange={handleChange}
                placeholder="例）株式会社サンプル"
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>

            {/* 担当者名（必須） */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                ご担当者名 <span className="text-destructive">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="例）山田 太郎"
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>

            {/* メールアドレス（必須） */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                メールアドレス <span className="text-destructive">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="例）contact@example.com"
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>

            {/* お問い合わせ内容（必須） */}
            <div>
              <label htmlFor="content" className="block text-sm font-medium mb-2">
                お問い合わせ内容 <span className="text-destructive">*</span>
              </label>
              <textarea
                id="content"
                name="content"
                required
                rows={6}
                value={form.content}
                onChange={handleChange}
                placeholder="お問い合わせ内容をご記入ください"
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-y"
              />
            </div>

            {/* 送信ボタン */}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wider hover:bg-primary/90 transition-colors"
            >
              送信する
              <Send className="w-4 h-4" />
            </button>

            {/* 送信に関する注意書き */}
            <p className="text-xs text-muted-foreground leading-relaxed pt-2">
              ※ 送信ボタンを押すと、お使いのメールソフトが起動します。内容をご確認のうえ送信してください。
              <br />
              ※ 営業日3日以内にご返信いたします。
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
