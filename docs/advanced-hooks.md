# Продвинутые хуки и паттерны 🧩

> ℹ️ Скопировано из теоретического модуля курса для офлайн-справки внутри этого стартового проекта. Ссылки ниже ведут на
> **официальную документацию** — читай их, когда какое-то решение в `TASK.md` зависит от понимания хука или паттерна композиции.

## Обзор модуля 📚

Модуль «Продвинутые хуки и паттерны» — продолжение модуля курса про хуки. Он разбирает хуки, которые нужны, когда ты строишь **переиспользуемые и доступные компоненты**: работу с DOM через рефы, измерение макета до отрисовки, генерацию стабильных id, предоставление императивного API (imperative handle), сохранение отзывчивости интерфейса с помощью конкурентных возможностей (concurrent features) и подписку на внешние хранилища. Ещё он знакомит с **паттернами композиции**, на которых держатся хорошо спроектированные API компонентов: составные компоненты (compound components), паттерн провайдера, контролируемые и неконтролируемые компоненты и рендер-пропсы (render props).

## Цели обучения 🎯

Чему ты научишься:

- Освоишь `useRef` для хранения изменяемых значений и узлов DOM (управление фокусом, измерения).
- Поймёшь, когда вместо `useEffect` нужен `useLayoutEffect` (чтобы измерить элемент или задать ему позицию до отрисовки).
- Научишься связывать подписи (labels) и ARIA-атрибуты с помощью `useId`.
- Сможешь предоставить небольшой императивный API через `useImperativeHandle` (а в React 19 — `ref` как проп) и поймёшь, когда это антипаттерн.
- Научишься сохранять отзывчивость интерфейса с помощью `useTransition` и `useDeferredValue`.
- Разберёшься, как подписаться на внешнее хранилище через `useSyncExternalStore`.
- Поймёшь, что делают `useMemo` и `useCallback` и когда они действительно важны.
- Научишься проектировать API компонентов через составные компоненты, паттерн провайдера и контролируемые/неконтролируемые пропсы.
- Прочитаешь и поймёшь, что такое рендер-пропсы, которые сегодня в основном вытеснили хуки.

## Примерное время прохождения модуля ⏱️

- **6 часов**

## Теория 📖

Познакомься со следующими материалами:

1. **Рефы и DOM:**
   - [Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs) — как ссылаться на значения с помощью рефов
   - [Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs) — работа с DOM через рефы
   - [`useRef`](https://react.dev/reference/react/useRef)
   - [`useImperativeHandle`](https://react.dev/reference/react/useImperativeHandle)
   - [`ref` as a prop (React 19)](https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop) — `ref` как обычный проп

2. **Макет и идентичность:**
   - [`useLayoutEffect`](https://react.dev/reference/react/useLayoutEffect)
   - [`useId`](https://react.dev/reference/react/useId)

3. **Конкурентные возможности:**
   - [`useTransition`](https://react.dev/reference/react/useTransition)
   - [`useDeferredValue`](https://react.dev/reference/react/useDeferredValue)

4. **Внешние хранилища:**
   - [`useSyncExternalStore`](https://react.dev/reference/react/useSyncExternalStore)

5. **Мемоизация:**
   - [`useMemo`](https://react.dev/reference/react/useMemo)
   - [`useCallback`](https://react.dev/reference/react/useCallback)

   > Мемоизация подробно разбирается (включая профилирование) в задании **Performance**. В задании Advanced Hooks
   > это лишь фоновые знания — не строй задание вокруг неё.

6. **Паттерны композиции:**
   - [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context) — основа составных компонентов и провайдеров
   - [Scaling Up with Reducer and Context](https://react.dev/learn/scaling-up-with-reducer-and-context) — масштабирование с редьюсером и контекстом
   - [Sharing State Between Components](https://react.dev/learn/sharing-state-between-components) — контролируемые и неконтролируемые компоненты
   - [Advanced React Component Patterns](https://kentcdodds.com/blog/advanced-react-component-patterns) — составные компоненты, рендер-пропсы
   - [Render props (legacy reference)](https://legacy.reactjs.org/docs/render-props.html) — рендер-пропсы в старой документации

7. **Доступные виджеты:**
   - [WAI-ARIA Authoring Practices: Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) — паттерн диалога (модального окна)
   - [WAI-ARIA Authoring Practices: Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) — паттерн комбобокса
   - [WAI-ARIA Authoring Practices: Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) — паттерн вкладок

## Дополнительные материалы 📘

1. [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) — возможно, эффект тебе не нужен
2. [React Hooks reference](https://react.dev/reference/react/hooks) — справочник по хукам React
3. [Testing Library: user-event (keyboard, focus)](https://testing-library.com/docs/user-event/intro) — клавиатура и фокус в user-event

К концу модуля ты сможешь собирать небольшие переиспользуемые компоненты с чистыми API, отзывчивым интерфейсом и корректной работой фокуса и ARIA — и объяснять, почему каждый продвинутый хук был правильным инструментом именно там, где ты его применил.
