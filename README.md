# Devsu Financial Products

A financial products management web application built with **Angular 21**, **TypeScript 5.9**, and **Signals**. It follows **Clean Architecture**, **SOLID principles**, and **standalone components** with no NgModules.

---

## Table of Contents

- [Project Description](#project-description)
- [Directory Structure](#directory-structure)
- [Tech Stack](#tech-stack)
- [Font](#font)
- [Best Practices & Clean Code](#best-practices--clean-code)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Running Tests](#running-tests)
- [Why Vitest instead of Jest?](#why-vitest-instead-of-jest)

---

## Project Description

This application allows users to manage financial products (create, read, update, delete) through a responsive interface. It consumes a REST API backend with a proxy configuration, implements lazy loading for all routes, and uses **Signals** for state management instead of traditional state management libraries.

Key features:
- Product listing with search, pagination, and sortable columns
- Product creation and editing with client-side validation
- Product deletion with confirmation modal
- Context menu per row for product actions
- Tooltips on table column headers
- Reactive state management with Signals

---

## Directory Structure

```
src/
├── app/
│   ├── core/                        # Business logic, models, services
│   │   ├── constants/               # API endpoints & app constants
│   │   │   ├── api.constants.ts
│   │   │   └── endpoints.constants.ts
│   │   ├── models/                  # TypeScript interfaces & types
│   │   │   └── financial-product.model.ts
│   │   └── services/                # HTTP services (API communication)
│   │       └── financial-product.service.ts
│   │
│   ├── shared/                      # Reusable dumb components & utilities
│   │   ├── components/
│   │   │   ├── search-box/          # Search input component
│   │   │   ├── table/               # Generic data table with dynamic columns
│   │   │   └── paginator/           # Pagination controls
│   │   ├── directives/
│   │   │   └── tooltip.directive.ts  # Tooltip on hover
│   │   └── pipes/
│   │       └── date-format.pipe.ts   # ISO date → YYYY-MM-DD formatting
│   │
│   ├── features/                    # Feature modules (containers)
│   │   ├── home/                    # Main page: products table + search + pagination
│   │   │   └── context-menu/        # Dropdown menu per product row
│   │   ├── product-form/            # Create / Edit product form
│   │   └── product-delete/          # Delete confirmation modal
│   │
│   ├── layouts/                     # App shell layout
│   │   └── main-layout/             # Header + router-outlet wrapper
│   │
│   ├── state/                       # Reactive state (Signals)
│   │   └── products.state.ts        # Products collection state
│   │
│   ├── environments/                # Environment configs
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   │
│   ├── app.config.ts                # App providers & configuration
│   ├── app.routes.ts                # Route definitions (lazy loaded)
│   ├── app.ts                       # Root standalone component
│   └── app.spec.ts
│
├── proxy/                           # Dev proxy configuration
│   └── proxy.conf.json              # Proxies /bp/* → localhost:3002
│
├── public/                          # Static assets
├── styles.scss                      # Global styles (reset, fonts, body)
└── index.html                       # Entry HTML
```

### Directory responsibilities

| Directory | Purpose |
|-----------|---------|
| `core/` | Business logic layer: models, HTTP services, constants. No Angular framework dependencies beyond HTTP. |
| `shared/` | Dumb, reusable components with no business logic. Pure `@Input()` / `@Output()`. |
| `features/` | Container components that hold page-level logic and compose shared components. |
| `layouts/` | App shell: header + router outlet. Defines the overall page structure. |
| `state/` | Signal-based reactive state, injected as a root service. |
| `proxy/` | Dev proxy to avoid CORS issues with the backend. |

---

## Tech Stack

| Technology | Version |
|-----------|---------|
| Angular | 21.2+ |
| TypeScript | 5.9 |
| Vitest | 4.1 (test runner) |
| @vitest/coverage-v8 | 4.1 (coverage) |
| jsdom | 28 (test environment) |
| SCSS | — |
| Node.js | >= 18 |

---

## Font

The project uses **Inter** (Google Font) as the primary typeface:

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

Inter was chosen for its excellent readability on screens, generous x-height, and clean geometric appearance that works well for data-heavy interfaces.

---

## Best Practices & Clean Code

### Architecture
- **Clean Architecture**: separation into `core`, `shared`, `features`, `layouts`, and `state` layers
- **Standalone components**: no NgModules; each component declares its own dependencies via `imports: []`
- **Lazy loading**: all routes use `loadComponent` with dynamic `import()`
- **Signals over RxJS Subject**: state management leverages Angular Signals (`signal`, `computed`) instead of traditional state management libraries

### SOLID Principles
- **Single Responsibility**: each component/file has one clear concern
- **Open/Closed**: shared components are extensible via `@Input()` configuration
- **Liskov Substitution**: concrete types (`FinancialProduct[]`, `keyof FinancialProduct`) instead of generic `<T>` in templates
- **Interface Segregation**: `ColumnConfig` exposes only what the template needs
- **Dependency Inversion**: services inject Angular HTTP abstractions, never concrete implementations

### Code Quality
- **TypeScript strict mode**: full typing with no `any` casts (except test `component['prop']` access)
- **Angular Signals**: immutable state updates via `set()`, computed derivations via `computed()`
- **Direct imports**: barrel `index.ts` files are avoided due to static analysis issues
- **CSS naming**: BEM-like convention (`block__element--modifier`) per component SCSS
- **No CSS frameworks**: pure SCSS with no Bootstrap, Tailwind, or Material

### Testing
- **Unit tests with Vitest**: 100+ tests across 13 spec files
- **Coverage ≥ 85%**: Functions (85%), Statements (89%), Branches (91%), Lines (95%)
- **HttpTestingController**: HTTP calls are mocked without hitting real endpoints
- **Component mocks**: state is mocked via signal-based test doubles

---

## Prerequisites

- Node.js >= 18
- npm >= 10
- Angular CLI 21.x: `npm install -g @angular/cli`
- Backend server running on `localhost:3002` (or modify `proxy/proxy.conf.json`)

---

## Installation

```bash
# Clone the repository
git clone <repo-url>
cd devsu-financial-products

# Install dependencies
npm install

# Start the development server (with proxy to backend)
npm start
```

Navigate to `http://localhost:4200/`. The proxy automatically forwards `/bp/*` requests to `http://localhost:3002`.

---

## Usage

### Available commands

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server with proxy |
| `npm run build` | Production build |
| `npm test` | Run unit tests with coverage |
| `npm run watch` | Development build with watch mode |

### Application flow

1. **Home page** — lists all products in a paginated table with search
2. **Add product** — click "Agregar" → fill form → submit
3. **Edit product** — click context menu (⋮) → "Editar" → modify fields → submit
4. **Delete product** — click context menu (⋮) → "Eliminar" → confirm modal

---

## Running Tests

```bash
npm test
```

This runs all unit tests with Vitest and generates a coverage report. Minimum coverage thresholds are enabled in `angular.json`.

---

## Why Vitest instead of Jest?

| Aspect | Vitest | Jest |
|--------|--------|------|
| **Compatibility** | Native ESM, works out of the box with Angular 21's `@angular/build:unit-test` | Requires `jest-preset-angular` and complex ESM transform configuration |
| **Performance** | Uses esbuild for transform — significantly faster than `ts-jest` | Slower transform pipeline |
| **Configuration** | Zero config with Angular CLI; `angular.json` is the single source of truth | Requires separate `jest.config.js`, manual transformer setup |
| **API compatibility** | Same `describe`/`it`/`expect` API; `vi.fn()` instead of `jest.fn()` — trivial migration | Native Jest API |
| **Coverage** | Built-in via `@vitest/coverage-v8` — fast Istanbul alternative | Built-in Istanbul coverage |
| **Active development** | Rapidly evolving, aligned with Vite ecosystem | Mature but slower moving |

**Conclusion**: Vitest is the natural choice for Angular 21 because `@angular/build` uses Vitest internally as its default test runner. Using Jest would require **manual configuration**, **additional transformers**, and **fighting Angular's build system** — all without meaningful benefits over Vitest's near-identical API.
