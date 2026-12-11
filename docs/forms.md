# Формы 🌟

> ℹ️ Скопировано из теоретического модуля курса для офлайн-справки внутри этого стартового проекта. Ссылки ниже ведут на
> **официальную документацию** — читай их, когда какое-то решение в `TASK.md` зависит от понимания форм.

## Обзор модуля 📚

Модуль «Формы в React» (React Form) разбирает популярные библиотеки форм для React — **React Hook Form** и **Formik**. В этом модуле ты получишь обзор решений для работы с формами. Модуль охватывает один из самых популярных способов собрать полноценную форму с валидацией полей.

## Цели обучения 🎯

Чему ты научишься:

- Поймёшь основы работы с формами в React.
- Научишься создавать базовые формы в React.
- Узнаешь, как управлять состоянием формы средствами React.
- Разберёшься, чем отличаются контролируемые и неконтролируемые элементы форм.
- Научишься применять обработчики событий при отправке форм.
- Поймёшь, как устроена валидация форм в React.
- Познакомишься с библиотеками форм вроде **React Hook Form** или **Formik**, которые упрощают работу с формами в React.
- Разберёшься, как обрабатывать загрузку файлов в формах React.
- Узнаешь, как создавать динамические формы в React
- Научишься отправлять данные формы на сервер или в библиотеки управления состоянием.

## Примерное время прохождения модуля ⏱️

- **7 часов**

## React 19 и _useActionState_

### Что такое useActionState?

Хук [`useActionState`](https://react.dev/reference/react/useActionState) появился в React 19 и позволяет управлять состоянием более декларативно и эффективно. Он создан, чтобы упростить управление состоянием: даёт возможность описывать переходы между состояниями прямо внутри компонента.

### Как это работает?

- **Декларативные переходы состояния:** `useActionState` позволяет описывать переходы состояния декларативно, благодаря чему код становится читаемее и проще в поддержке.
- **Эффективность:** более эффективное управление переходами состояния помогает сократить лишние повторные рендеринги и повысить производительность приложения.
- **Интеграция с экшенами (actions):** хук легко сочетается с экшенами, позволяя описать, как должно меняться состояние в ответ на конкретные действия.

### Пример использования

```jsx
import { useActionState } from 'react';

async function increment(previousState, formData) {
  return previousState + 1;
}

function StatefulForm({}) {
  const [state, formAction] = useActionState(increment, 0);
  return (
    <form>
      {state}
      <button formAction={formAction}>Increment</button>
    </form>
  );
}
```

## Теория 📖

Познакомься со следующими материалами:

1. **С чего начать работу с формами в React:**

   - [видео: webDev React JS #10 Forms](https://www.youtube.com/watch?v=LLum_dcrbFo) — [15 минут]
   - [статья: Create a Form using React JS](https://www.geeksforgeeks.org/create-a-form-using-reactjs/) — [10 минут]
   - [статья: React Forms](https://www.w3schools.com/react/react_forms.asp) — [10 минут]

2. **Как создавать базовые формы в React:**

   - [react.dev: Form components](https://react.dev/reference/react-dom/components#form-components) — [5 минут]
   - [react.dev: The built-in browser &lt;form&gt; component](https://react.dev/reference/react-dom/components/form) — [10 минут]

3. **Как управлять состоянием формы средствами React:**

   - [react.dev: Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state) — [30 минут]

4. **Контролируемые и неконтролируемые элементы форм:**

   - [статья: Controlled and Uncontrolled Components in React](https://reactjsguru.com/controlled-and-uncontrolled-components-in-react/) — [20 минут]
   - [статья: Uncontrolled vs Controlled components in React](https://www.geeksforgeeks.org/controlled-vs-uncontrolled-components-in-reactjs/) — [10 минут]
   - [старая документация: Uncontrolled components](https://legacy.reactjs.org/docs/uncontrolled-components.html) — [10 минут]
   - [react.dev: Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs) — [30 минут]

5. **Как использовать обработчики событий при отправке форм:**

   - [статья: React onSubmit Event](https://www.geeksforgeeks.org/react-onsubmit-event/) — [5 минут]
   - [react.dev: State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) — [20 минут]

6. **Библиотеки форм вроде **React Hook Form**, упрощающие работу с формами в React:**

   - [React Hook Form](https://www.react-hook-form.com/get-started/) — [60 минут]

7. **Валидация форм в React:**

   - [статья: How to perform form validation in React?](https://www.geeksforgeeks.org/how-to-perform-form-validation-in-react/) — [10 минут]
   - [статья: React form validation with React Hook Form and Yup](https://dev.to/franciscomendes10866/react-form-validation-with-react-hook-form-and-yup-4a98) — [20 минут]
   - [статья: Creating a React Form Using React Hook Form and Yup in TypeScript](https://medium.com/@msgold/creating-a-react-form-using-react-hook-form-and-yup-in-typescript-640168c5ed57) — [30 минут]
   - [Yup](https://github.com/jquense/yup?tab=readme-ov-file#yup) — [25 минут]
   - [Zod](https://github.com/colinhacks/zod) — [30 минут]

8. **Как обрабатывать загрузку файлов в формах React:**

   - [статья: File uploading in React.js](https://www.geeksforgeeks.org/file-uploading-in-react-js/) — [10 минут]
   - [видео: How To Upload Files Using **React Hook Form**](https://www.youtube.com/watch?v=XlAs-Lid-TA) — [5 минут]

9. **Как создавать динамические формы в React:**

   - [статья: How to Build Dynamic Forms in React?](https://www.geeksforgeeks.org/how-to-build-dynamic-forms-in-react/) — [15 минут]
   - [статья: Build Dynamic Forms with **React Hook Form**](https://claritydev.net/blog/build-dynamic-forms-react-hook-form) — [20 минут]

10. **Как отправлять данные из формы на сервер или в библиотеки управления состоянием:**
    - [статья: Explain the process of submitting forms and handling form submissions in Redux](https://www.geeksforgeeks.org/explain-the-process-of-submitting-forms-and-handling-form-submissions-in-redux/) — [20 минут]
    - [статья: **React Hook Form** - Integrating with services](https://react-hook-form.com/get-started#Integratingwithservices) — [5 минут]

## Дополнительные материалы 📘

Расширь свои знания с помощью этих дополнительных материалов:

- [статья: React Hook Form, Formik or Redux Form?](https://react-hook-form.com/faqs#ReactHookFormFormikorReduxForm) — [10 минут]
- [Formik](https://formik.org/docs/overview) — [60 минут]
- [статья: **Formik** - Simply Handling Images/Files Upload](https://sinn.hashnode.dev/formik-simply-handling-imagesfiles-upload) — [5 минут]
- [статья: **Formik** - Handling files and reCaptcha](https://hackernoon.com/formik-handling-files-and-recaptcha-209cbeae10bc) — [10 минут]
- [статья: Building dynamic forms with **Formik** with React and TypeScript](https://scottdj92.ghost.io/building-dynamic-forms-with-formik-with-react-and-typescript/) — [20 минут]
- [статья: **Formik** - Form Submission](https://formik.org/docs/guides/form-submission) — [5 минут]
- [react.dev: useFormState](<https://react.dev/reference/react-dom/hooks/useFormState#noun-labs-1201738-(2)>) — [10 минут]
- [react.dev: useFormStatus](https://react.dev/reference/react-dom/hooks/useFormStatus) — [10 минут]
