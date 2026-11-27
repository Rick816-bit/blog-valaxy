<template>
  <div class="rib-page">
    <slot />
  </div>
</template>

<style scoped>
/* 居中的普通页面布局：与文章正文同宽、左右留白 */
.rib-page {
  max-width: var(--sakura-article-width, 800px);
  margin-inline: auto;
  padding: calc(var(--sakura-navbar-height, 58px) + 32px) 1.25rem 64px;
}
</style>
