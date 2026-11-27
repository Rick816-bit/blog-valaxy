#!/usr/bin/env node
/**
 * 根据 public/music/tracks.json 生成 public/music/playlist.json（播放器读取的清单）。
 *
 * - tracks.json 里写了 file/title/artist，就按它来（可选的封面 cover）
 * - 没有 tracks.json 时，自动扫描 public/music/ 下的音频文件，标题取文件名
 *
 * 用法：pnpm sync:music（predev / prebuild 也会自动跑）
 */
import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const ROOT = process.cwd()
const DIR = path.join(ROOT, 'public', 'music')
const AUDIO_RE = /\.(?:mp3|m4a|ogg|flac|wav)$/i

if (!fs.existsSync(DIR)) {
  console.log('[music] public/music 不存在，跳过')
  process.exit(0)
}

const tracksFile = path.join(DIR, 'tracks.json')
let tracks = []

if (fs.existsSync(tracksFile)) {
  const raw = JSON.parse(fs.readFileSync(tracksFile, 'utf-8'))
  tracks = raw
    .filter(item => item?.file && fs.existsSync(path.join(DIR, item.file)))
    .map(item => ({
      src: `/music/${encodeURIComponent(item.file).replace(/%2F/g, '/')}`,
      title: item.title || path.basename(item.file, path.extname(item.file)),
      artist: item.artist || '',
      ...(item.cover ? { cover: item.cover } : {}),
    }))
}
else {
  tracks = fs.readdirSync(DIR)
    .filter(name => AUDIO_RE.test(name))
    .sort()
    .map(name => ({
      src: `/music/${encodeURIComponent(name)}`,
      title: path.basename(name, path.extname(name)),
      artist: '',
    }))
}

fs.writeFileSync(path.join(DIR, 'playlist.json'), `${JSON.stringify(tracks, null, 2)}\n`)
console.log(`[music] 同步完成：${tracks.length} 首 -> public/music/playlist.json`)
