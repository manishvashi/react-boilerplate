# React Starter

A minimal React boilerplate powered by **Vite 8**, **React 19**, and **Tailwind CSS v4** — designed to get you from zero to running in under a minute.

## Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI library |
| [Vite](https://vite.dev) | 8 | Dev server & bundler |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first CSS |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | latest | Fast JS/JSX linter |

Tailwind v4 is wired in as a **Vite plugin** (`@tailwindcss/vite`) — no `tailwind.config.js` needed.

## Prerequisites

- [Node.js](https://nodejs.org) ≥ 20
- npm ≥ 10 (bundled with Node)

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/your-username/react-boilerplate.git
cd react-boilerplate

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server with HMR |
| `npm run build` | Build for production (output: `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint source files with Oxlint |

## Project Structure

```
react-boilerplate/
├── public/              # Static assets served as-is
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Root application component
│   ├── index.css        # Global styles & Tailwind imports
│   └── main.jsx         # Entry point — mounts <App /> to #root
├── index.html           # HTML shell
├── vite.config.js       # Vite + Tailwind plugin config
└── .oxlintrc.json       # Oxlint rules (React hooks, exports)
```

## Using Tailwind v4

Tailwind v4 drops the config file in favour of CSS-first configuration. Add your design tokens directly in `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(60% 0.2 250);
  --font-sans: "Inter", sans-serif;
}
```

Utility classes are then available anywhere in your JSX without any extra setup.

## Customising the Linter

Lint rules live in [.oxlintrc.json](.oxlintrc.json). The defaults enforce React hooks rules and flag non-component exports from component files. Add or adjust rules there to match your team's conventions.

## Building for Production

```bash
npm run build
```

The optimised output lands in `dist/`. You can serve it with any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.) or preview it locally:

```bash
npm run preview
```

## What to Add Next

This starter is intentionally thin. Common additions:

- **TypeScript** — rename files to `.tsx` / `.ts` and add `tsconfig.json`
- **Router** — `npm install react-router`
- **Data fetching** — `npm install @tanstack/react-query`
- **UI primitives** — `npm install @radix-ui/react-*`
- **Testing** — `npm install -D vitest @testing-library/react`

## License

MIT
