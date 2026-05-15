<script setup lang="ts">
const route = useRoute()
const rawTagId = route.params.id
const tagId = Array.isArray(rawTagId) ? rawTagId[0] : rawTagId

if (!tagId) {
  throw createError({
    statusCode: 400,
    statusMessage: "Tag id is required",
  })
}

const { tag, loading, error } = useTag(tagId)
</script>

<template>
  <div class="section-stack">
    <div class="button-row">
      <NuxtLink to="/" class="ghost-button">На главную</NuxtLink>
      <NuxtLink :to="`/tags/${tagId}/edit`" class="secondary-button">
        Редактировать
      </NuxtLink>
    </div>

    <div v-if="loading" class="status-card">
      Загружаю карточку тега...
    </div>
    <div v-else-if="error" class="status-card">
      Ошибка: {{ error.message }}
    </div>
    <section v-else class="detail-card">
      <div class="eyebrow">Tag Details</div>
      <h1 class="page-title mt-4">{{ tag?.name }}</h1>
      <div class="project-grid mt-8">
        <div class="project-card">
          <div class="eyebrow">Tag id</div>
          <div class="mt-4 font-mono text-sm text-[var(--text-muted)]">
            {{ tagId }}
          </div>
        </div>
        <div class="project-card">
          <div class="eyebrow">Data source</div>
          <div class="mt-4 text-sm text-[var(--text-muted)]">
            Данные читаются из Apollo cache через `useTag()` и `cache-first`.
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
