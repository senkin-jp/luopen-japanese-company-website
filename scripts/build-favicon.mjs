#!/usr/bin/env node
/**
 * SENKIN 用の favicon.ico / Apple Touch アイコンを `public/favicon.svg` から生成する。
 * sharp でラスタライズし、to-ico でマルチ解像度 ICO を書き出す。
 *
 * 実行: pnpm run build:favicon
 */

import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"
import toIco from "to-ico"

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = join(__dirname, "..")
const publicDir = join(rootDir, "public")
const svgPath = join(publicDir, "favicon.svg")

/** @param {number} size */
async function rasterizeSvg(size) {
  const svg = readFileSync(svgPath)
  return sharp(svg).resize(size, size).png().toBuffer()
}

const buf16 = await rasterizeSvg(16)
const buf32 = await rasterizeSvg(32)
const buf48 = await rasterizeSvg(48)

const icoBuffer = await toIco([buf16, buf32, buf48])
writeFileSync(join(publicDir, "favicon.ico"), icoBuffer)

await sharp(readFileSync(svgPath))
  .resize(180, 180)
  .png()
  .toFile(join(publicDir, "apple-touch-icon.png"))

console.log("Wrote public/favicon.ico, public/apple-touch-icon.png")
