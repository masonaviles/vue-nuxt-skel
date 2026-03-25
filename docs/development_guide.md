# Development Guide

## Workflow

1. **Design in Storybook** — Build components in isolation first
2. **Build component** — Use shadcn primitives, emit events
3. **Write stories** — Default, Loading, Empty, Error, edge cases
4. **Create/update store** — Mock data with `// ⚠️ BACKEND:` markers
5. **Wire into page** — Thin wrapper connecting store to components
6. **Iterate** — Refine based on code review

## Component Development Steps

### 1. Start in Storybook
```bash
npm run storybook
```

### 2. Create basic structure
- Empty Card with title
- Test in Storybook

### 3. Add data incrementally
- Add fields one at a time
- Create computed properties for formatting
- Test each addition in Storybook

### 4. Add interactivity
- Add buttons with `@click="emit('eventName', payload)"`
- Test clicks in Storybook Actions panel

### 5. Handle edge cases
- Create stories for each state (empty, error, loading)
- Add defensive checks (v-if, optional chaining)

### 6. Polish
- Responsive layout (mobile-first)
- Hover/focus states
- Loading states if async

## Key Architectural Rules

### Pages are thin wrappers
```vue
<script setup>
definePageMeta({ layout: 'default' })
const store = useSomeStore()
const { data } = storeToRefs(store)
function handleAction(id: string) { store.doThing(id) }
</script>
<template>
  <MyComponent :data="data" @action="handleAction" />
</template>
```

### Components are dumb
- Props in, events out
- Never import stores inside components
- Emit lightweight identifiers (e.g., `jobId`), not full objects

### Stores own state
- Single source of truth
- Mock data with `// ⚠️ BACKEND:` comments
- Validation errors flow from store to component

### Pinia only where justified
Use stores for: cross-component shared state, complex stateful behavior.
Skip stores for: simple CRUD, one-off data fetches.

## Common Patterns

### Conditional Rendering
```vue
<div v-if="loading">Loading...</div>
<div v-else-if="error">Error: {{ error }}</div>
<div v-else-if="items.length === 0">No items</div>
<div v-else><!-- content --></div>
```

### Dynamic Classes
```vue
:class="someCondition ? 'class-a' : 'class-b'"
```

### Array Display (show first N, "+X more")
```vue
<Badge v-for="tag in tags.slice(0, 3)" :key="tag">{{ tag }}</Badge>
<Badge v-if="tags.length > 3">+{{ tags.length - 3 }} more</Badge>
```

### Event Emission
```vue
@click="emit('eventName', payload)"
```

## Component Checklist

- [ ] Props fully typed with interface
- [ ] Events typed with `defineEmits<{ ... }>()`
- [ ] Computed properties for all formatting
- [ ] Storybook stories: Default, Loading, Error, Empty, edge cases
- [ ] Semantic HTML with ARIA labels
- [ ] Responsive (320px+, 768px+, 1024px+)
- [ ] Uses shadcn design tokens and brand colors
- [ ] No store imports inside the component

## Gotchas

- `new Set<string>()` in `withDefaults` breaks SFC compiler — use `new Set()` instead
- Nested `<button>` elements are invalid — use `<div role="button" tabindex="0">`
- CSS variables may not resolve in Storybook — use concrete classes for stories
- Middleware is commented out during dev — uncomment when auth is ready
