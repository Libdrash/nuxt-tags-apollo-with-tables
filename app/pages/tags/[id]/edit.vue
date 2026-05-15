<script setup lang="ts">
const { updateTag, error, pending } = useUpdateTag()
const route = useRoute()

const rawTagId = route.params.id
const tagId = Array.isArray(rawTagId) ? rawTagId[0] : rawTagId

if (!tagId) {
  throw createError({
    statusCode: 400,
    statusMessage: "Tag id is required",
  })
}

const { tag, loading, error: tagError } = useTag(tagId)
const tagName = ref("")
const initialized = ref(false)

watch(
  tag,
  (currentTag) => {
    if (!currentTag || initialized.value) {
      return
    }

    tagName.value = currentTag.name
    initialized.value = true
  },
  { immediate: true },
)

const handleSubmit = async () => {
  await updateTag({ name: tagName.value }, tagId)
}
</script>

<template>
  <div class="section-stack">
    <section class="section-head">
      <div class="eyebrow">Update Flow</div>
      <h1 class="page-title">Редактирование тега</h1>
      <p class="lead">
        Форма редактирования с чтением одного тега через Apollo cache и
        последующим обновлением сущности по `id`.
      </p>
      <div class="button-row">
        <NuxtLink to="/" class="ghost-button">К листу тегов</NuxtLink>
        <NuxtLink :to="`/tags/${tagId}`" class="secondary-button">
          Открыть тег
        </NuxtLink>
      </div>
    </section>

    <div v-if="loading" class="status-card">
      Загружаю текущие данные тега...
    </div>
    <p v-else-if="tagError" class="text-sm text-red-600">
      {{ tagError.message }}
    </p>
    <form v-else @submit.prevent="handleSubmit" class="form-card">
      <div class="section-head">
        <div class="eyebrow">Update</div>
        <h1>Редактировать тег</h1>
        <p class="section-copy">
          Простая форма для проверки мутации обновления и последующего возврата
          на главную страницу.
        </p>
      </div>

      <label class="field-label">
        <span>Название тега</span>
        <input
          v-model="tagName"
          type="text"
          placeholder="Например, design-system"
        />
      </label>

      <p v-if="error" class="text-sm text-red-600">
        {{ error.message }}
      </p>

      <button type="submit" class="primary-button" :disabled="pending">
        {{ pending ? "Обновляю..." : "Обновить тег" }}
      </button>
    </form>
  </div>
</template>
