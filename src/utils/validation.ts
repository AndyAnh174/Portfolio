export const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
export const urlRegex = /^https?:\/\/.+/

export function isValidEmail(email: string): boolean {
  return emailRegex.test(email)
}

export function isValidUrl(url: string): boolean {
  return urlRegex.test(url)
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '')
}

export function validateRequired(value: any, fieldName: string): string | null {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return `${fieldName} is required`
  }
  return null
}

export function validateLength(value: string, min: number, max: number, fieldName: string): string | null {
  if (value.length < min) {
    return `${fieldName} must be at least ${min} characters long`
  }
  if (value.length > max) {
    return `${fieldName} cannot exceed ${max} characters`
  }
  return null
}