# Nuxt Tags Apollo With Tables

## Что это

Учебный `Nuxt 4` проект про `Apollo cache`, `SSR`, пагинацию и CRUD по тегам через `GraphQL`.

## Репозиторий

- GitHub: `https://github.com/Libdrash/nuxt-tags-apollo-with-tables`

## Как запустить

1. Установить зависимости:

```bash
npm install
```

2. Убедиться, что backend `GraphQL` доступен по адресу:

```text
http://localhost:4000/graphql
```

3. Запустить проект:

```bash
npm run dev
```

Если порт `3000` занят:

```bash
npm run dev -- --port 3001
```

## Основные маршруты

- `/` — список тегов и метрики
- `/create` — создание тега
- `/tags` — каталог тегов
- `/tags/:id` — карточка тега
- `/tags/:id/edit` — редактирование
- `/useful-info` — шпаргалки
- `/about` — summary и выводы

## Что важно в архитектуре

- UI читает список тегов из `Apollo cache`
- пагинация реализована через `fetchMore`
- create/update/delete синхронизируются с cache
- проект демонстрирует `cache-first` сценарий без лишнего `refetch`

## Где лежит полная документация

- `README.md`
- `docs/overview.md`
- `docs/run.md`
- `docs/architecture.md`

## Source Of Truth

Полная инструкция по запуску и технические детали должны поддерживаться в репозитории рядом с кодом. Эта wiki-страница должна оставаться короткой и обзорной.
