# modal-form-fsd

**Live:** [https://modal-form-fsd.netlify.app/](https://modal-form-fsd.netlify.app/)

A Next.js demo app with a modal and a user-creation form. The codebase follows **Feature-Sliced Design** (`app` → `widgets` → `features` → `entities` → `shared`).

## Stack

- **Next.js** (App Router), **TypeScript**
- **Tailwind CSS**, **shadcn/ui**-style components
- Forms: **react-hook-form** + **zod**
- Tooling: **ESLint**, **Prettier**, **Stylelint**, **Husky** + lint-staged, **EditorConfig**

## Getting started

Requires **Node.js ≥ 20.9** (see `package.json` → `engines`).

```bash
npm install
npm run dev
```

Other scripts: `npm run lint`, `npm run lint:css`, `npm run build`, `npm run format`.

## What’s in the repo

- **`ModalWindow`** (`shared/ui/modal-window`) — reusable modal; open/close state stays inside the component, so callers don’t need modal hooks or context. Supports render props and an optional `trigger`.
- **`UserCreateForm`** (`features/user-create`) — validated (zod) multi-step form; the view layer is separated from the react-hook-form adapter so the form library can be swapped or the form reused outside a modal.
- **`CreateUserModalWindow`** (`widgets/create-user-modal`) — modal shell with title + form; no extra open/close logic here—only composition.

The home page renders `<CreateUserModalWindow />` as an example.
