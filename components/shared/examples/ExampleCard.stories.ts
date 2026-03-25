/**
 * ExampleCard Stories — Reference stories demonstrating all conventions
 *
 * Coverage: Default, all status variants, edge cases, interactive demo
 *
 * Storybook title pattern: Category/Feature/ComponentName
 */
import type { Meta, StoryObj } from '@storybook/vue3'
import ExampleCard from './ExampleCard.vue'
import { Status } from '@/types/enums'

const meta = {
  title: 'Shared/Examples/ExampleCard',
  component: ExampleCard,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: Object.values(Status),
      description: 'Current item status',
    },
    showAction: {
      control: 'boolean',
      description: 'Whether to show the action button',
    },
    // Document events in argTypes for Actions panel
    select: {
      action: 'select',
      description: 'Emitted when View Details is clicked',
    },
    action: {
      action: 'action',
      description: 'Emitted when Take Action is clicked',
    },
  },
} satisfies Meta<typeof ExampleCard>

export default meta
type Story = StoryObj<typeof meta>

// =============================================================================
// BASE DATA
// =============================================================================

const baseProps = {
  title: 'Example Item',
  description: 'A sample card demonstrating the component pattern used across the project.',
  status: Status.ACTIVE,
  price: 2500,
  tags: ['Design', 'Development', 'Marketing', 'Strategy', 'Analytics'],
  showAction: true,
}

// =============================================================================
// DEFAULT
// =============================================================================

export const Default: Story = {
  args: baseProps,
}

// =============================================================================
// STATUS VARIANTS
// =============================================================================

export const Active: Story = {
  args: { ...baseProps, status: Status.ACTIVE },
}

export const Draft: Story = {
  args: { ...baseProps, status: Status.DRAFT },
}

export const Inactive: Story = {
  args: { ...baseProps, status: Status.INACTIVE },
}

export const Archived: Story = {
  args: { ...baseProps, status: Status.ARCHIVED },
}

// =============================================================================
// EDGE CASES
// =============================================================================

export const NoTags: Story = {
  args: { ...baseProps, tags: [] },
}

export const LongDescription: Story = {
  args: {
    ...baseProps,
    description:
      'This is a much longer description that tests how the component handles overflow and wrapping. It should remain readable and not break the layout even when the text is significantly longer than typical content.',
  },
}

export const HighPrice: Story = {
  args: { ...baseProps, price: 1_000_000 },
}

export const ZeroPrice: Story = {
  args: { ...baseProps, price: 0 },
}

export const NoActionButton: Story = {
  args: { ...baseProps, showAction: false },
}

// =============================================================================
// COMPOSITE / INTERACTIVE
// =============================================================================

export const MultipleCards: Story = {
  render: () => ({
    components: { ExampleCard },
    setup() {
      const items = [
        { ...baseProps, title: 'Active Campaign', status: Status.ACTIVE, price: 5000 },
        { ...baseProps, title: 'Draft Proposal', status: Status.DRAFT, price: 1200, tags: ['Research'] },
        { ...baseProps, title: 'Archived Project', status: Status.ARCHIVED, price: 8000, tags: [] },
      ]
      return { items }
    },
    template: `
      <div class="flex flex-col gap-4 p-4">
        <ExampleCard
          v-for="(item, idx) in items"
          :key="idx"
          v-bind="item"
        />
      </div>
    `,
  }),
}
