---
title: RiB 的 Valaxy 功能体验
date: 2026-11-25
description: 一篇用于体验 Valaxy Sakura 主题、Markdown 扩展和 Vue 组件能力的示例文章。
cover: [/images/wallpapers/sky/wallhaven-7jm33o.jpg, /images/wallpapers/city/wallhaven-21j36y.jpg, /images/wallpapers/city/wallhaven-qr5mdl.jpg, /images/wallpapers/girls/wallhaven-6le9xw.jpg, /images/wallpapers/girls/wallhaven-rqw2m1.jpg, /images/wallpapers/scenery/wallhaven-21j11g.jpg, /images/wallpapers/girls/wallhaven-858k3j.jpg, /images/wallpapers/girls/wallhaven-yxoejx.jpg]
categories: [Valaxy]
tags: [Valaxy, Sakura]

---

<script setup lang="ts">
import RiBVisitorStats from '../../components/RiBVisitorStats.vue'
</script>

这篇文章集中展示 RiB 当前已经启用的 Valaxy Sakura 功能。

<!-- more -->

## Markdown 内容

Valaxy 文章仍然使用标准 Markdown，因此标题、列表、表格、引用和代码块都可以直接书写。

> Have some RiBs!

| 功能 | 当前状态 |
| --- | --- |
| Sakura 随机背景 | 已启用 |
| 一言 | 已启用 |
| 本地搜索 | 已启用 |
| Waline 评论 | 已启用 |
| 访问统计 | 已启用 |

::: tip RiB 提示
首页摘要与完整正文由 `<!-- more -->` 分隔。
:::

## Vue 组件

Valaxy 可以直接在 Markdown 中使用 Vue 组件。下面的访问统计卡片来自项目中的 `components/RiBVisitorStats.vue`。

<ClientOnly>
  <RiBVisitorStats />
</ClientOnly>

## 代码高亮

```ts
const blog = {
  name: 'RiB',
  author: 'Rick',
  motto: 'Have some RiBs!',
}
```

## 接下来可以尝试

- 写一篇带本地图片的文章
- 创建一篇 `draft: true` 的草稿
- 在分类页筛选不同文章
- 在友链页添加喜欢的站点
- 用 `components/` 制作自己的互动组件
