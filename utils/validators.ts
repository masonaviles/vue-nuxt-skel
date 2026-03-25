/**
 * Validation Utilities
 *
 * import { isValidEmail, isRequired, minLength } from '@/utils/validators'
 */

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isRequired(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return value !== null && value !== undefined
}

export function minLength(value: string, min: number): boolean {
  return value.length >= min
}

export function maxLength(value: string, max: number): boolean {
  return value.length <= max
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 15
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/** Generic field validator that returns an error message or null */
export type FieldValidator = (value: unknown) => string | null

export function createRequiredValidator(fieldName: string): FieldValidator {
  return (value: unknown) =>
    isRequired(value) ? null : `${fieldName} is required`
}

export function createEmailValidator(): FieldValidator {
  return (value: unknown) => {
    if (!value || typeof value !== 'string') return 'Email is required'
    return isValidEmail(value) ? null : 'Invalid email address'
  }
}
