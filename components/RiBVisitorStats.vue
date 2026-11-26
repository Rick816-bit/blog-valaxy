<script lang="ts" setup>
import { useAddonVercount } from 'valaxy-addon-vercount'

const { page, site } = useAddonVercount()
</script>

<template>
  <SakuraSidebarCard class="rib-visitor-stats" icon="i-ri-radar-line" title="访问统计">
    <div class="stats-grid" aria-live="polite">
      <div class="stat-item">
        <span class="i-ri-eye-line stat-icon" aria-hidden="true" />
        <span class="stat-label">本站访问</span>
        <strong>{{ site.pv }}</strong>
      </div>
      <div class="stat-item">
        <span class="i-ri-user-line stat-icon" aria-hidden="true" />
        <span class="stat-label">本站访客</span>
        <strong>{{ site.uv }}</strong>
      </div>
      <div class="stat-item">
        <span class="i-ri-eye-line stat-icon" aria-hidden="true" />
        <span class="stat-label">本页阅读</span>
        <strong>{{ page.pv }}</strong>
      </div>
    </div>
  </SakuraSidebarCard>
</template>

<style scoped>
.stats-grid {
  display: grid;
  gap: 0.75rem;
}

.stat-item {
  display: grid;
  grid-template-columns: 1.25rem 1fr auto;
  align-items: center;
  gap: 0.5rem;
  min-height: 2rem;
}

.stat-icon {
  color: var(--sakura-color-primary);
  font-size: 1.05rem;
}

.stat-label {
  color: var(--sakura-color-text-muted);
  font-size: 0.9rem;
}

strong {
  color: var(--sakura-color-text);
  font-variant-numeric: tabular-nums;
}
</style>
