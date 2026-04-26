#!/usr/bin/env node
/**
 * SENKIN 用のラスタファビコンと Apple Touch アイコンを `public/favicon.svg` から生成する。
 * sharp のみ使用（to-ico は監査上脆弱な transitive 依存のため廃止）。
 *
 * 実行: pnpm run build:favicon
 */

import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, "..")
const publicDir = join(rootDir, "public")
const svgPath = join(publicDir, "favicon.svg")

/** @param {number} size */
async function writePngFromSvg(size, outName) {
  const svg = readFileSync(svgPath)
  await sharp(svg).resize(size, size).png().toFile(join(publicDir, outName))
}

await writePngFromSvg(16, "favicon-16x16.png")
await writePngFromSvg(32, "favicon-32x32.png")

await sharp(readFileSync(svgPath))
  .resize(180, 180)
  .png()
  .toFile(join(publicDir, "apple-touch-icon.png"))

console.log(
  "Wrote public/favicon-16x16.png, public/favicon-32x32.png, public/apple-touch-icon.png",
)
