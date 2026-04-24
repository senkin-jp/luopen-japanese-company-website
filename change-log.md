# Change Log

## 2026-04-24

- 将网站重构为 **SENKIN株式会社** 跨境电商官网（商务导向），完全日文化。
  - 公司定位：**TikTok電商を軸としたクロスボーダーEC運営会社**（对应市场：日本・米国・南米）。
  - `app/layout.tsx`：元数据改为 SENKIN，加入日文 title / description / keywords（TikTok Shop・クロスボーダーEC 等），移除 `@vercel/analytics`。
  - 导航改为 8 个锚点：`HOME / ABOUT / BUSINESS / BRANDS / PRODUCTS / PARTNER / COMPANY / CONTACT`。
- 重写 / 新增日文内容组件：
  - `components/hero.tsx`（HOME）：主标题・副标题・会社紹介・3 CTA（事業内容 / パートナー / お問い合わせ）＋ 市场标签。
  - `components/about.tsx`（ABOUT）：3 ハイライト + 业务摘要。
  - `components/business.tsx`（BUSINESS）：4 ピラー（TikTok電商運営 / TikTok電商孵化 / ブランド代運営 / 卸売チャネル）。
  - `components/brands.tsx`（BRANDS）：TAJEZZO（日本販売パートナー）／時行（取扱ブランド）／catchwind（取扱ブランド）。
  - `components/products.tsx`（PRODUCTS）：展示のみ、价格・购买按钮全撤除，统一追加 `※詳細はお問い合わせください`。
  - `components/partner.tsx`（PARTNER）：ブランドオーナー／メーカー／ECセラー／コンテンツクリエイター 募集。
  - `components/company.tsx`（COMPANY）：会社概要テーブル（银行・签证・商谈用）。
  - `components/contact.tsx`（CONTACT）：必須 4 项表单（会社名 / 担当者名 / メール / 内容）＋ 连络信息，submit 时通过 `mailto:` 调起邮箱（适配静态托管）。
  - `components/footer.tsx`：改为 SENKIN + サイトマップ + LEGAL リンク（特商法／プライバシー）。
  - `components/legal-layout.tsx`：法务页面通用布局。
- 新增静态页面：
  - `app/legal/page.tsx`：**特定商取引法に基づく表記**。
  - `app/privacy/page.tsx`：**プライバシーポリシー**。
- 删除不再使用的旧组件：`concept.tsx` / `featured-brand.tsx` / `new-brands.tsx` / `partners.tsx` / `shop-cta.tsx` / `video-story.tsx`。
- `package.json`：移除 `@vercel/analytics` 依赖（避免 `/_vercel/insights/script.js` 404 噪音）。

## 2026-04-18

- 配置 `next.config.mjs`：启用 `output: "export"` 静态导出，新增 `basePath` / `assetPrefix`（默认 `/luopen-japanese-company-website`，可由 `NEXT_PUBLIC_BASE_PATH` 覆盖），开启 `trailingSlash` 以适配 GitHub Pages 项目子路径托管。
- 新增 GitHub Actions 工作流 `.github/workflows/deploy.yml`：使用 pnpm 安装依赖、调用 `actions/configure-pages` 注入 `base_path`、`pnpm run build` 生成 `out/`、追加 `.nojekyll`、通过 `actions/upload-pages-artifact` 与 `actions/deploy-pages` 自动部署到 GitHub Pages。
- 新增 `pnpm-lock.yaml`，并在 `.gitignore` 中忽略静态导出产物 `out/`。
