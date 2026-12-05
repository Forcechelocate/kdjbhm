// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function isPolicyObject(value: unknown): boolean {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
