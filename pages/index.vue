<script setup lang="ts">
definePageMeta({
  layout: 'default',
  // middleware: ['guest']  // Uncomment when auth flow is ready
})
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="text-center space-y-4">
      <h1 class="text-4xl font-bold text-brand-primary">
        Welcome to {{ $config.public.appName }}
      </h1>
      <p class="text-muted-foreground">
        Your skeleton is ready. Start building!
      </p>
    </div>
  </div>
</template>
