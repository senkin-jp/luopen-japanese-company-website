/**
 * Content-Security-Policy および関連セキュリティメタタグ用の定数。
 * GitHub Pages ではレスポンスヘッダーで CSP を付けにくいため、
 * `app/layout.tsx` の <head> に http-equiv の meta として注入する。
 *
 * 許可ドメインは本サイトの実装に合わせる：
 * - Formspree（お問い合わせ POST）
 * - Google Fonts（next/font）
 * - Unsplash（商品・ブランド画像）
 * - hCaptcha（任意：`NEXT_PUBLIC_HCAPTCHA_SITE_KEY` 設定時）
 */

const hcaptchaSiteKey = process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY

/** hCaptcha を有効にする場合に追加する frame-src / connect-src 用ホスト */
const hcaptchaFrameSrc =
  " https://newassets.hcaptcha.com https://sentry.hcaptcha.com"
const hcaptchaConnectSrc =
  " https://hcaptcha.com https://*.hcaptcha.com"

/**
 * 本番用の Content-Security-Policy 文字列を組み立てる。
 */
export function buildContentSecurityPolicy(): string {
  const enableHcaptcha =
    typeof hcaptchaSiteKey === "string" && hcaptchaSiteKey.length > 0

  const frameExtra = enableHcaptcha ? hcaptchaFrameSrc : ""
  const connectExtra = enableHcaptcha ? hcaptchaConnectSrc : ""

  // 開発時は Next の HMR / source map が eval を使うことがあるため unsafe-eval を許可する。
  const isDev = process.env.NODE_ENV === "development"
  const devEval = isDev ? " 'unsafe-eval'" : ""

  const scriptSrc = enableHcaptcha
    ? `'self' 'unsafe-inline'${devEval} https://js.hcaptcha.com`
    : `'self' 'unsafe-inline'${devEval}`

  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self' https://formspree.io",
    "frame-ancestors 'self'",
    `frame-src 'self'${frameExtra}`,
    "img-src 'self' data: blob: https://images.unsplash.com https://cdn.shopify.com",
    "font-src 'self' data: https://fonts.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    `script-src ${scriptSrc}`,
    `connect-src 'self' https://formspree.io https://api.formspree.io${connectExtra}`,
    "upgrade-insecure-requests",
  ]

  return directives.join("; ")
}

/** layout の <meta httpEquiv> 用のエントリ型 */
export type SecurityMetaEntry = {
  httpEquiv: string
  content: string
}

/**
 * `<head>` に並べるセキュリティ用 meta タグの配列。
 * Content-Security-Policy は http-equiv で指定する（ヘッダーと併用時は厳しい方が優先されることが多い）。
 */
export function getSecurityMetaTagsForHead(): SecurityMetaEntry[] {
  const csp = buildContentSecurityPolicy()
  const tags: SecurityMetaEntry[] = [
    { httpEquiv: "Content-Security-Policy", content: csp },
    { httpEquiv: "X-Frame-Options", content: "SAMEORIGIN" },
    { httpEquiv: "Referrer-Policy", content: "strict-origin-when-cross-origin" },
    { httpEquiv: "X-Content-Type-Options", content: "nosniff" },
    {
      httpEquiv: "Permissions-Policy",
      content: "camera=(), microphone=(), geolocation=(), payment=()",
    },
  ]
  return tags
}
