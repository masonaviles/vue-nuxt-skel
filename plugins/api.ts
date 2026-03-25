/**
 * API Client Plugin
 *
 * Provides `$api` via `useNuxtApp()` with automatic auth token injection.
 *
 * Usage:
 *   const { $api } = useNuxtApp()
 *   const data = await $api('/api/items')
 *   const result = await $api('/api/items', { method: 'POST', body: { ... } })
 */
export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const api = $fetch.create({
    baseURL: config.public.apiBase as string,

    onRequest({ options }) {
      // Auto-inject auth token
      const token =
        typeof window !== 'undefined'
          ? localStorage.getItem('auth_token')
          : null

      if (token) {
        const headers = (options.headers ||= {} as Record<string, string>)
        if (Array.isArray(headers)) {
          headers.push(['Authorization', `Bearer ${token}`])
        } else if (headers instanceof Headers) {
          headers.set('Authorization', `Bearer ${token}`)
        } else {
          ;(headers as Record<string, string>)['Authorization'] =
            `Bearer ${token}`
        }
      }
    },

    onResponseError({ response }) {
      // Dispatch event on 401 so auth store can handle logout
      if (response.status === 401 && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('auth:unauthorized'))
      }
    },
  })

  return {
    provide: {
      api,
    },
  }
})
