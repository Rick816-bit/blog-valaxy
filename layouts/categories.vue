<script lang="ts" setup>
import { defineWebPage, useSchemaOrg } from '@unhead/schema-org/vue'
import { useCategories, useSiteStore } from 'valaxy'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const site = useSiteStore()
const categories = useCategories()

const currentCategory = computed(() => route.query.category as string || '')
const categoryList = computed(() => Array.from(categories.value.children.values())
  .filter(category => 'total' in category && category.total > 0)
  .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN')))

const posts = computed(() => site.postList.filter((post) => {
  if (!currentCategory.value)
    return false
  if (Array.isArray(post.categories))
    return post.categories.includes(currentCategory.value)
  return post.categories === currentCategory.value
}))

function selectCategory(name: string) {
  router.push({
    query: {
      ...route.query,
      category: name === currentCategory.value ? undefined : name,
    },
  })
}

useSchemaOrg([
  defineWebPage({ '@type': 'CollectionPage' }),
])
</script>

<template>
  <SakuraPage>
    <RouterView v-slot="{ Component }">
      <component :is="Component">
        <template #main-content>
          <div class="sakura-browse-content sakura-safe-padding">
            <p id="rib-category-count" class="category-summary">
              共 {{ categoryList.length }} 个分类
            </p>
            <div class="category-list" role="group" aria-labelledby="rib-category-count">
              <button
                v-for="category in categoryList"
                :key="category.name"
                type="button"
                class="category-button"
                :aria-pressed="currentCategory === category.name"
                @click="selectCategory(category.name)"
              >
                <span class="i-ri-folder-2-line" aria-hidden="true" />
                <span>{{ category.name === 'Uncategorized' ? '未分类' : category.name }}</span>
                <span class="category-count">{{ category.total }}</span>
              </button>
            </div>
          </div>
        </template>

        <template #main-nav-before>
          <div v-if="currentCategory" class="sakura-browse-content sakura-safe-padding category-results">
            <SakuraPostList :posts="posts" :text="currentCategory" icon="i-ri-folder-2-line" />
          </div>
        </template>
      </component>
    </RouterView>
  </SakuraPage>
</template>

<style scoped>
.category-summary {
  margin: 0 0 1rem;
  color: var(--sakura-color-text-muted);
  font-size: 0.9rem;
}

.category-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.category-button {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  padding: 0.45rem 0.95rem;
  border: 1px solid var(--sakura-color-divider);
  border-radius: 1rem;
  background: var(--sakura-card-bg);
  color: var(--sakura-color-text);
  transition: border-color 0.2s, background-color 0.2s, transform 0.2s;
}

.category-button:hover,
.category-button[aria-pressed='true'] {
  border-color: var(--sakura-color-primary);
  background: color-mix(in srgb, var(--sakura-color-primary) 10%, var(--sakura-card-bg));
  transform: translateY(-2px);
}

.category-button:focus-visible {
  outline: 2px solid var(--sakura-color-primary);
  outline-offset: 2px;
}

.category-count {
  min-width: 1.5rem;
  padding-inline: 0.4rem;
  border-radius: 1rem;
  background: var(--sakura-color-muted-background);
  font-size: 0.8rem;
  text-align: center;
}

.category-results {
  padding-top: 0;
}
</style>
