#!/usr/bin/env node
/**
 * 扫描 public/images/wallpapers/ 下的分类文件夹，生成两份清单：
 *   - data/wallpapers.json     → 壁纸页（components/WallpaperGallery.vue）使用
 *   - data/wallpaper-paths.ts  → valaxy.config.ts 的 hero.urls / postList.defaultImage 使用
 *
 * 用法：pnpm sync:wallpapers
 * 也会作为 predev / prebuild 自动运行，所以平时把图丢进对应文件夹就行。
 *
 * 约定：
 *   - 分类 = public/images/wallpapers/ 下的一级子目录（支持任意名字，含中文）
 *   - 图片放在分类目录的直接子级，不支持再嵌套
 *   - 已知分类按固定顺序排列，未知分类跟在后面按名称排序
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const ROOT = process.cwd()
const SRC = path.join(ROOT, 'public', 'images', 'wallpapers')
const PREFERRED_ORDER = ['scenery', 'sky', 'city', 'daily', 'girls']
const IMAGE_RE = /\.(?:jpe?g|png|webp|avif)$/i

function sourceOf(file) {
  const bare = path.basename(file).replace(IMAGE_RE, '')
  if (bare === 'home-wallpaper')
    return 'https://sakura.valaxy.site/'
  const id = bare.replace(/^wallhaven-/, '')
  // 只对 wallhaven 命名推断来源，其它文件名不编造链接
  return bare.startsWith('wallhaven-') ? `https://wallhaven.cc/w/${id}` : ''
}

if (!fs.existsSync(SRC)) {
  console.error(`[wallpapers] 目录不存在：${SRC}`)
  process.exit(1)
}

const dirs = fs.readdirSync(SRC, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  // 跳过空目录，避免壁纸页出现 0 张的分类标签
  .filter((name) => {
    try {
      return fs.readdirSync(path.join(SRC, name)).some(file => IMAGE_RE.test(file))
    }
    catch {
      return false
    }
  })

const categories = [
  ...PREFERRED_ORDER.filter(cat => dirs.includes(cat)),
  ...dirs.filter(cat => !PREFERRED_ORDER.includes(cat)).sort(),
]

const byCategory = {}
const entries = []

for (const cat of categories) {
  const dir = path.join(SRC, cat)
  const files = fs.readdirSync(dir)
    .filter(name => IMAGE_RE.test(name))
    .sort()
  byCategory[cat] = files.map(name => `/images/wallpapers/${cat}/${name}`)
  for (const name of files) {
    entries.push({
      file: `/images/wallpapers/${cat}/${name}`,
      category: cat,
      source: sourceOf(name),
      size: fs.statSync(path.join(dir, name)).size,
    })
  }
}

const flat = categories.flatMap(cat => byCategory[cat])

fs.writeFileSync(
  path.join(ROOT, 'data', 'wallpapers.json'),
  `${JSON.stringify(entries, null, 2)}\n`,
)

const ts = `// 扫描 public/images/wallpapers/ 下的分类文件夹，生成壁纸清单。
// 由 scripts/sync-wallpapers.mjs 自动生成，请勿手动编辑。
// 新增图片后运行：pnpm sync:wallpapers（pnpm dev / pnpm build 也会自动执行）

export interface WallpaperEntry {
  file: string
  category: string
  source: string
}

export const wallpaperCategories = ${JSON.stringify(categories)} as const

export const wallpaperPaths: Record<string, string[]> = {
${categories.map(cat => `  ${JSON.stringify(cat)}: ${JSON.stringify(byCategory[cat], null, 2).replace(/\n/g, '\n  ')},`).join('\n')}
}

/** 全部壁纸路径，按分类顺序拼接 */
export const allWallpaperPaths: string[] = Object.values(wallpaperPaths).flat()

export const wallpapers: WallpaperEntry[] = ${JSON.stringify(entries, null, 2)}
`

fs.writeFileSync(path.join(ROOT, 'data', 'wallpaper-paths.ts'), ts)

const counts = categories.map(cat => `${cat} ${byCategory[cat].length}`).join(' / ')
console.log(`[wallpapers] 同步完成：共 ${flat.length} 张（${counts}）`)
console.log('[wallpapers] 已写入 data/wallpapers.json 和 data/wallpaper-paths.ts')
