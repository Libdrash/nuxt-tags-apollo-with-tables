<script setup lang="ts">
const { createTag, error, pending } = useCreateTag()

const tagName = ref("")

const handleSubmit = async () => {
  await createTag({ name: tagName.value })
}
</script>

<template>
  <div class="section-stack">
    <section class="section-head">
      <div class="eyebrow">Create Flow</div>
      <h1 class="page-title">Создать новый тег</h1>
      <p class="lead">
        Эта форма показывает мутацию создания и обновление Apollo cache без
        отдельного REST-подхода.
      </p>
      <div class="button-row">
        <NuxtLink to="/" class="ghost-button">К списку тегов</NuxtLink>
        <NuxtLink to="/about" class="secondary-button">Что я изучила</NuxtLink>
      </div>
    </section>

    <form @submit.prevent="handleSubmit" class="form-card">
      <div class="section-head">
        <div class="eyebrow">Create</div>
        <h1>Добавить новый тег</h1>
        <p class="section-copy">
          Простая форма для проверки мутации создания и последующего возврата на
          главную страницу.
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

      <div class="button-row">
        <button type="submit" class="primary-button" :disabled="pending">
          {{ pending ? "Создаю..." : "Создать тег" }}
        </button>
      </div>
    </form>
  </div>
</template>
