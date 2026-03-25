# State Management with Pinia

## When to Use a Store

**Use a Pinia store when:**
- State is shared across multiple pages or components
- Complex stateful behavior (search + filters + pagination)
- Cross-component communication is needed
- Centralized API logic with caching/error handling

**Skip a store when:**
- Simple CRUD with no shared state
- One-off data fetches
- Component-local state (use `ref()` / `reactive()`)

## Architecture

```
┌─────────────────────────────────┐
│          PINIA STORES           │
│   (Global state, single truth)  │
├─────────────────────────────────┤
│  useAuthStore  → session, login │
│  useToastStore → notifications  │
│  use[X]Store   → domain state   │
└──────────────┬──────────────────┘
               │
     Components connect via:
     • storeToRefs() for reactive state
     • store.action() for mutations
               │
┌──────────────▼──────────────────┐
│        VUE COMPONENTS           │
│    (Presentational, dumb)       │
└─────────────────────────────────┘
```

## Store Structure

Every store has three parts:

```typescript
export const useExampleStore = defineStore('example', () => {
  // 1. State
  const items = ref<Item[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // 2. Getters (computed)
  const activeItems = computed(() => items.value.filter(i => i.status === 'active'))
  const itemCount = computed(() => items.value.length)

  // 3. Actions (functions)
  async function fetchItems() {
    isLoading.value = true
    try {
      // ⚠️ BACKEND: GET /api/items
      items.value = mockItems // Replace with API call
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed'
    } finally {
      isLoading.value = false
    }
  }

  return { items, isLoading, error, activeItems, itemCount, fetchItems }
})
```

## Connecting Store to Page

```vue
<script setup>
const store = useExampleStore()
const { items, isLoading } = storeToRefs(store)

onMounted(() => store.fetchItems())

function handleSelect(id: string) {
  store.selectItem(id)
}
</script>

<template>
  <ItemCard
    v-for="item in items"
    :key="item.id"
    :item="item"
    @select="handleSelect"
  />
</template>
```

## Key Principles

1. **Components are dumb** — They receive data via props and emit events. No store imports.
2. **Pages connect stores to components** — The wiring happens at the page level.
3. **Single source of truth** — One store owns each piece of data.
4. **Validation errors flow from store** — Store validates, component displays errors.

## Mock-First Pattern

```typescript
// ⚠️ BACKEND: GET /api/items
// Expected: { data: Item[], pagination: {...} }
await mockDelay()
items.value = MOCK_ITEMS
```

The backend team searches for `⚠️ BACKEND:` to find all integration points.
