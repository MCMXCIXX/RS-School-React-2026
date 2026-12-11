# docs/ — что читать и когда

Материалы для чтения по этой задаче. Когда возникает точка принятия решения, прочитай соответствующий
пункт здесь (или официальную документацию, на которую он ссылается), затем сделай выбор и запиши
обоснование одной строкой в `CHANGELOG.md`.

- **[`TASK.md`](./TASK.md)** — задание: что оптимизировать, разбивка по фазам/баллам и штрафы. Прочитай
  это первым.
- **[`profiling-workflow-guide.md`](./profiling-workflow-guide.md)** — шаг за шагом: react-scan, запись
  четырёх взаимодействий в React DevTools Profiler и структура `PERFORMANCE.md`.
- **[`performance.md`](./performance.md)** — подобранные материалы про мемоизацию, ключи, согласование,
  виртуализацию и React DevTools.

Сначала установи расширение **React Developer Tools**:
[Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) ·
[Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/).

## Карта «решение → что читать»

| Когда ты решаешь…                                                                | Читать                                                                                                                                                                   |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Методика измерений** (какие взаимодействия, какие метрики, как сравнивать)     | `profiling-workflow-guide.md` · [React Developer Tools](https://react.dev/learn/react-developer-tools) · [`<Profiler>`](https://react.dev/reference/react/Profiler)      |
| **Где нужен `useMemo`** (какие вычисляемые значения)                             | `performance.md` → _useCallback, useMemo, React.memo_ · [`useMemo`](https://react.dev/reference/react/useMemo) — включая _Should you add useMemo everywhere?_            |
| **Где нужен `useCallback`** (какие обработчики)                                  | [`useCallback`](https://react.dev/reference/react/useCallback) — включая _Should you add useCallback everywhere?_                                                        |
| **Каким компонентам нужен `React.memo`** (и как сохранять их пропсы стабильными) | [`memo`](https://react.dev/reference/react/memo) — включая _Minimizing props changes_                                                                                    |
| **Подход к виртуализации** (библиотека или самописное окно)                      | `performance.md` → _Техники виртуализации_ · [react-window](https://github.com/bvaughn/react-window) · [react-virtualized](https://github.com/bvaughn/react-virtualized) |

Также прочитай по ходу работы (это не решения — они питают решения выше):

- **Поиск причины** медленного рендера (кто перерендерился и почему): `profiling-workflow-guide.md` →
  _Использование react-scan_ · `performance.md` → _Согласование (reconciliation)_ · [Render and commit](https://react.dev/learn/render-and-commit)
- **Ключи** для списков и таблиц (оцениваемое требование): `performance.md` → _React keys (ключи)_ ·
  [Keeping list items in order with `key`](https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key)

> Сами требования живут в `TASK.md`. Эта папка — для **фонового чтения**, которое помогает тебе
> самостоятельно принимать решения по задаче.
