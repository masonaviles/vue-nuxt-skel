/**
 * Auth Middleware — Redirects unauthenticated users to login
 *
 * Usage in page:
 *   definePageMeta({
 *     layout: 'default',
 *     middleware: ['auth']
 *   })
 */
export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()

  if (!auth.isAuthenticated) {
    return navigateTo('/login')
  }
})
