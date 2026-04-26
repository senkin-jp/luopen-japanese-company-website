"use client"

// お問い合わせフォーム用の任意 hCaptcha ウィジェット。
// サイトキーが未設定のときは何も描画せず、設定時のみクライアントで読み込む。

import HCaptcha from "@hcaptcha/react-hcaptcha"

type OptionalHCaptchaProps = {
  /** hCaptcha のサイトキー（未設定なら null / 空で非表示） */
  siteKey: string | undefined
  /** 検証成功時にトークンを親へ渡す */
  onVerify: (token: string) => void
  /** 期限切れ・リセット時 */
  onExpire: () => void
}

export function OptionalHCaptcha({
  siteKey,
  onVerify,
  onExpire,
}: OptionalHCaptchaProps) {
  if (!siteKey || siteKey.trim().length === 0) {
    return null
  }

  return (
    <div className="pt-1">
      <HCaptcha sitekey={siteKey} onVerify={onVerify} onExpire={onExpire} />
    </div>
  )
}
