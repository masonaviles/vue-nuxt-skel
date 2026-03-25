/**
 * Model Interfaces — Centralized type definitions for all data models
 *
 * Convention: PascalCase, no I-prefix, no -Interface suffix
 *
 * import type { User, Item } from '@/types/models'
 */

import type { UserRole, Status } from './enums'

// =============================================================================
// USER / AUTH
// =============================================================================

export interface User {
  id: string
  email: string
  userRole: UserRole
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

// =============================================================================
// EXAMPLE: Domain models
// =============================================================================

// export interface Item {
//   id: string
//   title: string
//   description: string
//   status: Status
//   createdBy: string
//   tags: string[]
//   createdAt: string
//   updatedAt: string
// }

// export interface Profile {
//   userId: string
//   firstName: string
//   lastName: string
//   displayName: string
//   phone: string
//   photo?: string
//   bio?: string
//   address?: Address
// }

// export interface Address {
//   street: string
//   apt?: string
//   city: string
//   state: string
//   zip: string
//   country: string
// }

// =============================================================================
// API RESPONSE WRAPPERS
// =============================================================================

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  code?: string
  field?: string
}
