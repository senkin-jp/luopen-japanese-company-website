# Change Log

## 2026-04-18

- 配置 `next.config.mjs`：启用 `output: "export"` 静态导出，新增 `basePath` / `assetPrefix`（默认 `/luopen-japanese-company-website`，可由 `NEXT_PUBLIC_BASE_PATH` 覆盖），开启 `trailingSlash` 以适配 GitHub Pages 项目子路径托管。
- 新增 GitHub Actions 工作流 `.github/workflows/deploy.yml`：使用 pnpm 安装依赖、调用 `actions/configure-pages` 注入 `base_path`、`pnpm run build` 生成 `out/`、追加 `.nojekyll`、通过 `actions/upload-pages-artifact` 与 `actions/deploy-pages` 自动部署到 GitHub Pages。
- 新增 `pnpm-lock.yaml`，并在 `.gitignore` 中忽略静态导出产物 `out/`。
