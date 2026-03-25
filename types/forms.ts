/**
 * Form Types — Centralized type definitions for all form components
 *
 * import type { FilterValues, SortOption, FormFieldSlotProps } from '@/types/forms'
 */

// =============================================================================
// FORM FIELD TYPES
// =============================================================================

/** Slot props provided by FormField component */
export interface FormFieldSlotProps {
  id: string
  hasError: boolean
  disabled: boolean
}

// =============================================================================
// FILTER TYPES
// =============================================================================

export interface FilterOption {
  value: string
  label: string
  count?: number
}

export interface FilterSection {
  id: string
  label: string
  type: 'multi-select' | 'range' | 'single-select'
  options?: FilterOption[]
  range?: {
    min: number
    max: number
    step?: number
    prefix?: string
    suffix?: string
  }
}

export interface FilterValues {
  [sectionId: string]: string[] | { min?: number; max?: number }
}

// =============================================================================
// SORT TYPES
// =============================================================================

export interface SortOption {
  value: string
  label: string
  icon?: 'asc' | 'desc'
}
