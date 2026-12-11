# docs/ — что читать и когда

Материалы для чтения по этой задаче. Когда возникает точка принятия решения, прочитай соответствующий
пункт здесь (или официальную документацию, на которую он ссылается), затем сделай выбор и запиши
обоснование одной строкой в `CHANGELOG.md`.

- **[`TASK.md`](./TASK.md)** — задание: что нужно сделать, разбивка по фичам и баллам, штрафы. Прочитай
  это первым.
- **[`nextjs-ssr-ssg.md`](./nextjs-ssr-ssg.md)** — подобранные материалы про SSR vs CSR vs SSG, серверные
  компоненты (React Server Components) и Next.js.
- **`node_modules/next/dist/docs/`** — документация Next.js, поставляемая с установленной здесь версией
  (после `pnpm install`). Next.js меняется быстро; если статья и эта документация расходятся, доверяй
  документации.

## Карта «решение → что читать»

| Когда ты решаешь…                                                           | Читать                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Серверные и клиентские компоненты** (что получает `'use client'`)         | `nextjs-ssr-ssg.md` → _Серверные компоненты (React Server Components)_ · [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)                                                                                               |
| **Статический (SSG) или динамический (SSR) рендеринг** для каждого маршрута | `nextjs-ssr-ssg.md` → _Понимание клиентского и серверного рендеринга_ · [Caching and revalidating](https://nextjs.org/docs/app/getting-started/caching-and-revalidating) · [`generateStaticParams`](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) |
| **Серверные экшены или клиентские библиотеки загрузки данных**              | [Forms and Server Actions](https://nextjs.org/docs/app/guides/forms) · [Fetching data](https://nextjs.org/docs/app/getting-started/fetching-data) · [`useActionState`](https://react.dev/reference/react/useActionState)                                                        |
| **Экспорт CSV** (серверный экшен или route handler)                         | [Route handlers](https://nextjs.org/docs/app/getting-started/route-handlers) · [Forms and Server Actions](https://nextjs.org/docs/app/guides/forms) · [`Content-Disposition`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Disposition)          |
| **Интернационализация** (маршрутизация, сообщения, локализованные ссылки)   | [next-intl](https://next-intl.dev/) · [`createNavigation`](https://next-intl.dev/docs/getting-started/app-router/with-i18n-routing#i18n-navigation)                                                                                                                             |
| **Изображения** (`next/image`, внешние хосты)                               | [Image optimization](https://nextjs.org/docs/app/getting-started/images) · [`remotePatterns`](https://nextjs.org/docs/app/api-reference/components/image#remotepatterns)                                                                                                        |
| **Стратегия юнит-тестирования** (что RTL может и не может покрыть с RSC)    | [Vitest](https://vitest.dev/) · [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) · [Testing Next.js with Vitest](https://nextjs.org/docs/app/guides/testing/vitest)                                                                       |
| **Объём и структура E2E** (локаль, маршруты, поиск, CSV)                    | [Playwright](https://playwright.dev/docs/intro) · [Downloads](https://playwright.dev/docs/downloads) · [Testing Next.js with Playwright](https://nextjs.org/docs/app/guides/testing/playwright)                                                                                 |

> Сами требования живут в `TASK.md`. Эта папка — для **фонового чтения**, которое помогает тебе
> самостоятельно принимать решения по задаче.
