<script setup lang="ts">
import { computed, ref } from 'vue'
import wallpapers from '../data/wallpapers.json'

interface WallpaperEntry {
  file: string
  category: string
  source: string
}

const items = wallpapers as WallpaperEntry[]

// 已知分类的中文名；新增分类目录会自动出现在标签页里，显示为文件夹名
const CATEGORY_LABELS: Record<string, string> = {
  scenery: '风景',
  sky: '天空',
  city: '城市',
  daily: '日常',
  girls: '人物',
}

const categories = computed(() => {
  const keys = [...new Set(items.map(item => item.category))]
  return [
    { key: 'all', label: '全部' },
    ...keys.map(key => ({ key, label: CATEGORY_LABELS[key] ?? key })),
  ]
})

const active = ref('all')

const visible = computed(() =>
  active.value === 'all' ? items : items.filter(item => item.category === active.value),
)

function countOf(key: string) {
  return key === 'all' ? items.length : items.filter(item => item.category === key).length
}
</script>

<template>
  <div class="wallpaper-gallery">
    <div class="wallpaper-tabs" role="tablist" aria-label="壁纸分类">
      <button
        v-for="category in categories"
        :key="category.key"
        type="button"
        role="tab"
        class="wallpaper-tab"
        :aria-selected="active === category.key"
        @click="active = category.key"
      >
        {{ category.label }}
        <span class="wallpaper-count">{{ countOf(category.key) }}</span>
      </button>
    </div>

    <div class="wallpaper-grid">
      <a
        v-for="item in visible"
        :key="item.file"
        :href="item.file"
        target="_blank"
        rel="noopener"
        class="wallpaper-card"
        :title="`来源：${item.source}`"
      >
        <img :src="item.file" :alt="item.category" loading="lazy" decoding="async">
      </a>
    </div>
  </div>
</template>

<style scoped>
.wallpaper-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.5rem 0;
}

.wallpaper-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.8rem;
  border: 1px solid var(--sakura-color-divider);
  border-radius: 1rem;
  background: var(--sakura-card-bg);
  color: var(--sakura-color-text);
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.wallpaper-tab:hover,
.wallpaper-tab[aria-selected='true'] {
  border-color: var(--sakura-color-primary);
  background: color-mix(in srgb, var(--sakura-color-primary) 12%, transparent);
}

.wallpaper-count {
  min-width: 1.4rem;
  padding-inline: 0.35rem;
  border-radius: 1rem;
  background: var(--sakura-color-muted-background);
  font-size: 0.75rem;
  text-align: center;
}

.wallpaper-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.85rem;
  margin: 1.5rem 0 2.5rem;
}

.wallpaper-card {
  display: block;
  overflow: hidden;
  border-radius: 0.75rem;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--sakura-color-divider);
}

.wallpaper-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.wallpaper-card:hover img {
  transform: scale(1.04);
}
</style>
