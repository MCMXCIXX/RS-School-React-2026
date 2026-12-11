# [React](https://github.com/rolling-scopes-school/tasks/tree/master/react) — производительность 🌟

> ℹ️ Скопировано из теоретического модуля курса для офлайн-справки внутри этого стартового проекта. Ссылки
> ниже ведут на **официальную документацию** и подобранные статьи — читай их, когда решение в `TASK.md`
> зависит от понимания мемоизации, ключей, согласования или виртуализации.

## Обзор модуля 📚

Модуль «React Performance» знакомит с техниками и лучшими практиками оптимизации производительности
React-приложений. Студенты узнают о различных стратегиях повышения скорости и эффективности своих
React-проектов. Модуль охватывает такие темы, как разделение кода, ленивая загрузка, мемоизация и
использование инструментов мониторинга производительности для поиска и устранения узких мест.

## Цели обучения 🎯

В результате изучения модуля студенты смогут:

- Понимать важность оптимизации производительности в React-приложениях.
- Использовать **мемоизацию** в React, чтобы предотвращать лишние ре-рендеры.
- Эффективно применять **React keys** для оптимизации рендеринга списков.
- Использовать хук **useCallback** из React для мемоизации функций-обработчиков.
- Применять **React.memo** для оптимизации функциональных компонентов.
- Использовать **React Profiler** для поиска узких мест производительности.
- Разбираться в **разделении кода** и **ленивой загрузке** для ускорения загрузки приложения.
- Понимать влияние **согласования (reconciliation)** и способы его оптимизации.
- Знать техники **виртуализации** для эффективного рендеринга больших списков.
- Использовать React Dev Tools, чтобы отслеживать и улучшать производительность приложения.

## Примерное время прохождения модуля ⏱️

- **7 часов**

## React Compiler (бета)

### Что такое React Compiler?

React Compiler — грядущая возможность React, которая оптимизирует производительность React-приложений,
преобразуя код во время сборки. Он анализирует компоненты React и применяет различные оптимизации, чтобы
улучшить производительность во время выполнения и уменьшить размер бандла.

### Как он связан с производительностью React?

React Compiler повышает производительность за счёт:

- **Преобразования кода:** он преобразует код React, делая его эффективнее и уменьшая объём работы,
  который браузер выполняет во время выполнения.
- **Статического анализа:** анализируя код статически, он может находить и устранять лишние ре-рендеры и
  оптимизировать процесс рендеринга.
- **Оптимизированного вывода:** компилятор генерирует оптимизированный JavaScript, который работает
  быстрее и потребляет меньше памяти.

### Зачем понимать производительность React

Понимать, как React достигает производительности, критически важно, потому что:

- **Эффективная разработка:** знание техник оптимизации позволяет разработчикам писать более эффективные и
  масштабируемые React-приложения.
- **Отладка:** это помогает находить и исправлять узкие места в приложении.
- **Использование новых возможностей:** осведомлённость о грядущих возможностях вроде React Compiler
  позволяет разработчикам в полной мере пользоваться последними оптимизациями и улучшениями React.

Подробнее см. в [документации React Compiler](https://react.dev/learn/react-compiler).

## Теория 📖

Студентам рекомендуется изучить следующие ресурсы:

1. **useCallback, useMemo, React.memo**
   - [React useCallback — официальная документация React](https://react.dev/reference/react/useCallback)
   - [React useMemo — официальная документация React](https://react.dev/reference/react/useMemo)
   - [React.memo — официальная документация React](https://react.dev/reference/react/memo)

2. **React keys (ключи)**
   - [Keeping list items in order with key — официальная документация React](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)

3. **React Profiler**
   - [React Profiler — официальная документация React](https://react.dev/reference/react/Profiler)

4. **Разделение кода и ленивая загрузка**
   - [React.lazy() — официальная документация React](https://react.dev/reference/react/lazy)
   - [Lazy loading in NextJS](https://nextjs.org/docs/pages/building-your-application/optimizing/lazy-loading)
   - [Effortless Speed: Next.js Lazy Loading](https://www.youtube.com/watch?v=vgh1InaRGUQ)

5. **Согласование (reconciliation)**
   - [React reconciliation: how it works and why should we care](https://www.developerway.com/posts/reconciliation-in-react)

6. **Техники виртуализации**
   - [react-virtualized vs. react-window)](https://blog.logrocket.com/react-virtualized-vs-react-window)
   - [react-virtualized](https://www.npmjs.com/package/react-virtualized)
   - [react-window](https://www.npmjs.com/package/react-window)

7. **React Dev Tools**
   - [React Dev Tools — официальная документация React](https://react.dev/learn/react-developer-tools)
   - [How To Debug React Apps Like A Senior Developer - Web Dev Simplified](https://www.youtube.com/watch?v=l8knG0BPr-o)
