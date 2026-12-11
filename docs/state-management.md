# Управление состоянием 🌟

> ℹ️ Скопировано из теоретического модуля курса для офлайн-справки внутри этого стартового проекта. Ссылки ниже ведут в
> **официальную документацию** — читай их, когда какое-то решение в `TASK.md` зависит от понимания управления
> состоянием.

## Обзор модуля 📚

Этот модуль знакомит с современными решениями для управления состоянием в React-приложениях. Ты познакомишься с двумя
популярными подходами: Redux Toolkit и Zustand. Модуль разбирает основные принципы управления состоянием и даёт вопросы,
которые стоит задать себе при выборе решения под свои задачи.

## Цели обучения 🎯

Чему ты научишься:

- Поймёшь принципы управления состоянием в React-приложениях
- Разберёшься в разных подходах к управлению состоянием и их компромиссах
- Освоишь Redux Toolkit или Zustand для управления состоянием приложения
- Реализуешь правильную организацию состояния и паттерны потока данных
- Научишься использовать React Context API для управления темой

## Примерное время прохождения модуля ⏱️

- **6 часов**

## Теория 📖

В зависимости от выбранного решения для управления состоянием изучи следующие материалы:

1. **Путь Redux Toolkit:**

   - [Redux Essentials](https://redux.js.org/tutorials/essentials/part-1-overview-concepts) — основы Redux (3 часа)
   - [Why Redux Toolkit is How To Use Redux Today](https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today) — почему сегодня Redux используют через Redux Toolkit (1 час)
   - [Redux Toolkit Getting Started](https://redux-toolkit.js.org/introduction/getting-started) — с чего начать работу с Redux Toolkit (1 час)
   - [Redux DevTools Extension](https://redux.js.org/tutorials/fundamentals/part-6-async-logic#redux-devtools-extension) — 30 минут

2. **Путь Zustand:**

   - [Zustand Introduction](https://zustand.docs.pmnd.rs/getting-started/introduction) — введение (1 час)
   - [Zustand Tutorial](https://zustand.docs.pmnd.rs/guides/updating-state) — обновление состояния (2 часа)
   - [Zustand Best Practices](https://zustand.docs.pmnd.rs/guides/practice-with-no-store-actions) — лучшие практики (1 час)
   - [Zustand TypeScript Guide](https://zustand.docs.pmnd.rs/guides/typescript) — TypeScript в Zustand (1 час)

3. **Context API (обязательно для всех):**
   - [React Context](https://react.dev/learn/passing-data-deeply-with-context) — передача данных вглубь через контекст (1 час)

## Дополнительные материалы 📘

### Ресурсы по Redux Toolkit

- [Redux Principles](https://redux.js.org/introduction/three-principles) — три принципа Redux
- [Redux Fundamentals](https://redux.js.org/tutorials/fundamentals/part-1-overview) — основы Redux
- [React Redux Hooks](https://react-redux.js.org/api/hooks) — хуки React Redux

### Ресурсы по Zustand

- [Zustand Comparison](https://zustand.docs.pmnd.rs/getting-started/comparison) — сравнение с другими библиотеками
- [Zustand Testing](https://zustand.docs.pmnd.rs/guides/testing) — тестирование Zustand

### Общие материалы по управлению состоянием

- [State Management in React](https://www.patterns.dev/posts/state-management) — управление состоянием в React
- [Choosing the Right State Management Solution](https://react.dev/learn/choosing-the-state-structure) — как выбрать подходящее решение

## Вопросы, которые стоит взвесить (решаешь ты)

> Здесь списки «плюсы и минусы» и «используй X, если…» из модуля курса заменены на **вопросы**: выбор и его обоснование —
> за тобой, запиши их в `CHANGELOG.md`.

- **Структура против шаблонного кода (boilerplate):** сколько обвязки ты готов писать сам и насколько хочешь, чтобы код
  задавали соглашения библиотеки (слайсы, экшены, редьюсеры)?
- **Селективные подписки:** как каждая библиотека позволяет компоненту подписаться только на ту часть состояния, которую он
  читает (селекторы)? Как ты проверишь, что добавление товара не вызывает повторный рендеринг несвязанного интерфейса?
- **Иммутабельность:** как каждая библиотека обеспечивает неизменяемые обновления (Immer внутри редьюсеров Redux Toolkit,
  `set` в Zustand)? Как выглядит случайная прямая мутация в каждом из вариантов?
- **Инструменты:** какие DevTools и middleware (например, для сохранения состояния) тебе нужны и что предлагает каждая
  библиотека?
- **Тестирование:** как ты будешь тестировать стор или слайс изолированно и как сбрасывать состояние стора между тестами?
- **Связка с библиотекой запросов:** библиотека запросов из задачи Data Queries идёт в паре с этим выбором (Redux
  Toolkit → RTK Query, Zustand → TanStack Query). Важно ли это для тебя?
