# Naming Conventions

## File Naming

| Type         | Convention           | Example                     |
|--------------|----------------------|-----------------------------|
| Components   | `PascalCase.vue`     | `JobCard.vue`               |
| Stories      | `PascalCase.stories.ts` | `JobCard.stories.ts`     |
| Composables  | `use*.ts`            | `useJobFilters.ts`          |
| Stores       | `camelCase.ts`       | `jobs.ts` (not `jobsStore`) |
| Types        | `camelCase.ts`       | `models.ts`, `enums.ts`     |
| Utils        | `camelCase.ts`       | `formatters.ts`             |

## Code Naming

### Props — Full words, descriptive
```typescript
interface Props {
  showApplyButton: boolean  // ✅
  isApplied: boolean        // ✅
  showBtn: boolean          // ❌
}
```

### Events — Verb phrases
```typescript
const emit = defineEmits<{
  apply: [jobId: string]       // ✅
  viewDetails: [jobId: string] // ✅
  applied: [jobId: string]     // ❌ past tense
}>()
```

### Computed — Descriptive, no `get` prefix
```typescript
const formattedBudget = computed(...)  // ✅
const isActive = computed(...)         // ✅
const getBudget = computed(...)        // ❌
```

### Functions — Verb phrases, handlers start with `handle`
```typescript
function handleSubmit() { }   // ✅
function validateForm() { }   // ✅
function onClick() { }        // ❌
```

### Enums — PascalCase name, SCREAMING_SNAKE values
```typescript
enum JobStatus {
  ACTIVE = 'active',      // ✅
  Completed = 'completed' // ❌
}
```

### Interfaces — PascalCase, no prefix
```typescript
interface User { }              // ✅
interface IUser { }             // ❌
interface UserInterface { }     // ❌
```

### Storybook — Category/ComponentName
```typescript
{ title: 'Influencer/JobCard' }       // ✅
{ title: 'Brand/Discovery/Card' }     // ✅
{ title: 'JobCard' }                  // ❌ no category
```

## Directory Structure

```
components/
├── ui/                  # shadcn base (Button, Card, Badge...)
├── shared/              # Cross-role (layout, forms, feedback...)
│   ├── layout/
│   ├── forms/
│   ├── feedback/
│   ├── overlays/
│   ├── data-display/
│   ├── messaging/
│   └── media/
├── [role-a]/            # Role-specific
│   └── [feature]/       # Feature grouping
└── [role-b]/
```

## Import Conventions

```typescript
// Use @/ or ~/ alias consistently
import { Button } from '~/components/ui/button'
import type { Job } from '@/types/models'
import { cn } from '@/utils/cn'
```
