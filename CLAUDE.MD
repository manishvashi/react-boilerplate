# Project Name: React Application Context

Persistent system guidelines and commands for building and maintaining this React workspace.

## 🛠️ Tech Stack & Constraints

- **Core:** React 18+, TypeScript (strict mode), Vite
- **Styling:** Tailwind CSS (utility-first, no inline styles or style objects)
- **State Management:** React Context (local/globalUI), TanStack Query / WatermelonDB (server/data state)
- **UI Components:** Radix UI / Shadcn UI primitives
- **Testing & Quality:** Vitest, React Testing Library, ESLint, Prettier
- **Dependencies:** Avoid adding new packages unless explicitly requested.

## 💻 Core Terminal Commands

### Development & Build

- Start dev server: `npm run dev`
- Build application: `npm run build`
- Preview build: `npm run preview`

### Code Quality & Validation

- **Format code (Run First):** `npm run format`
- **Lint & Check Errors:** `npm run lint`
- Type-check codebase: `npm run type-check`

### Testing

- Run all unit tests: `npm run test`
- Run tests with coverage: `npm run test:coverage`
- Open Vitest UI dashboard: `npm run test:ui`

## 📐 Architecture & Directory Layout

```text
src/
├── assets/          # Static media, icons, global fonts
├── components/      # Shared, stateless global UI elements (Button, Input)
├── context/         # Global React Context providers (Auth, Theme)
├── features/        # Feature-driven modules (domain isolated)
│   └── [feature-name]/
│       ├── components/  # Feature-specific UI sub-components
│       ├── hooks/       # Co-located custom hooks for this feature
│       ├── services/    # API requests, mutations, or data mapping
│       └── index.ts     # Public API entry-point for the feature
├── hooks/           # App-wide reusable custom React hooks
├── utils/           # Pure utility helpers and data formatters
└── main.tsx         # Application entry point
```

## 🎨 React & TypeScript Standards

### Component Structure

- **Functional only:** Always use functional components; never write class components.
- **Named exports:** Export components using `export function ComponentName() {}`. Avoid `default` exports.
- **Props Definition:** Prefer TypeScript `interface` over `type` for defining React props.
- **Destructuring:** Destructure props directly inside the function signature wrapper.

### State & Hooks Management

- **Co-location:** Co-locate feature-specific custom hooks within their respective `features/hooks/` folders.
- **Custom Hooks:** Extract complex state, side effects (`useEffect`), and fetch triggers into custom hooks. Do not crowd the UI component file.
- **Derived State:** Compute data on the fly during render loops instead of synching values inside redundant `useState` definitions.

### Quality & Enforcement Workflow

- Always execute `npm run format` immediately after generating or rewriting files to align styling.
- Execute `npm run lint` and `npm run type-check` before declaring a coding task finished.
- Co-locate unit test files (`*.test.tsx`) in the exact folder of the element they target.

## Git Commits

- Never add `Co-Authored-By` trailers or AI attribution lines to commit messages or PR descriptions.
