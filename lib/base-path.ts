/**
 * 静的サイトのベースパス（GitHub Pages プロジェクトページ用）。
 * `next.config.mjs` の `repoBasePath` と同じ式に揃え、
 * `metadata.icons` 等でアセット URL を正しくプレフィックスする。
 */
export function getBasePath(): string {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH
  const repoBasePath =
    raw === "" ? "" : raw ?? "/luopen-japanese-company-website"
  return String(repoBasePath).replace(/\/$/, "")
}

/**
 * 先頭スラッシュ付きのパスに basePath を付与する。
 * @param path 例: "/favicon.svg"
 */
export function withBasePath(path: string): string {
  const base = getBasePath()
  const normalized = path.startsWith("/") ? path : `/${path}`
  if (!base) {
    return normalized
  }
  return `${base}${normalized}`
}
