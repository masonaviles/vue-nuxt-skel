import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { UserRole } from '@/types/enums'
import type { User } from '@/types/models'

/**
 * Auth Store — Manages authentication state
 *
 * ⚠️ BACKEND: Replace mock implementations with real API calls
 *
 * Used by: LoginForm, SignupForm, Sidebar, middleware/auth.ts
 */

// =============================================================================
// MOCK DATA — Remove when backend is ready
// =============================================================================
const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'admin@test.com': {
    password: 'password123',
    user: {
      id: 'user-1',
      email: 'admin@test.com',
      userRole: UserRole.ADMIN,
      isVerified: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  },
  'user@test.com': {
    password: 'password123',
    user: {
      id: 'user-2',
      email: 'user@test.com',
      userRole: UserRole.USER,
      isVerified: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  },
}

const MOCK_DELAY = 800
function mockDelay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, MOCK_DELAY))
}
// =============================================================================

export const useAuthStore = defineStore('auth', () => {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // ---------------------------------------------------------------------------
  // Getters
  // ---------------------------------------------------------------------------
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userRole = computed(() => user.value?.userRole ?? null)
  const isAdmin = computed(() => userRole.value === UserRole.ADMIN)
  const isEmailVerified = computed(() => user.value?.isVerified ?? false)

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  async function login(email: string, password: string) {
    isLoading.value = true
    error.value = null

    try {
      // ⚠️ BACKEND: POST /api/auth/login { email, password }
      // Expected response: { user: User, token: string }
      await mockDelay()
      const mockUser = MOCK_USERS[email]
      if (!mockUser || mockUser.password !== password) {
        throw new Error('Invalid email or password')
      }

      user.value = mockUser.user
      token.value = 'mock-jwt-token-' + mockUser.user.id
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', token.value)
      }
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Login failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function signup(data: {
    email: string
    password: string
    userRole: UserRole
  }) {
    isLoading.value = true
    error.value = null

    try {
      // ⚠️ BACKEND: POST /api/auth/signup { email, password, userRole }
      await mockDelay()

      const newUser: User = {
        id: 'user-' + Date.now(),
        email: data.email,
        userRole: data.userRole,
        isVerified: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      user.value = newUser
      token.value = 'mock-jwt-token-' + newUser.id
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', token.value)
      }
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Signup failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    user.value = null
    token.value = null
    error.value = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token')
    }
  }

  function clearError() {
    error.value = null
  }

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------
  return {
    // State
    user,
    token,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    userRole,
    isAdmin,
    isEmailVerified,
    // Actions
    login,
    signup,
    logout,
    clearError,
  }
})
