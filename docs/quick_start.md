# Quick Start — Your First Component

## 1. Create Component File

```vue
<!-- components/[role]/[Feature]Card.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import Button from '@/components/ui/button/Button.vue'
import type { YourModel } from '@/types/models'

interface Props {
  item: YourModel
  showAction?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showAction: true,
})

const emit = defineEmits<{
  select: [id: string]
  action: [id: string]
}>()

const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(props.item.price)
)
</script>

<template>
  <Card class="hover:shadow-md transition-shadow">
    <CardHeader>
      <CardTitle>{{ item.title }}</CardTitle>
    </CardHeader>
    <CardContent>
      <span class="font-semibold text-brand-primary">{{ formattedPrice }}</span>
    </CardContent>
  </Card>
</template>
```

## 2. Create Story File

```typescript
// components/[role]/[Feature]Card.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import FeatureCard from './FeatureCard.vue'

const meta = {
  title: '[Role]/[Feature]Card',
  component: FeatureCard,
  tags: ['autodocs'],
} satisfies Meta<typeof FeatureCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { item: { /* mock data */ } },
}

export const Loading: Story = { /* loading state */ }
export const Empty: Story = { /* empty state */ }
export const Error: Story = { /* error state */ }
```

## 3. Run Storybook

```bash
npm run storybook
```

## 4. Wire Into Page

```vue
<!-- pages/[role]/[feature]/index.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'default' })
const store = useFeatureStore()
const { items } = storeToRefs(store)
onMounted(() => store.fetchItems())
</script>

<template>
  <FeatureCard v-for="item in items" :key="item.id" :item="item" />
</template>
```

## Reference

See `components/shared/examples/ExampleCard.vue` and its `.stories.ts` for a complete working example.
