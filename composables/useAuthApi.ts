/**
 * Auth API Composable — API methods for authentication
 *
 * ⚠️ BACKEND: Fill in methods as endpoints become available
 *
 * Usage:
 *   const authApi = useAuthApi()
 *   const { user, token } = await authApi.login({ email, password })
 */
export function useAuthApi() {
  const { $api } = useNuxtApp()

  return {
    // ⚠️ BACKEND: POST /api/auth/login
    login: (credentials: { email: string; password: string }) =>
      $api('/api/auth/login', { method: 'POST', body: credentials }),

    // ⚠️ BACKEND: POST /api/auth/signup
    signup: (data: { email: string; password: string; userRole: string }) =>
      $api('/api/auth/signup', { method: 'POST', body: data }),

    // ⚠️ BACKEND: POST /api/auth/logout
    logout: () => $api('/api/auth/logout', { method: 'POST' }),

    // ⚠️ BACKEND: GET /api/auth/me
    getMe: () => $api('/api/auth/me'),

    // ⚠️ BACKEND: POST /api/auth/verify-email
    verifyEmail: (code: string) =>
      $api('/api/auth/verify-email', { method: 'POST', body: { code } }),
  }
}
