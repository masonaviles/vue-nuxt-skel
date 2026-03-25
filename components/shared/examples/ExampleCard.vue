<script setup lang="ts">
/**
 * ExampleCard — Reference component demonstrating all conventions
 *
 * Copy this as a starting point for new components.
 *
 * ✅ Typed props & emits
 * ✅ Computed formatting
 * ✅ No store imports (dumb component)
 * ✅ shadcn primitives
 * ✅ cn() for conditional classes
 */

import { computed } from 'vue'
import Card from '@/components/ui/card/Card.vue'
import CardHeader from '@/components/ui/card/CardHeader.vue'
import CardTitle from '@/components/ui/card/CardTitle.vue'
import CardDescription from '@/components/ui/card/CardDescription.vue'
import CardContent from '@/components/ui/card/CardContent.vue'
import CardFooter from '@/components/ui/card/CardFooter.vue'
import Button from '@/components/ui/button/Button.vue'
import Badge from '@/components/ui/badge/Badge.vue'
import { cn } from '@/utils/cn'
import { Status } from '@/types/enums'

// ---------------------------------------------------------------------------
// Props — fully typed, descriptive names, no abbreviations
// ---------------------------------------------------------------------------
interface Props {
  title: string
  description: string
  status: Status
  price: number
  tags?: string[]
  showAction?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  tags: () => [],       // NOTE: use () => [] not new Array() to avoid SFC compiler quirk
  showAction: true,
})

// ---------------------------------------------------------------------------
// Events — verb phrases, emit lightweight identifiers
// ---------------------------------------------------------------------------
const emit = defineEmits<{
  select: [id: string]
  action: [id: string]
}>()

// ---------------------------------------------------------------------------
// Computed — descriptive names, no 'get' prefix
// ---------------------------------------------------------------------------
const formattedPrice = computed(() =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(props.price)
)

const statusVariant = computed(() => {
  switch (props.status) {
    case Status.ACTIVE:
      return 'default'
    case Status.DRAFT:
      return 'secondary'
    case Status.ARCHIVED:
      return 'destructive'
    default:
      return 'outline'
  }
})

const statusLabel = computed(() => {
  switch (props.status) {
    case Status.ACTIVE:
      return 'Active'
    case Status.DRAFT:
      return 'Draft'
    case Status.INACTIVE:
      return 'Inactive'
    case Status.ARCHIVED:
      return 'Archived'
    default:
      return 'Unknown'
  }
})

const isActionable = computed(() => props.status === Status.ACTIVE)
</script>

<template>
  <Card
    :class="cn('w-full max-w-md hover:shadow-md transition-shadow', props.class)"
  >
    <CardHeader>
      <div class="flex items-start justify-between gap-4">
        <div class="flex-1">
          <CardTitle class="text-lg">{{ title }}</CardTitle>
          <CardDescription class="mt-1">{{ description }}</CardDescription>
        </div>
        <Badge :variant="statusVariant">{{ statusLabel }}</Badge>
      </div>
    </CardHeader>

    <CardContent>
      <div class="space-y-3">
        <!-- Price -->
        <div class="text-sm">
          <span class="text-muted-foreground">Price:</span>
          <span class="ml-2 font-semibold text-brand-primary">{{ formattedPrice }}</span>
        </div>

        <!-- Tags -->
        <div v-if="tags.length > 0" class="flex flex-wrap gap-2">
          <Badge
            v-for="tag in tags.slice(0, 3)"
            :key="tag"
            variant="secondary"
            class="text-xs"
          >
            {{ tag }}
          </Badge>
          <Badge v-if="tags.length > 3" variant="outline" class="text-xs">
            +{{ tags.length - 3 }} more
          </Badge>
        </div>
      </div>
    </CardContent>

    <CardFooter v-if="showAction" class="flex gap-2">
      <Button variant="outline" class="flex-1" @click="emit('select', title)">
        View Details
      </Button>
      <Button
        v-if="isActionable"
        class="flex-1"
        @click="emit('action', title)"
      >
        Take Action
      </Button>
    </CardFooter>
  </Card>
</template>
