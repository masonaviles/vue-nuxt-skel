import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * Toast Store — Global notification system
 *
 * Usage:
 *   const toast = useToastStore()
 *   toast.success('Profile saved!')
 *   toast.error('Something went wrong')
 */

export interface Toast {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  duration?: number
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<Toast[]>([])

  function addToast(toast: Omit<Toast, 'id'>) {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`
    const newToast: Toast = { id, ...toast }
    toasts.value.push(newToast)

    // Auto-dismiss
    const duration = toast.duration ?? 5000
    if (duration > 0) {
      setTimeout(() => removeToast(id), duration)
    }
  }

  function removeToast(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  // Convenience methods
  function success(message: string) {
    addToast({ type: 'success', message })
  }

  function error(message: string) {
    addToast({ type: 'error', message })
  }

  function warning(message: string) {
    addToast({ type: 'warning', message })
  }

  function info(message: string) {
    addToast({ type: 'info', message })
  }

  return {
    toasts,
    addToast,
    removeToast,
    success,
    error,
    warning,
    info,
  }
})
