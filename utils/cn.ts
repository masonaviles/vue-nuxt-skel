import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge class names with Tailwind conflict resolution
 *
 * Usage:
 *   cn('px-4 py-2', condition && 'bg-blue-500', props.class)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
