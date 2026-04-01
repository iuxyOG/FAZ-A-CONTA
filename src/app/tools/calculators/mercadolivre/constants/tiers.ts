import type { MLTierInfo } from '../lib/types'

/** Custo fixo por unidade — Mercado Livre 2026 (produtos abaixo de R$79) */
export const ML_TIERS: MLTierInfo[] = [
  { tier: 1, label: 'Até R$12,49',         minPrice: 0,     maxPrice: 12.49, fixed: 0,    isPercentage: true,  percentageRate: 0.50 },
  { tier: 2, label: 'R$12,50 – R$28,99',   minPrice: 12.50, maxPrice: 28.99, fixed: 6.25, isPercentage: false, percentageRate: 0 },
  { tier: 3, label: 'R$29,00 – R$49,99',   minPrice: 29.00, maxPrice: 49.99, fixed: 6.50, isPercentage: false, percentageRate: 0 },
  { tier: 4, label: 'R$50,00 – R$78,99',   minPrice: 50.00, maxPrice: 78.99, fixed: 6.75, isPercentage: false, percentageRate: 0 },
  { tier: 5, label: 'R$79,00+',            minPrice: 79.00, maxPrice: Infinity, fixed: 0, isPercentage: false, percentageRate: 0 },
]

export const ML_DEFAULT_COMISSAO = { classic: 11, premium: 16 }
