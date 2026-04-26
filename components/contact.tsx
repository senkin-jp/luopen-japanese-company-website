"use client"

// CONTACT セクション。
// 必須項目：会社名 / 担当者名 / メールアドレス / お問い合わせ内容。
// 静的サイト（GitHub Pages）ではサーバーがないため、
// Formspree のエンドポイントへ JSON POST してメール通知を受け取る。

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Mail, MapPin, Building2, Send, Globe } from "lucide-react"

// Formspree で発行したフォーム URL（環境変数で上書き可能：CI / プレビュー用）。
const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "https://formspree.io/f/xkokeljp"

// フォームデータの型。必須項目のみで構成する。
type ContactForm = {
  company: string
  name: string
  email: string
  content: string
}

// 送信状態（ボタン無効化・メッセージ表示に使用）。
type SubmitStatus = "idle" | "loading" | "success" | "error"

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

  // 送信中・成功・失敗の UI 制御用。
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle")
  const [errorMessage, setErrorMessage] = useState<string>("")

  // フィールド変更ハンドラ。
  // input / textarea 共通で利用できるよう Union 型で受け取る。
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // 再入力時は成功・エラー表示をリセットする。
    if (submitStatus === "success" || submitStatus === "error") {
      setSubmitStatus("idle")
      setErrorMessage("")
    }
  }

  // 送信ハンドラ：Formspree に JSON で POST する。
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitStatus("loading")
    setErrorMessage("")

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company: form.company,
          name: form.name,
          email: form.email,
          message: form.content,
          _replyto: form.email,
          _subject: `[お問い合わせ] ${form.company} / ${form.name} 様`,
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        errors?: Array<{ message?: string }>
      }

      if (response.ok && data.ok !== false) {
        setSubmitStatus("success")
        setForm({ company: "", name: "", email: "", content: "" })
      } else {
        setSubmitStatus("error")
        const msg =
          data.errors?.map((err) => err.message).filter(Boolean).join(" ") ||
          data.error ||
          "送信に失敗しました。時間をおいて再度お試しください。"
        setErrorMessage(msg)
      }
    } catch {
      setSubmitStatus("error")
      setErrorMessage(
        "ネットワークエラーが発生しました。接続をご確認のうえ、再度お試しください。"
      )
    }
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

          {/* 右：お問い合わせフォーム（Formspree 経由で送信） */}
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
                disabled={submitStatus === "loading"}
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm disabled:opacity-50"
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
                disabled={submitStatus === "loading"}
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm disabled:opacity-50"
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
                disabled={submitStatus === "loading"}
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm disabled:opacity-50"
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
                disabled={submitStatus === "loading"}
                className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-y disabled:opacity-50"
              />
            </div>

            {/* 成功・エラーメッセージ */}
            {submitStatus === "success" && (
              <p className="text-sm text-green-700 dark:text-green-400" role="status">
                送信が完了しました。内容を確認のうえ、担当より折り返しご連絡いたします。
              </p>
            )}
            {submitStatus === "error" && errorMessage && (
              <p className="text-sm text-destructive" role="alert">
                {errorMessage}
              </p>
            )}

            {/* 送信ボタン */}
            <button
              type="submit"
              disabled={submitStatus === "loading"}
              className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-primary text-primary-foreground font-medium tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:pointer-events-none"
            >
              {submitStatus === "loading" ? "送信中…" : "送信する"}
              <Send className="w-4 h-4" />
            </button>

            {/* 送信に関する注意書き */}
            <p className="text-xs text-muted-foreground leading-relaxed pt-2">
              ※ フォーム送信は Formspree 経由で行われます。初回送信時は Formspree
              から確認メールが届く場合があります。
              <br />
              ※ 営業日3日以内にご返信いたします。
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
