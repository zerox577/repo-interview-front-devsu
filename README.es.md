# Devsu Productos Financieros

Aplicación web de gestión de productos financieros construida con **Angular 21**, **TypeScript 5.9** y **Signals**. Sigue **Arquitectura Limpia**, **principios SOLID** y componentes **standalone** sin NgModules.

---

## Tabla de Contenidos

- [Descripción del Proyecto](#descripción-del-proyecto)
- [Estructura de Directorios](#estructura-de-directorios)
- [Stack Tecnológico](#stack-tecnológico)
- [Fuente](#fuente)
- [Buenas Prácticas y Clean Code](#buenas-prácticas-y-clean-code)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Ejecutar Pruebas](#ejecutar-pruebas)
- [¿Por qué Vitest y no Jest?](#por-qué-vitest-y-no-jest)

---

## Descripción del Proyecto

Esta aplicación permite gestionar productos financieros (crear, leer, actualizar, eliminar) mediante una interfaz responsiva. Consume una API REST con configuración de proxy, implementa **lazy loading** en todas las rutas y usa **Signals** para el manejo de estado en lugar de librerías tradicionales.

Funcionalidades:
- Listado de productos con búsqueda, paginación y columnas ordenables
- Creación y edición de productos con validación del lado del cliente
- Eliminación de productos con modal de confirmación
- Menú contextual por fila para acciones de producto
- Tooltips en los encabezados de columna
- Manejo de estado reactivo con Signals

---

## Estructura de Directorios

```
src/
├── app/
│   ├── core/                        # Lógica de negocio, modelos, servicios
│   │   ├── constants/               # Endpoints de API y constantes
│   │   │   ├── api.constants.ts
│   │   │   └── endpoints.constants.ts
│   │   ├── models/                  # Interfaces y tipos TypeScript
│   │   │   └── financial-product.model.ts
│   │   └── services/                # Servicios HTTP (comunicación con API)
│   │       └── financial-product.service.ts
│   │
│   ├── shared/                      # Componentes reutilizables (dumb)
│   │   ├── components/
│   │   │   ├── search-box/          # Input de búsqueda
│   │   │   ├── table/               # Tabla genérica con columnas dinámicas
│   │   │   └── paginator/           # Controles de paginación
│   │   ├── directives/
│   │   │   └── tooltip.directive.ts  # Tooltip al hacer hover
│   │   └── pipes/
│   │       └── date-format.pipe.ts   # Formato ISO → YYYY-MM-DD
│   │
│   ├── features/                    # Módulos de funcionalidad (contenedores)
│   │   ├── home/                    # Página principal: tabla + búsqueda + paginación
│   │   │   └── context-menu/        # Menú desplegable por fila
│   │   ├── product-form/            # Formulario de crear/editar producto
│   │   └── product-delete/          # Modal de confirmación de eliminación
│   │
│   ├── layouts/                     # Layout principal de la app
│   │   └── main-layout/             # Header + router-outlet
│   │
│   ├── state/                       # Estado reactivo (Signals)
│   │   └── products.state.ts        # Estado de la colección de productos
│   │
│   ├── environments/                # Configuración de entornos
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   │
│   ├── app.config.ts                # Proveedores y configuración
│   ├── app.routes.ts                # Definición de rutas (lazy loading)
│   ├── app.ts                       # Componente raíz standalone
│   └── app.spec.ts
│
├── proxy/                           # Configuración de proxy de desarrollo
│   └── proxy.conf.json              # Redirige /bp/* → localhost:3002
│
├── public/                          # Archivos estáticos
├── styles.scss                      # Estilos globales (reset, fuentes, body)
└── index.html                       # HTML de entrada
```

### Responsabilidades de cada directorio

| Directorio | Propósito |
|-----------|-----------|
| `core/` | Capa de lógica de negocio: modelos, servicios HTTP, constantes. Sin dependencias de UI. |
| `shared/` | Componentes reutilizables sin lógica de negocio. Solo `@Input()` / `@Output()`. |
| `features/` | Componentes contenedores con lógica de página, componen componentes shared. |
| `layouts/` | Esqueleto de la app: header + router outlet. Define la estructura general. |
| `state/` | Estado reactivo basado en Signals, inyectado como servicio root. |
| `proxy/` | Proxy de desarrollo para evitar CORS con el backend. |

---

## Stack Tecnológico

| Tecnología | Versión |
|-----------|---------|
| Angular | 21.2+ |
| TypeScript | 5.9 |
| Vitest | 4.1 (ejecutor de pruebas) |
| @vitest/coverage-v8 | 4.1 (cobertura) |
| jsdom | 28 (entorno de pruebas) |
| SCSS | — |
| Node.js | >= 18 |

---

## Fuente

El proyecto usa **Inter** (Google Font) como tipografía principal:

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

Inter fue elegida por su excelente legibilidad en pantallas, su generosa altura de x y su apariencia geométrica limpia, ideal para interfaces con muchos datos.

---

## Buenas Prácticas y Clean Code

### Arquitectura
- **Arquitectura Limpia**: separación en capas `core`, `shared`, `features`, `layouts` y `state`
- **Componentes standalone**: sin NgModules; cada componente declara sus dependencias via `imports: []`
- **Lazy loading**: todas las rutas usan `loadComponent` con `import()` dinámico
- **Signals en vez de RxJS Subject**: el estado usa Signals (`signal`, `computed`) en lugar de librerías de estado tradicionales

### Principios SOLID
- **Responsabilidad Única**: cada componente/archivo tiene un propósito claro
- **Abierto/Cerrado**: componentes shared son extensibles mediante `@Input()` de configuración
- **Sustitución de Liskov**: tipos concretos (`FinancialProduct[]`, `keyof FinancialProduct`) en lugar de genéricos `<T>` en templates
- **Segregación de Interfaces**: `ColumnConfig` expone solo lo que el template necesita
- **Inversión de Dependencias**: los servicios inyectan abstracciones HTTP de Angular, nunca implementaciones concretas

### Calidad de Código
- **TypeScript modo estricto**: tipado completo sin casts `any` (excepto acceso `component['prop']` en tests)
- **Angular Signals**: estado inmutable via `set()`, derivaciones computadas via `computed()`
- **Imports directos**: se evitan archivos barrel `index.ts` por problemas de análisis estático
- **Nomenclatura CSS**: convención BEM (`block__element--modifier`) por componente SCSS
- **Sin frameworks CSS**: SCSS puro sin Bootstrap, Tailwind ni Material

### Pruebas
- **Pruebas unitarias con Vitest**: 115+ tests en 13 archivos spec
- **Cobertura ≥ 85%**: Funciones (85%), Statements (89%), Branches (91%), Lines (95%)
- **HttpTestingController**: llamadas HTTP simuladas sin endpoints reales
- **Mocks de estado**: el estado se simula mediante dobles de prueba basados en signals

---

## Requisitos

- Node.js >= 18
- npm >= 10
- Angular CLI 21.x: `npm install -g @angular/cli`
- Servidor backend corriendo en `localhost:3002` (o modificar `proxy/proxy.conf.json`)

---

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>
cd devsu-financial-products

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (con proxy al backend)
npm start
```

Navegar a `http://localhost:4200/`. El proxy redirige automáticamente las peticiones `/bp/*` a `http://localhost:3002`.

---

## Uso

### Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia servidor de desarrollo con proxy |
| `npm run build` | Build de producción |
| `npm test` | Ejecuta pruebas unitarias con cobertura |
| `npm run watch` | Build de desarrollo con modo watch |

### Flujo de la aplicación

1. **Pantalla principal** — lista todos los productos en tabla paginada con búsqueda
2. **Agregar producto** — click en "Agregar" → llenar formulario → enviar
3. **Editar producto** — click en menú contextual (⋮) → "Editar" → modificar campos → enviar
4. **Eliminar producto** — click en menú contextual (⋮) → "Eliminar" → confirmar

---

## Ejecutar Pruebas

```bash
npm test
```

Ejecuta todas las pruebas unitarias con Vitest y genera un reporte de cobertura. Los umbrales mínimos de cobertura están configurados en `angular.json`.

---

## ¿Por qué Vitest y no Jest?

| Aspecto | Vitest | Jest |
|---------|--------|------|
| **Compatibilidad** | ESM nativo, funciona directamente con `@angular/build:unit-test` de Angular 21 | Requiere `jest-preset-angular` y configuración compleja de transform ESM |
| **Rendimiento** | Usa esbuild para transformar — significativamente más rápido que `ts-jest` | Pipeline de transformación más lento |
| **Configuración** | Cero config con Angular CLI; `angular.json` es la única fuente de verdad | Requiere `jest.config.js` separado y configuración manual de transformers |
| **API** | Misma API `describe`/`it`/`expect`; `vi.fn()` en vez de `jest.fn()` — migración trivial | API nativa de Jest |
| **Cobertura** | Integrada via `@vitest/coverage-v8` — alternativa rápida a Istanbul | Cobertura Istanbul integrada |
| **Desarrollo activo** | Evolución rápida, alineado con el ecosistema Vite | Maduro pero con menos movimiento |

**Conclusión**: Vitest es la elección natural para Angular 21 porque `@angular/build` usa Vitest internamente como su ejecutor de pruebas por defecto. Usar Jest requeriría **configuración manual**, **transformers adicionales** y **luchar contra el sistema de build de Angular** — sin beneficios significativos frente a la API casi idéntica de Vitest.
