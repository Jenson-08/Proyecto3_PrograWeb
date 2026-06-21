# Migración de UI a PrimeVue + PrimeFlex

Este documento resume la migración de la capa visual del **Catálogo de Perfumes**
desde **Bootstrap 5** hacia **PrimeVue 4 + PrimeFlex 3**, conservando intacta toda
la lógica de negocio.

## Resumen

- **Antes:** Vue 3 + Vite + Vue Router + Axios, con UI en Bootstrap 5.3.3 (CDN) y
  `style.css` propio.
- **Ahora:** misma base Vue/Vite/Router/Axios, con UI **100 % PrimeVue + PrimeFlex**.
  Se eliminaron por completo Bootstrap (CSS y JS) y todas sus clases.

## Lógica conservada sin cambios

No se modificó nada de lo siguiente:

- `src/router/index.js` (Vue Router y sus rutas).
- `src/api/index.js` (comunicación RESTful con el backend PHP / Laravel).
- Toda la lógica de los `<script setup>`: estados `ref`/`reactive`, `computed`,
  `onMounted`, `watch`, carga de datos, paginación del lado servidor, manejo de
  errores 422, eventos `flash` y emisiones `submit`/`confirm`/`change`.
- Validaciones y contratos de props/eventos entre componentes.

> Única adaptación necesaria por usar componentes nativos: en `VarianteForm`,
> `precio_usd` y `stock` se enlazan con `InputNumber`, por lo que se inicializan
> como números (`null`/`0`) en vez de cadenas. Las claves del *payload* enviado al
> backend (`presentacion`, `precio_usd`, `stock`) no cambian.

## Configuración base

- `index.html`: se eliminaron los `<link>` y `<script>` de Bootstrap por CDN.
- `src/main.js`: registro de `PrimeVue` con tema, `ConfirmationService` y
  `ToastService`; importación de `primeicons`, `primeflex` y `style.css`.
- `src/theme.js`: preset Aura personalizado (`definePreset`) con **paleta dorada**
  para conservar la identidad de marca de alta perfumería.
- `src/style.css`: se reescribió; ya no contiene Bootstrap. Solo variables de marca,
  el contenedor responsivo `.layout-container` (sustituye a `.container`) y algunas
  utilidades reutilizables (`.section-title`, `.price-tag`, `.img-placeholder`).

## Componentes PrimeVue usados por archivo

| Archivo | Componentes PrimeVue | Utilidades PrimeFlex |
|---|---|---|
| `App.vue` | `Message` (flash), `ConfirmDialog`, `Toast` | `layout-container`, `py-*`, `mb-*` |
| `components/AppNavbar.vue` | `Menubar` (slots `start`/`end`), `InputText`, `IconField`, `InputIcon`, `Button` | `flex`, `gap-*`, `align-items-center` |
| `components/AppFooter.vue` | — | `text-center`, `py-*`, `text-xs` |
| `components/AppPagination.vue` | `Paginator` (traduce evento `page` base-0 → `change` base-1) | `flex`, `justify-content-center` |
| `components/DeleteConfirm.vue` | `Button` + `useConfirm()` (dispara el `ConfirmDialog` global) | — |
| `components/ProductCard.vue` | `Card` (slots `header`/`content`), `Tag` | `flex`, `flex-column`, `justify-content-between` |
| `components/ProductoForm.vue` | `InputText`, `Textarea`, `Select`, `Checkbox`, `Button`, `Message` | `formgrid`, `grid`, `field`, `col-12`, `md:col-*` |
| `components/VarianteForm.vue` | `Select`, `InputNumber` (precio con prefijo `$`, stock con `showButtons`), `Button`, `Message` | `formgrid`, `grid`, `field`, `md:col-6` |
| `views/HomeView.vue` | `InputText`, `Button`, `ProgressSpinner` | `grid`, `col-6`, `sm:col-4`, `md:col-3` |
| `views/CategoriaView.vue` | `Breadcrumb`, `ProgressSpinner` (+ `ProductCard`, `AppPagination`) | `grid`, `sm/md/lg:col-*` |
| `views/BusquedaView.vue` | `InputText`, `Button`, `ProgressSpinner` (+ `ProductCard`, `AppPagination`) | `grid`, `flex`, `gap-2` |
| `views/productos/ProductosIndex.vue` | `DataTable` + `Column`, `Tag`, `Button` (+ `DeleteConfirm`, `AppPagination`) | `flex`, `justify-content-*` |
| `views/productos/ProductoShow.vue` | `Breadcrumb`, `Tag`, `Button`, `ProgressSpinner` (+ `DeleteConfirm`) | `grid`, `md:col-5`/`md:col-7`, `flex-wrap` |
| `views/productos/ProductoCreate.vue` | `Breadcrumb`, `ProgressSpinner` (+ `ProductoForm`) | `grid`, `justify-content-center`, `lg:col-8` |
| `views/productos/ProductoEdit.vue` | `Breadcrumb`, `ProgressSpinner` (+ `ProductoForm`) | `grid`, `lg:col-8` |
| `views/variantes/VarianteCreate.vue` | `Breadcrumb`, `ProgressSpinner` (+ `VarianteForm`) | `grid`, `md:col-6` |
| `views/variantes/VarianteEdit.vue` | `Breadcrumb`, `ProgressSpinner` (+ `VarianteForm`) | `grid`, `md:col-6` |

## Equivalencias principales (Bootstrap → PrimeVue)

- `navbar` → **Menubar** (colapsa solo en móvil/tableta).
- `table` → **DataTable** + **Column** (paginación del servidor conservada vía `Paginator`).
- `card` → **Card**; `badge` → **Tag**.
- `modal` (data-bs) → **ConfirmDialog** vía `useConfirm()`.
- `form-control` → **InputText**; `textarea` → **Textarea**; `select` → **Select**;
  checkbox → **Checkbox**; números → **InputNumber**.
- `alert` → **Message**; `spinner-border` → **ProgressSpinner**.
- `pagination` → **Paginator**; `breadcrumb` → **Breadcrumb**.
- `.container` / `.row` / `.col-*` → `.layout-container` + grilla **PrimeFlex**.

## Verificación

`npm run build` compila correctamente (329 módulos, sin errores). No quedan clases
ni atributos de Bootstrap (`btn-*`, `navbar-*`, `data-bs-*`, `form-control`, etc.)
ni dependencias de frameworks prohibidos.

## Cómo ejecutar

```bash
cd migrated/frontend
npm install
npm run dev      # desarrollo (proxy /api -> http://localhost:8000)
npm run build    # producción
```
