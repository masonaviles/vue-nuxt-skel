<script setup lang="ts">
/**
 * Login Page — Thin wrapper
 *
 * Handles: route meta, store wiring, event delegation
 * Does NOT contain: form logic, validation, business rules
 */

definePageMeta({
  layout: 'default',
  // middleware: ['guest']  // Uncomment when auth flow is ready
})

const authStore = useAuthStore()
const router = useRouter()

async function handleLogin(email: string, password: string) {
  try {
    await authStore.login(email, password)
    // TODO: Navigate to role-appropriate dashboard
    await router.push('/')
  } catch {
    // Error is handled by the store and displayed by the component
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-4">
    <div class="w-full max-w-sm space-y-6">
      <div class="text-center">
        <h1 class="text-2xl font-bold">Sign In</h1>
        <p class="text-sm text-muted-foreground mt-1">
          Enter your credentials to continue
        </p>
      </div>

      <!-- TODO: Replace with a LoginForm component -->
      <div class="space-y-4 rounded-lg border p-6">
        <p class="text-sm text-muted-foreground">
          LoginForm component goes here.
          Wire it up with <code>@submit="handleLogin"</code>
        </p>
        <p v-if="authStore.error" class="text-sm text-destructive">
          {{ authStore.error }}
        </p>
      </div>
    </div>
  </div>
</template>
