// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createUniqueId } from '@/shared/identifiers'

export function generateId(prefix = 'node'): string {
  return `${prefix}_${createUniqueId()}`
}

export function generateCode(prefix: string = 'node'): string {
  return generateId(prefix)
}
