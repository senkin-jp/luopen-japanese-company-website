/** @type {import('next').NextConfig} */

// GitHub Pages 部署使用的仓库名（项目页面会被托管在 https://<user>.github.io/<repo>/ 路径下）。
// 通过环境变量 NEXT_PUBLIC_BASE_PATH 注入；未设置则使用默认仓库名。
// 空文字列を明示するとルート配信（独自ドメインのみ等）で basePath を無効化できる。
const rawBase = process.env.NEXT_PUBLIC_BASE_PATH
const repoBasePath =
  rawBase === "" ? "" : rawBase ?? "/luopen-japanese-company-website"

const nextConfig = {
  // 启用 Next.js 的静态导出模式，构建时会在 out/ 目录下生成纯静态文件，
  // 这样可以直接部署到 GitHub Pages 等静态托管平台。
  output: "export",

  // 跳过 TypeScript 构建期错误（保留原有行为）。
  typescript: {
    ignoreBuildErrors: true,
  },

  // 在静态导出模式下 Next 的图片优化无法工作，必须关闭。
  images: {
    unoptimized: true,
  },

  // 为 GitHub Pages 项目页面（非 user/organization 主页）配置子路径前缀，
  // 否则 _next/static 等资源会因为路径不匹配而 404。
  basePath: repoBasePath,
  assetPrefix: repoBasePath,

  // 让所有路由生成带斜杠的目录结构（例如 /about/index.html），
  // 与 GitHub Pages 的静态文件托管行为更友好。
  trailingSlash: true,
}

export default nextConfig
