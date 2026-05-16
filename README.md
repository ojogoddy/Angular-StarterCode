# Angular Scalable Starter Template 🚀

A production-ready Angular 19+ starter template designed for large-scale enterprise applications. This template implements a modular architecture with strict typing, reactive state management via Signals, and a comprehensive design token system.

## 🏗️ Architecture

The project follows a strict three-layer architecture to ensure maintainability and scalability:

- **`src/app/core/`**: Singleton services, global interceptors, guards, and models. This is the "brain" of the app.
- **`src/app/shared/`**: Reusable components, pipes, directives, and utility functions that are used across multiple features.
- **`src/app/features/`**: Lazy-loaded feature modules. Each feature contains its own components and routes.
- **`src/app/layouts/`**: Shell components (Main, Auth, Admin) that provide the structural frame for features.

## ✨ Key Features

- **Angular 19+ & Standalone**: Fully leverages the modern Standalone API and modern CLI builders.
- **Reactive State**: Signal-based services for state management (no heavy external libraries).
- **Type Safety**: Strict TypeScript configuration and strict Angular template checking.
- **Clean API Layer**: Generic `ApiService` wrapper with automatic URL prefixing and error handling.
- **Modern Tooling**: Pre-configured ESLint, Prettier, and VS Code settings.
- **Design Tokens**: SCSS variable system with support for spacing scales, typography, and dark mode.
- **Lazy Loading**: Route-level code splitting configured by default.

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Locally

```bash
npm start
```

Navigate to `http://localhost:4200/`.

### 3. Build for Production

```bash
npm run build
```

### 4. Linting & Formatting

```bash
npm run lint      # Check for code quality issues
npm run format    # Auto-format all files with Prettier
```

## 🛠️ Development Guide

### Adding a New Feature

1. Create a folder in `src/app/features/my-feature`.
2. Define a component: `ng generate component features/my-feature`.
3. Create `my-feature.routes.ts` for lazy loading.
4. Add the route to `src/app/app.routes.ts`.

### Using Design Tokens

Use CSS variables from `src/styles/_variables.scss`:

```scss
.my-card {
  background: var(--bg-primary);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
```

### Path Aliases

Clean imports using pre-defined path aliases:

- `@core`: Core services and models
- `@shared`: Shared components and pipes
- `@features`: Feature components
- `@env`: Environment variables

Example:

```typescript
import { AuthService } from '@core';
import { TruncatePipe } from '@shared';
```

## 📄 License

MIT
