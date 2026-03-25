/**
 * Enums — Centralized enum definitions
 *
 * Convention: PascalCase enum names, SCREAMING_SNAKE_CASE values
 *
 * import { UserRole, Status } from '@/types/enums'
 */

// =============================================================================
// USER / AUTH
// =============================================================================

export enum UserRole {
  // TODO: Define your roles
  ADMIN = 'admin',
  USER = 'user',
  // ROLE_A = 'role_a',
  // ROLE_B = 'role_b',
}

// =============================================================================
// GENERIC STATUS
// =============================================================================

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DRAFT = 'draft',
  ARCHIVED = 'archived',
}

// =============================================================================
// EXAMPLE: Domain-specific enums
// =============================================================================

// export enum PaymentStatus {
//   PENDING = 'pending',
//   COMPLETED = 'completed',
//   FAILED = 'failed',
//   REFUNDED = 'refunded',
// }

// export enum NotificationType {
//   INFO = 'info',
//   WARNING = 'warning',
//   ERROR = 'error',
//   SUCCESS = 'success',
// }
