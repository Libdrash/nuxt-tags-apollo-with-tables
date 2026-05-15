<template>
  <div class="section-stack">
    <section class="hero-panel">
      <div class="eyebrow">Cheat Sheets</div>
      <h1 class="hero-title">info</h1>
      <p class="lead max-w-3xl">
        Здесь собраны три итоговые шпаргалки по проекту: Apollo cache, сравнение
        Vue/Nuxt и подбор правильных методов для REST-подобных и GraphQL
        сценариев.
      </p>
    </section>

    <section class="section-stack">
      <div class="section-head">
        <div class="eyebrow">Apollo Cache</div>
        <h2 class="page-title">Шпаргалка по cache API</h2>
      </div>

      <div class="table-card table-scroll">
        <table class="doc-table">
          <thead>
            <tr>
              <th>Штука</th>
              <th>Что делает</th>
              <th>Когда юзать</th>
              <th>Мини-пример</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code class="inline-code">cache.writeFragment</code></td>
              <td>Кладёт одну сущность в нормализованный Apollo cache.</td>
              <td>После create, когда нужно вставить новый объект в список.</td>
              <td><code class="inline-code">const ref = cache.writeFragment(...)</code></td>
            </tr>
            <tr>
              <td><code class="inline-code">cache.modify</code></td>
              <td>Меняет конкретное поле в cache, например <code class="inline-code">Query.tags</code>.</td>
              <td>Когда нужно обновить список без <code class="inline-code">refetch</code>.</td>
              <td><code class="inline-code">cache.modify({ fields: { tags(...) { ... } } })</code></td>
            </tr>
            <tr>
              <td><code class="inline-code">cache.evict</code></td>
              <td>Удаляет сущность или поле из cache.</td>
              <td>После delete или при инвалидировании данных.</td>
              <td><code class="inline-code">cache.evict({ id: cacheId })</code></td>
            </tr>
            <tr>
              <td><code class="inline-code">readField</code></td>
              <td>Читает поле у <code class="inline-code">Reference</code> внутри modifier.</td>
              <td>Когда в списке лежат cache-ссылки, а не обычные объекты.</td>
              <td><code class="inline-code">readField("id", itemRef)</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section-stack">
      <div class="section-head">
        <div class="eyebrow">Vue</div>
        <h2 class="page-title">Обычный Vue: REST и Apollo</h2>
      </div>

      <div class="table-card table-scroll">
        <table class="doc-table">
          <thead>
            <tr>
              <th>Сценарий</th>
              <th>Обычный запрос</th>
              <th>Когда юзать</th>
              <th>Apollo для Vue</th>
              <th>Когда юзать</th>
              <th>Мини-пример</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Получить список</td>
              <td><code class="inline-code">fetch</code> / <code class="inline-code">axios.get</code></td>
              <td>REST API, SPA, без GraphQL</td>
              <td><code class="inline-code">useQuery</code></td>
              <td>Реактивный GraphQL UI</td>
              <td><code class="inline-code">useQuery(GET_TAGS)</code></td>
            </tr>
            <tr>
              <td>Получить один объект</td>
              <td><code class="inline-code">fetch('/tags/1')</code></td>
              <td>Простая загрузка по id</td>
              <td><code class="inline-code">useQuery</code></td>
              <td>Детальная страница или форма</td>
              <td><code class="inline-code">useQuery(GET_TAG, () =&gt; ({ id }))</code></td>
            </tr>
            <tr>
              <td>Create / Update / Delete</td>
              <td><code class="inline-code">POST / PATCH / DELETE</code></td>
              <td>Обычный REST submit</td>
              <td><code class="inline-code">useMutation</code></td>
              <td>Любая GraphQL mutation</td>
              <td><code class="inline-code">const { mutate } = useMutation(MUTATION)</code></td>
            </tr>
            <tr>
              <td>Пагинация</td>
              <td>Руками через <code class="inline-code">page=2</code></td>
              <td>Простая пагинация массивов</td>
              <td><code class="inline-code">fetchMore</code></td>
              <td>Apollo pagination</td>
              <td><code class="inline-code">fetchMore({ variables: { page: 2 } })</code></td>
            </tr>
            <tr>
              <td>Обновить данные</td>
              <td>Повторно вызвать запрос</td>
              <td>После submit/delete</td>
              <td><code class="inline-code">refetch</code></td>
              <td>Быстро освежить query</td>
              <td><code class="inline-code">await refetch()</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section-stack">
      <div class="section-head">
        <div class="eyebrow">Nuxt</div>
        <h2 class="page-title">Nuxt: REST, SSR и Apollo</h2>
      </div>

      <div class="table-card table-scroll">
        <table class="doc-table">
          <thead>
            <tr>
              <th>Сценарий</th>
              <th>Обычный запрос</th>
              <th>Когда юзать</th>
              <th>Apollo для Nuxt</th>
              <th>Когда юзать</th>
              <th>Мини-пример</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SSR-загрузка страницы</td>
              <td><code class="inline-code">useFetch</code> / <code class="inline-code">useAsyncData</code></td>
              <td>Nuxt page, данные нужны до рендера</td>
              <td><code class="inline-code">useAsyncQuery</code></td>
              <td>GraphQL-данные нужны для SSR-first рендера</td>
              <td><code class="inline-code">await useAsyncQuery(GET_TAG, { id })</code></td>
            </tr>
            <tr>
              <td>Клиентский реактивный запрос</td>
              <td><code class="inline-code">$fetch</code> / <code class="inline-code">fetch</code></td>
              <td>После клика, фильтры, ручные запросы</td>
              <td><code class="inline-code">useQuery</code></td>
              <td>Cache-first UI и реактивный lifecycle</td>
              <td><code class="inline-code">const { result } = useQuery(GET_TAGS)</code></td>
            </tr>
            <tr>
              <td>Create / Update / Delete</td>
              <td><code class="inline-code">$fetch(..., { method })</code></td>
              <td>Nuxt REST action</td>
              <td><code class="inline-code">useMutation</code></td>
              <td>GraphQL mutation</td>
              <td><code class="inline-code">const { mutate } = useMutation(CREATE_TAG)</code></td>
            </tr>
            <tr>
              <td>Разовый явный вызов клиента</td>
              <td>н/д</td>
              <td>—</td>
              <td><code class="inline-code">useApollo().clients.default.query/mutate</code></td>
              <td>Когда нужен максимально явный вызов без composable-магии</td>
              <td><code class="inline-code">clients.default.mutate({ mutation, variables })</code></td>
            </tr>
            <tr>
              <td>Пагинация</td>
              <td><code class="inline-code">useAsyncData + page</code></td>
              <td>SSR/local-state вариант</td>
              <td><code class="inline-code">fetchMore</code></td>
              <td>Cache-first пагинация</td>
              <td><code class="inline-code">await fetchMore({ variables: { page: next } })</code></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
