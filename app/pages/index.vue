<script setup lang="ts">
const {
  currentPage,
  error,
  hasMore,
  loadMore,
  loadMorePending,
  loading,
  result,
  tags,
  totalCount,
  totalPages,
} = usePaginatedTags({
  page: 1,
  pageSize: 10,
})

const {
  deleteTag,
  error: deleteError,
  pending: deletePending,
} = useDeleteTag()

const handleDelete = async (tagId: string) => {
  await deleteTag(tagId)
}

watchEffect(() => {
  console.log("[index] query snapshot:", {
    totalCount: totalCount.value,
    totalPages: totalPages.value,
    currentPage: currentPage.value,
    tagIds: tags.value.map((tag) => tag.id),
    rawTags: result.value?.tags,
  })
})
</script>

<template>
  <div class="section-stack">
    <section class="hero-panel">
      <div class="eyebrow">Nuxt 4 + Apollo Cache + SSR</div>
      <h1 class="hero-title">tags</h1>
      <div class="stats-grid">
        <div class="metric-card">
          <div class="eyebrow">Всего тегов</div>
          <div class="metric-value">{{ totalCount }}</div>
        </div>
        <div class="metric-card">
          <div class="eyebrow">Текущая страница</div>
          <div class="metric-value">{{ currentPage }}</div>
        </div>
        <div class="metric-card">
          <div class="eyebrow">Всего страниц</div>
          <div class="metric-value">{{ totalPages }}</div>
        </div>
      </div>
      <div class="button-row">
        <NuxtLink to="/create" class="primary-button">Создать тег</NuxtLink>
        <NuxtLink to="/useful-info" class="secondary-button">
          Полезная информация
        </NuxtLink>
        <NuxtLink to="/about" class="ghost-button">About проекта</NuxtLink>
      </div>
    </section>

    <section class="section-stack">
      <div class="section-head">
        <div class="eyebrow">Tag Directory</div>
        <h2 class="page-title">Cache-driven список тегов</h2>
        <p class="lead">
          Главная страница проекта: здесь видно SSR-первую загрузку, Apollo
          cache и мутации без ручного `refetch`.
        </p>
      </div>

      <div v-if="loading && !tags.length" class="status-card">
        Загружаю теги и поднимаю Apollo cache...
      </div>
      <div v-else-if="error" class="status-card">
        Ошибка: {{ error.message }}
      </div>
      <div v-else class="section-stack">
        <p v-if="deleteError" class="status-card text-sm text-red-200">
          {{ deleteError.message }}
        </p>

        <div class="tag-grid">
          <article v-for="tag in tags" :key="tag.id" class="tag-card">
            <div class="tag-meta">Tag id</div>
            <div class="mt-2 font-mono text-sm text-[var(--text-muted)]">
              {{ tag.id }}
            </div>
            <NuxtLink
              :to="`/tags/${tag.id}`"
              class="tag-name mt-6 block transition hover:text-[#ff6c81]"
            >
              {{ tag.name }}
            </NuxtLink>
            <div class="button-row">
              <NuxtLink :to="`/tags/${tag.id}`" class="ghost-button">
                Открыть
              </NuxtLink>
              <NuxtLink :to="`/tags/${tag.id}/edit`" class="secondary-button">
                Редактировать
              </NuxtLink>
              <button
                :disabled="deletePending"
                class="danger-button"
                @click="handleDelete(tag.id)"
              >
                {{ deletePending ? "Удаляю..." : "Удалить" }}
              </button>
            </div>
          </article>
        </div>

        <div v-if="hasMore" class="button-row">
          <button
            type="button"
            class="primary-button"
            :disabled="loadMorePending"
            @click="loadMore"
          >
            {{ loadMorePending ? "Загружаю..." : "Загрузить ещё" }}
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
