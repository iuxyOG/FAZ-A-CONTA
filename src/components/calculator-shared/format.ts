export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPct(value: number, decimals = 1): string {
  return (
    new Intl.NumberFormat('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value) + '%'
  )
}

/**
 * Aceita tanto vírgula quanto ponto como separador decimal.
 * "4,50" → 4.5  |  "4.50" → 4.5  |  "1.234,56" → 1234.56
 */
export function parseDecimal(input: string): number {
  const str = input.trim()
  if (!str) return 0

  const hasComma = str.includes(',')
  const hasDot = str.includes('.')

  let normalized = str
  if (hasComma && hasDot) {
    normalized = str.replace(/\./g, '').replace(',', '.')
  } else if (hasComma) {
    normalized = str.replace(',', '.')
  }

  const parsed = parseFloat(normalized)
  return isNaN(parsed) ? 0 : parsed
}
