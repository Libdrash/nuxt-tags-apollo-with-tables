<script setup lang="ts">
const { tags, totalCount, loading, error, hasMore, loadMore, loadMorePending } =
  usePaginatedTags({
    page: 1,
    pageSize: 10,
  })
</script>

<template>
  <div class="section-stack">
    <section class="section-head">
      <div class="eyebrow">Catalog</div>
      <h1 class="page-title">Все теги</h1>
      <p class="lead">
        Отдельный каталог, который тоже читает данные из Apollo cache.
      </p>
    </section>

    <div v-if="loading && !tags.length" class="status-card">
      Загружаю каталог тегов...
    </div>
    <div v-else-if="error" class="status-card">
      Ошибка: {{ error.message }}
    </div>
    <div v-else class="section-stack">
      <div class="metric-card">
        <div class="eyebrow">Всего найдено</div>
        <div class="metric-value">{{ totalCount }}</div>
      </div>

      <div class="tag-grid">
        <article v-for="tag in tags" :key="tag.id" class="tag-card">
          <div class="tag-meta">Тег</div>
          <NuxtLink :to="`/tags/${tag.id}`" class="tag-name mt-3 block">
            {{ tag.name }}
          </NuxtLink>
        </article>
      </div>

      <div v-if="hasMore" class="button-row">
        <button class="primary-button" :disabled="loadMorePending" @click="loadMore">
          {{ loadMorePending ? "Загружаю..." : "Показать ещё" }}
        </button>
      </div>
    </div>
  </div>
</template>
