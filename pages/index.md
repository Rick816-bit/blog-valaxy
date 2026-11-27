---
comment: false
---

<script setup lang="ts">
import { useConfig } from 'valaxy'
import { onMounted } from 'vue'
import { allWallpaperPaths } from '../data/wallpaper-paths'

// 首页「RiB 精选」卡片：客户端挂载后把写死的图片换成随机壁纸。
// 只在前端执行，避免 SSG 阶段和服务端渲染产生不一致。
function randomizePinnedCovers() {
  const entries = (useConfig().value as any)?.themeConfig?.pinnedPost?.entries
  if (!Array.isArray(entries) || !entries.length || !allWallpaperPaths.length)
    return

  for (const entry of entries)
    entry.img = allWallpaperPaths[Math.floor(Math.random() * allWallpaperPaths.length)]
}

onMounted(randomizePinnedCovers)
</script>
