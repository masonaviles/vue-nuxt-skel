/**
 * Guest Middleware — Redirects authenticated users away from login/signup
 *
 * Usage in page:
 *   definePageMeta({
 *     middleware: ['guest']
 *   })
 */
export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()

  if (auth.isAuthenticated) {
    // TODO: Redirect to the appropriate dashboard based on role
    return navigateTo('/')
  }
})
