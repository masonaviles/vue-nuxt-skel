# API Integration Guide

## Overview

The frontend uses **mock data** in Pinia stores. Replace mocks with real API calls.

### What's Already Set Up

- **`plugins/api.ts`** — `$api` client with auto auth token injection
- **`composables/use*Api.ts`** — API composables with endpoint stubs
- **`stores/auth.ts`** — Auth state with mock login/signup
- **`middleware/`** — Route protection (auth, guest, role-based)

## Getting Started

### 1. Set API Base URL
```bash
# .env
NUXT_PUBLIC_API_BASE=http://localhost:8000
```

### 2. Use the API Client
```typescript
const { $api } = useNuxtApp()

// GET
const items = await $api('/api/items')

// POST
const result = await $api('/api/items', {
  method: 'POST',
  body: { title: 'New Item' }
})

// With query params
const filtered = await $api('/api/items', {
  query: { status: 'active', page: 1 }
})
```

The client automatically adds `Authorization: Bearer <token>` and dispatches `auth:unauthorized` on 401.

### 3. Token Storage
Token is stored in `localStorage` under `auth_token`. Login/signup endpoints should return a token.

## Where to Make Changes

### Stores — Replace Mock Data
Look for these markers:
```typescript
// ⚠️ BACKEND: POST /api/auth/login
// ⚠️ BACKEND: GET /api/items?status=active
```

Replace the mock implementation below each marker with a real API call.

### Composables — Define API Methods
```typescript
export function useItemsApi() {
  const { $api } = useNuxtApp()
  return {
    getAll: (params?: Record<string, string>) =>
      $api('/api/items', { query: params }),
    getById: (id: string) =>
      $api(`/api/items/${id}`),
    create: (data: CreateItemData) =>
      $api('/api/items', { method: 'POST', body: data }),
  }
}
```

## Expected Response Formats

### Auth
```json
{
  "user": { "id": "string", "email": "string", "userRole": "string" },
  "token": "string"
}
```

### Paginated Lists
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

### Errors
```json
{
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Email is required" }
  ]
}
```
