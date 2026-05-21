# My React App

A React starter project built with **Vite**, **TypeScript**, and **Tailwind CSS**.

## Stack

- React 18
- TypeScript 5
- Vite 5 (dev server + bundler)
- Tailwind CSS 3 (utility-first styling)

## Prerequisites

- Node.js 18+ (Node 20 LTS recommended)
- npm (or pnpm / yarn / bun — adjust commands accordingly)

## Getting started

From the project root:

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev
```

## Available scripts

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Starts Vite dev server with hot module reload      |
| `npm run build`   | Type-checks and builds the production bundle       |
| `npm run preview` | Locally previews the production build              |
| `npm run lint`    | Runs ESLint (add an `eslint.config.js` to use)     |

## Project structure

```
my-react-app/
├── index.html              # Vite entry HTML
├── package.json
├── postcss.config.js       # PostCSS + Tailwind plugin
├── tailwind.config.js      # Tailwind config (content paths, theme)
├── tsconfig.json           # Root TS config (references app + node)
├── tsconfig.app.json       # App-side TS config
├── tsconfig.node.json      # Node-side TS config (vite.config.ts)
├── vite.config.ts          # Vite + React plugin
├── public/                 # Static assets served as-is
└── src/
    ├── App.tsx             # Root React component
    ├── main.tsx            # React entry point — mounts <App />
    ├── index.css           # Tailwind directives
    └── vite-env.d.ts       # Vite type declarations
```

## Next steps

- Add a router: `npm install react-router-dom`
- Add ESLint: `npm install -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh`
- Add testing: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`
- Customize Tailwind theme in `tailwind.config.js`
