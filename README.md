# 🚀 [Project Name] Frontend Skeleton

> Built with **Nuxt 4 / Vue 3 · TypeScript · Pinia · Tailwind CSS v4 · shadcn-vue · Storybook**

This skeleton encodes the architecture, patterns, and conventions developed during the AllFluence project. Use it as the starting point for any role-based SaaS frontend.

---

## Quick Start

```bash
# 1. Clone and install
npm install

# 2. Environment
cp .env.example .env

# 3. Run the app
npm run dev          # Nuxt → localhost:3000

# 4. Run Storybook (separate process)
npm run storybook    # Storybook → localhost:6006
```

---

## Architecture at a Glance

```
Pages are thin wrappers → route, store wiring, event delegation
Components are dumb     → props in, events out, no store imports
Stores own state        → single source of truth, mock-first
Storybook first         → build & test in isolation before wiring
```

---

## Project Structure

```
├── app.vue                         # Root component
├── nuxt.config.ts                  # Nuxt config (modules, aliases, runtime)
├── tailwind.config.ts              # Tailwind + brand tokens + shadcn tokens
├── tsconfig.json
├── .env.example
├── .storybook/
│   ├── main.ts                     # Storybook config (Vite, aliases)
│   └── preview.ts                  # Global decorators, Tailwind import
│
├── assets/
│   └── css/
│       └── tailwind.css            # Tailwind entry + CSS variables
│
├── components/
│   ├── ui/                         # shadcn-vue base components
│   │   ├── button/
│   │   │   ├── Button.vue
│   │   │   ├── button-variants.ts
│   │   │   └── index.ts
│   │   ├── card/
│   │   ├── badge/
│   │   ├── input/
│   │   ├── label/
│   │   ├── avatar/
│   │   └── ...
│   │
│   ├── shared/                     # Shared across all roles
│   │   ├── layout/                 # Sidebar, Breadcrumbs, AppHeader
│   │   ├── forms/                  # SearchInput, FilterPanel, FormField
│   │   ├── feedback/               # EmptyState, LoadingSpinner, ErrorState
│   │   ├── overlays/               # ConfirmDialog, Modal
│   │   ├── data-display/           # InfiniteScrollContainer, DataTable
│   │   ├── messaging/              # ConversationListItem, MessageBubble
│   │   └── media/                  # BrandLogo, SocialPlatformIcon
│   │
│   ├── [role-a]/                   # Role-specific components
│   │   ├── ComponentName.vue
│   │   └── ComponentName.stories.ts
│   ├── [role-b]/
│   └── [role-c]/
│
├── composables/                    # Reusable logic (useAuth, useApi, etc.)
│   └── use*.ts
│
├── layouts/
│   └── default.vue                 # Shell layout (sidebar handled here)
│
├── middleware/                      # Route guards (auth, guest, role)
│   ├── auth.ts
│   ├── guest.ts
│   └── [role].ts
│
├── pages/                          # File-based routing (thin wrappers)
│   ├── index.vue
│   ├── login.vue
│   ├── [role-a]/
│   │   ├── index.vue               # Dashboard
│   │   ├── [feature]/
│   │   │   ├── index.vue           # List view
│   │   │   └── [id].vue            # Detail view
│   └── ...
│
├── plugins/
│   └── api.ts                      # $api client with auth token injection
│
├── stores/                         # Pinia stores (mock-first)
│   ├── auth.ts
│   ├── toast.ts
│   └── [domain].ts
│
├── types/
│   ├── enums.ts                    # SCREAMING_SNAKE enums
│   ├── models.ts                   # Centralized interfaces
│   └── forms.ts                    # Form/filter/sort types
│
└── utils/
    ├── cn.ts                       # clsx + tailwind-merge
    ├── formatters.ts               # Currency, date, number helpers
    └── validators.ts               # Form validation helpers
```

---

## Core Principles

### 1. Pages Are Thin Wrappers
Pages handle routing, store wiring, and event delegation. They don't contain business logic or complex templates.

```vue
<!-- pages/[role]/jobs/index.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'default' })

const store = useJobsStore()
const { jobs, isLoading } = storeToRefs(store)
onMounted(() => store.fetchJobs())

function handleApply(jobId: string) { store.applyToJob(jobId) }
</script>

<template>
  <div>
    <JobCard v-for="job in jobs" :key="job.id" :job="job" @apply="handleApply" />
  </div>
</template>
```

### 2. Components Are Dumb
Props in, events out. No store imports inside components.

```vue
<script setup lang="ts">
interface Props { title: string; count: number }
defineProps<Props>()
const emit = defineEmits<{ select: [id: string] }>()
</script>
```

### 3. Pinia Stores Only Where Justified
Use stores for cross-component shared state and complex stateful behavior. Simple CRUD pages can use inline composables or direct API calls.

### 4. Storybook First
Build every component in isolation with stories covering: Default, Loading, Empty, Error, and edge cases.

### 5. Mock-First Backend Integration
Stores ship with mock data marked by `// ⚠️ BACKEND:` comments. The backend team replaces these incrementally.

---

## Naming Conventions

| Thing            | Convention            | Example                          |
|------------------|-----------------------|----------------------------------|
| Components       | `PascalCase.vue`      | `JobCard.vue`                    |
| Stories          | `PascalCase.stories.ts` | `JobCard.stories.ts`           |
| Composables      | `use*.ts`             | `useJobFilters.ts`               |
| Stores           | `camelCase.ts`        | `jobs.ts` (not `jobsStore.ts`)   |
| Types/Enums      | `camelCase.ts`        | `models.ts`, `enums.ts`          |
| Props            | Full words            | `showApplyButton` not `showBtn`  |
| Events           | Verb phrases          | `apply`, `viewDetails`           |
| Computed         | Descriptive, no `get` | `formattedBudget`, `isActive`    |
| Handlers         | `handle*`             | `handleSubmit`, `handleClick`    |
| Enum values      | `SCREAMING_SNAKE`     | `JobStatus.ACTIVE`               |
| Storybook titles | `Category/Component`  | `Influencer/JobCard`             |

---

## Component Folder Organization

Role-specific components live under `components/[role]/[feature]/`:

```
components/
├── [role-a]/
│   ├── discovery/          # Feature grouping
│   │   ├── DiscoveryCard.vue
│   │   └── DiscoveryCard.stories.ts
│   └── jobs/
│       ├── JobCard.vue
│       └── JobCard.stories.ts
```

Storybook titles follow: `RoleName/Feature/ComponentName`

---

## Import Conventions

```typescript
// shadcn-vue base
import { Button } from '~/components/ui/button'
import { Card, CardHeader } from '~/components/ui/card'

// Shared components
import ConfirmDialog from '@/components/shared/overlays/ConfirmDialog.vue'
import SearchInput from '@/components/shared/forms/SearchInput.vue'

// Types (always use `type` keyword for interfaces)
import type { Job, User } from '@/types/models'
import { JobStatus, UserType } from '@/types/enums'

// Utils
import { cn } from '@/utils/cn'
```

---

## Key Patterns

### Computed Formatting
```typescript
const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(props.price)
)
```

### Event Emissions (emit lightweight identifiers)
```typescript
const emit = defineEmits<{ apply: [jobId: string]; cancel: [] }>()
```

### Conditional Rendering
```vue
<div v-if="loading">Loading...</div>
<div v-else-if="error">Error: {{ error }}</div>
<div v-else-if="items.length === 0">No items found</div>
<div v-else>
  <Item v-for="item in items" :key="item.id" :item="item" />
</div>
```

### cn() Class Merging
```typescript
import { cn } from '@/utils/cn'
const className = cn('base-classes', condition && 'conditional', props.class)
```

---

## Gotchas & Lessons Learned

- **Vue SFC compiler quirk**: `new Set<string>()` in `withDefaults` is misread as HTML. Use `new Set()` and rely on the Props interface for typing.
- **Nested `<button>` elements**: Invalid HTML. Use `<div role="button" tabindex="0">` with `@click.stop` on nested actions.
- **CSS variables in Storybook**: Prefer concrete classes (`bg-red-500`) over CSS variable classes (`bg-destructive`) when variables may not resolve.
- **`SocialPlatformIcon`** is the preferred icon component over `PlatformIcon` (more feature-complete).
- **Middleware is commented out during dev**: Uncomment when auth flow is ready.

---

## Commands

```bash
npm run dev              # Nuxt dev server (localhost:3000)
npm run storybook        # Storybook (localhost:6006)
npm run build            # Production build
npm run preview          # Preview production build
npm run build-storybook  # Static Storybook
npm run type-check       # TypeScript checking
npm run lint             # Lint
```

---

## Workflow

1. **Design in Storybook** → test all states in isolation
2. **Build component** → use shadcn primitives, emit events
3. **Write stories** → Default, Loading, Empty, Error, edge cases
4. **Create/update store** → mock data with `// ⚠️ BACKEND:` markers
5. **Wire into page** → thin wrapper, store + component connection
6. **Iterate** → refine based on review
