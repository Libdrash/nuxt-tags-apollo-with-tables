# nuxt-tags-apollo-with-tables

Учебный `Nuxt 4` проект про `Apollo Client`, `SSR`, `cache-first` UI и CRUD по тегам через `GraphQL`.

## Что это за проект

Приложение показывает, как собрать UI поверх `Apollo cache`, а не поверх локальных `ref`:

- список тегов с пагинацией через `useQuery` и `fetchMore`
- создание, редактирование и удаление тегов через `useMutation`
- обновление UI без ручного `refetch` за счет явной работы с cache
- отдельные страницы-шпаргалки с выводами по `Nuxt + Apollo`

## Стек

- `Nuxt 4`
- `@nuxtjs/apollo`
- `@vue/apollo-composable`
- `Tailwind CSS`
- внешний `GraphQL` backend на `http://localhost:4000/graphql`

## Быстрый старт

1. Установить зависимости:

```bash
npm install
```

2. Убедиться, что доступен backend `GraphQL` на `http://localhost:4000/graphql`.

3. Запустить dev-сервер:

```bash
npm run dev
```

Если `3000` уже занят, можно запустить на другом порту:

```bash
npm run dev -- --port 3001
```

## Где смотреть документацию

- [docs/overview.md](docs/overview.md) — краткий обзор проекта
- [docs/run.md](docs/run.md) — как запустить проект локально
- [docs/architecture.md](docs/architecture.md) — структура и архитектурные решения
- [docs/wiki-project-page.md](docs/wiki-project-page.md) — готовая короткая страница для `Wiki.js`

## Основные маршруты

- `/` — главная страница со списком тегов и метриками
- `/tags` — отдельный каталог тегов
- `/create` — создание нового тега
- `/tags/:id` — просмотр тега
- `/tags/:id/edit` — редактирование тега
- `/useful-info` — таблицы-шпаргалки по Apollo и Nuxt
- `/about` — summary по проекту и выводы

## Что важно помнить

Источник правды для запуска и структуры проекта лучше держать в репозитории рядом с кодом. В `Wiki.js` имеет смысл выносить короткую страницу проекта со ссылками и сокращенной инструкцией.
