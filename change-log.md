# Change Log

## 2026-12-29（公開先を GitHub Pages に一本化）

- 公開先を GitHub Pages（https://senkin.jp）に合わせ、README の v0 / Vercel 向け記述とバッジ、`SECURITY.md` の Cloudflare 向けヘッダー案内、`.gitignore` の `.vercel/` をコメントアウトして痕跡を残した。
- 変更履歴にあった過去の `@vercel/analytics` 削除記録はコメントアウトして痕跡を残した。

## 2026-04-26（セキュリティ強化）

- **CSP / メタセキュリティ**：`lib/csp.ts` で Content-Security-Policy を組み立て、`app/layout.tsx` の `<head>` に `http-equiv` の meta で注入（Formspree / Google Fonts / Unsplash、任意で hCaptcha）。`X-Frame-Options` / `Referrer-Policy` / `X-Content-Type-Options` / `Permissions-Policy` も同様。開発時のみ `script-src` に `unsafe-eval`（Next HMR 用）。
- **お問い合わせ**：honeypot フィールド `_gotcha`、任意の **hCaptcha**（`NEXT_PUBLIC_HCAPTCHA_SITE_KEY` 設定時、`@hcaptcha/react-hcaptcha`）。送信 JSON に `h-captcha-response` を付与。
- **依存監査**：`to-ico` を削除（transitive に critical が残るため）。ファビコンは `sharp` のみで `favicon-16x16.png` / `favicon-32x32.png` を生成。`next` を **16.2.3** に更新。CI で `pnpm audit --audit-level=high` を実行。
- **Dependabot**：`.github/dependabot.yml` で週次 npm 更新。
- **未使用削除**：`recharts` と `components/ui/chart.tsx` を削除（`dangerouslySetInnerHTML` 経路の削減）。
- **デプロイ**：`pnpm install --frozen-lockfile` に変更。
- **プライバシーポリシー**：Formspree および任意の hCaptcha への委託を追記。
- **`SECURITY.md`**：運用チェックリストと脆弱性報告の案内。
- **GitHub Actions**：ビルド時に `NEXT_PUBLIC_HCAPTCHA_SITE_KEY` を Secrets から注入可能に。

## 2026-04-26

- **ファビコン**：SENKIN 向けコーポレートアイコン（濃紺地・白の「S」モノグラム・ゴールドのアーク）を `public/favicon.svg` に追加。
- **ラスタアイコン**：`scripts/build-favicon.mjs` で `favicon-16x16.png` / `favicon-32x32.png` および `apple-touch-icon.png`（180）を生成（後続で `to-ico` を廃止し PNG のみに変更、上記「セキュリティ強化」参照）。`pnpm run build` の前段で自動実行。
- **依存**：開発用に `sharp` を追加。`pnpm.onlyBuiltDependencies` に `sharp` を指定し CI でネイティブビルドが走るように設定。
- **`app/layout.tsx`**：`metadata.icons` で favicon / Apple Touch を明示（`withBasePath` で GitHub Pages 子パス対応）。
- **`lib/base-path.ts`**：`NEXT_PUBLIC_BASE_PATH` と同じ既定値でアセット URL にプレフィックスを付与。
- **`next.config.mjs`**：`NEXT_PUBLIC_BASE_PATH=""` のとき `basePath` / `assetPrefix` を空にできるよう変更（独自ドメイン配信向け）。
- 旧 `public/icon.svg`（Next デフォルト）を削除し、タブアイコンを SENKIN 用に一本化。

## 2026-04-24（Formspree お問い合わせ）

- `components/contact.tsx`：お問い合わせを **Formspree**（`https://formspree.io/f/xkokeljp`）へ JSON POST するよう変更。送信中・成功・失敗の表示、`_replyto` / `_subject` を付与。
- エンドポイントは `NEXT_PUBLIC_FORMSPREE_ENDPOINT` で上書き可能（デフォルトは上記 URL）。

## 2026-04-24（第二次更新）

- 更新公司的官方联系方式（PR #2 同分支追加提交）：
  - **会社名**：SENKIN株式会社（変更なし）
  - **住所**：〒557-0015 大阪府大阪市西成区花園南二丁目7番-8 泰山ビル510室（东京旧地址全替换）
  - **Email**：`info@senkin.jp`（从 `info@senkin.co.jp` 统一修改）
  - **公式サイト**：`https://www.senkin.jp` を COMPANY / CONTACT / Footer / 特商法 / プライバシーポリシーに掲載
- 影响文件：`app/layout.tsx`（OG URL/site name 補充）・`components/footer.tsx`・`components/company.tsx`・`components/contact.tsx`（Website カード追加）・`app/legal/page.tsx`・`app/privacy/page.tsx`

## 2026-04-24

- 将网站重构为 **SENKIN株式会社** 跨境电商官网（商务导向），完全日文化。
  - 公司定位：**TikTok電商を軸としたクロスボーダーEC運営会社**（对应市场：日本・米国・南米）。
  - `app/layout.tsx`：元数据改为 SENKIN，加入日文 title / description / keywords（TikTok Shop・クロスボーダーEC 等）。<!-- 移除 `@vercel/analytics`。 -->
  - 导航改为 8 个锚点：`HOME / ABOUT / BUSINESS / BRANDS / PRODUCTS / PARTNER / COMPANY / CONTACT`。
- 重写 / 新增日文内容组件：
  - `components/hero.tsx`（HOME）：主标题・副标题・会社紹介・3 CTA（事業内容 / パートナー / お問い合わせ）＋ 市场标签。
  - `components/about.tsx`（ABOUT）：3 ハイライト + 业务摘要。
  - `components/business.tsx`（BUSINESS）：4 ピラー（TikTok電商運営 / TikTok電商孵化 / ブランド代運営 / 卸売チャネル）。
  - `components/brands.tsx`（BRANDS）：TAJEZZO（日本販売パートナー）／時行（取扱ブランド）／catchwind（取扱ブランド）。
  - `components/products.tsx`（PRODUCTS）：展示のみ、价格・购买按钮全撤除，统一追加 `※詳細はお問い合わせください`。
  - `components/partner.tsx`（PARTNER）：ブランドオーナー／メーカー／ECセラー／コンテンツクリエイター 募集。
  - `components/company.tsx`（COMPANY）：会社概要テーブル（银行・签证・商谈用）。
  - `components/contact.tsx`（CONTACT）：必須 4 项表单（会社名 / 担当者名 / メール / 内容）＋ 连络信息（後続で Formspree 送信に変更、上記「Formspree」参照）。
  - `components/footer.tsx`：改为 SENKIN + サイトマップ + LEGAL リンク（特商法／プライバシー）。
  - `components/legal-layout.tsx`：法务页面通用布局。
- 新增静态页面：
  - `app/legal/page.tsx`：**特定商取引法に基づく表記**。
  - `app/privacy/page.tsx`：**プライバシーポリシー**。
- 删除不再使用的旧组件：`concept.tsx` / `featured-brand.tsx` / `new-brands.tsx` / `partners.tsx` / `shop-cta.tsx` / `video-story.tsx`。
- <!-- `package.json`：移除 `@vercel/analytics` 依赖（避免 `/_vercel/insights/script.js` 404 噪音）。 -->

## 2026-04-18

- 配置 `next.config.mjs`：启用 `output: "export"` 静态导出，新增 `basePath` / `assetPrefix`（默认 `/luopen-japanese-company-website`，可由 `NEXT_PUBLIC_BASE_PATH` 覆盖），开启 `trailingSlash` 以适配 GitHub Pages 项目子路径托管。
- 新增 GitHub Actions 工作流 `.github/workflows/deploy.yml`：使用 pnpm 安装依赖、调用 `actions/configure-pages` 注入 `base_path`、`pnpm run build` 生成 `out/`、追加 `.nojekyll`、通过 `actions/upload-pages-artifact` 与 `actions/deploy-pages` 自动部署到 GitHub Pages。
- 新增 `pnpm-lock.yaml`，并在 `.gitignore` 中忽略静态导出产物 `out/`。
