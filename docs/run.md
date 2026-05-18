# Run Guide

## Что нужно заранее

- `Node.js` 20+ или новее
- `npm`
- доступный `GraphQL` backend на `http://localhost:4000/graphql`

## Установка зависимостей

```bash
npm install
```

## Запуск в development

Базовая команда:

```bash
npm run dev
```

По умолчанию `Nuxt` попробует стартовать на `http://localhost:3000`.

Если порт уже занят, можно выбрать другой:

```bash
npm run dev -- --port 3001
```

## Production-команды

Сборка:

```bash
npm run build
```

Локальный preview production-сборки:

```bash
npm run preview
```

Статическая генерация:

```bash
npm run generate
```

## Что может не взлететь

### 1. Нет backend на `localhost:4000`

Симптомы:

- страницы открываются
- GraphQL-запросы падают
- список тегов не загружается

Что проверить:

- запущен ли backend
- действительно ли endpoint равен `http://localhost:4000/graphql`
- нет ли `CORS`-ошибки на стороне API

### 2. Занят порт `3000`

Симптомы:

- `Nuxt` не может стартовать на локальном хосте

Решение:

```bash
npm run dev -- --port 3001
```

### 3. Зависимости не установились

Повторный запуск:

```bash
npm install
```

Если проблема не исчезает, стоит проверить версию `Node.js`.

## Где это задокументировать в Wiki.js

В `Wiki.js` лучше держать короткий раздел `Как запустить`:

1. `npm install`
2. поднять backend `GraphQL` на `localhost:4000/graphql`
3. `npm run dev`

А полной версией инструкции считать этот файл: `docs/run.md`.
