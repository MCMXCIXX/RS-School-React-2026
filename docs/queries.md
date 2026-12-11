# Решения для работы с запросами 🌟

> ℹ️ Скопировано из теоретического модуля курса для офлайн-справки внутри этого стартового проекта. Ссылки ниже ведут на
> **официальную документацию** — читай их, когда какое-то решение в `TASK.md` зависит от понимания загрузки данных и кеширования.

## Обзор модуля 📚

Этот модуль знакомит с современными решениями для загрузки данных и кеширования в React-приложениях. В зависимости от
выбранного подхода к управлению состоянием ты освоишь RTK Query (если используешь Redux Toolkit) или TanStack Query
(если используешь Zustand). Оба решения дают мощные инструменты для работы с серверным состоянием, кешированием и
синхронизацией данных.

## Цели обучения 🎯

Чему ты научишься:

- Поймёшь разницу между клиентским и серверным состоянием
- Разберёшься в стратегиях загрузки данных, кеширования и инвалидации
- Освоишь RTK Query или TanStack Query для интеграции с API
- Реализуешь эффективные паттерны загрузки данных и обработки ошибок
- Научишься эффективно управлять состояниями загрузки и ошибок

## Примерное время прохождения модуля ⏱️

- **6 часов**

## Теория 📖

В зависимости от выбранного решения для запросов изучи следующие материалы:

1. **Путь RTK Query (для тех, кто использует Redux Toolkit):**

   - [RTK Query Overview](https://redux.js.org/toolkit/rtk-query/overview) — обзор RTK Query (1 час)
   - [RTK Query Quick Start](https://redux.js.org/toolkit/tutorials/rtk-query) — быстрый старт с RTK Query (1 час)
   - [RTK Query Usage Guide](https://redux.js.org/toolkit/rtk-query/usage/queries) — руководство по использованию RTK Query (2 часа)
   - [RTK Query Mutations](https://redux.js.org/toolkit/rtk-query/usage/mutations) — мутации в RTK Query (1 час)

2. **Путь TanStack Query (для тех, кто использует Zustand):**
   - [TanStack Query Overview](https://tanstack.com/query/latest/docs/framework/react/overview) — обзор TanStack Query (1 час)
   - [TanStack Query Quick Start](https://tanstack.com/query/latest/docs/framework/react/quick-start) — быстрый старт с TanStack Query (1 час)
   - [TanStack Query Guide](https://tanstack.com/query/latest/docs/framework/react/guides/queries) — руководство по TanStack Query (2 часа)
   - [TanStack Query Mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations) — мутации в TanStack Query (1 час)

## Дополнительные материалы 📘

### Ресурсы по RTK Query

- [RTK Query Cache Behavior](https://redux-toolkit.js.org/rtk-query/usage/cache-behavior) — поведение кеша в RTK Query
- [RTK Query Polling](https://redux-toolkit.js.org/rtk-query/usage/polling) — периодические запросы (polling) в RTK Query
- [RTK Query Error Handling](https://redux-toolkit.js.org/rtk-query/usage/error-handling) — обработка ошибок в RTK Query

### Ресурсы по TanStack Query

- [TanStack Query Caching](https://tanstack.com/query/latest/docs/framework/react/guides/caching) — кеширование в TanStack Query
- [TanStack Query Suspense](https://tanstack.com/query/latest/docs/framework/react/guides/suspense) — Suspense в TanStack Query
- [TanStack Query Testing](https://tanstack.com/query/latest/docs/framework/react/guides/testing) — тестирование TanStack Query

### Общие материалы

- [Data Fetching in React](https://react.dev/learn/synchronizing-with-effects#fetching-data) — загрузка данных в React

## Вопросы, которые стоит взвесить (решаешь ты)

> В этой копии списки «плюсы и минусы» и «используй X, если…» из модуля курса заменены на **вопросы**: выбор и его
> обоснование — за тобой, запиши их в `CHANGELOG.md`.

- **Связка с твоим стором:** курс соединяет Redux Toolkit → RTK Query и Zustand → TanStack Query. Какой стор ты
  используешь и что эта связка означает для настройки?
- **Идентичность кеша:** как каждая библиотека решает, что два запроса — это «одни и те же данные» (ключи запросов
  (query keys) против эндпоинтов + аргументов + тегов)?
- **Свежесть данных:** какой вариант управляет тем, как долго переиспользуются кешированные данные
  (`staleTime`/`gcTime` против `keepUnusedDataFor`/`refetchOnMountOrArgChange`) и какой из них соответствует
  настраиваемому TTL кеша?
- **Инвалидация:** что означает «обновить» в каждом варианте (`invalidateQueries`/`refetch` против инвалидации
  тегов/`refetch`) и что именно загружается повторно?
- **Загрузка против фонового обновления:** как каждая библиотека отличает первую загрузку от фонового повторного запроса
  и что должен показывать интерфейс в каждом случае?
- **Тестирование:** как дать каждому тесту свежий клиент/стор и замокать сеть (MSW или моки Vitest)?
