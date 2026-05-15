<template>
  <div class="section-stack">
    <section class="hero-panel">
      <div class="eyebrow">Project Summary</div>
      <h1 class="hero-title">about</h1>
      <p class="lead max-w-3xl">
        Финальная карточка-шпаргалка по проекту: что здесь реализовано, чему ты
        научилась и какой вариант архитектуры стоит запомнить как базовый для
        Nuxt + Apollo.
      </p>
    </section>

    <section class="project-grid">
      <article class="project-card">
        <div class="eyebrow">Что в проекте</div>
        <h3 class="mt-3">Текущий рабочий стек</h3>
        <ul class="bullet-list mt-6">
          <li>Nuxt 4 c SSR</li>
          <li>Apollo module + Apollo cache</li>
          <li>
            Список тегов с <code class="inline-code">useQuery</code> и
            <code class="inline-code">fetchMore</code>
          </li>
          <li>
            Create / Delete / Edit через
            <code class="inline-code">useMutation</code>
          </li>
          <li>Типизированные cache updates и сохранённые old-варианты рядом</li>
        </ul>
      </article>

      <article class="project-card">
        <div class="eyebrow">Главный вывод</div>
        <h3 class="mt-3">Один экран — один source of truth</h3>
        <ul class="bullet-list mt-6">
          <li>
            <code class="inline-code">SSR + Apollo cache</code> работает
            нормально.
          </li>
          <li>
            <code class="inline-code">SSR + local refs</code> тоже работает
            нормально.
          </li>
          <li>
            Проблемы начинаются, когда список читается из
            <code class="inline-code">ref</code>, а мутации обновляют только
            Apollo cache.
          </li>
          <li>
            Если выбрала cache-first, экран должен читать состояние прямо из
            cache.
          </li>
        </ul>
      </article>

      <article class="project-card">
        <div class="eyebrow">Чему научилась</div>
        <h3 class="mt-3">Практические навыки</h3>
        <ul class="bullet-list mt-6">
          <li>
            Отличать <code class="inline-code">useAsyncQuery</code> от
            <code class="inline-code">useQuery</code>.
          </li>
          <li>Понимать, где SSR-first, а где cache-first сценарий.</li>
          <li>
            Работать с <code class="inline-code">cache.modify</code>,
            <code class="inline-code">cache.evict</code>,
            <code class="inline-code">writeFragment</code> и
            <code class="inline-code">readField</code>.
          </li>
          <li>
            Ловить проблемы гидрации, потери контекста Apollo и типовые ошибки
            TS.
          </li>
        </ul>
      </article>

      <article class="project-card">
        <div class="eyebrow">Личная шпаргалка</div>
        <h3 class="mt-3">Что брать в будущем</h3>
        <ul class="bullet-list mt-6">
          <li>
            Nuxt page + REST SSR: <code class="inline-code">useFetch</code>
          </li>
          <li>
            Nuxt page + GraphQL SSR:
            <code class="inline-code">useAsyncQuery</code>
          </li>
          <li>
            Nuxt page + Apollo cache UI:
            <code class="inline-code">useQuery</code> +
            <code class="inline-code">fetchMore</code> +
            <code class="inline-code">useMutation</code>
          </li>
          <li>
            Нужен абсолютный контроль:
            <code class="inline-code">clients.default.query/mutate</code>
          </li>
        </ul>
      </article>
    </section>
  </div>
</template>
