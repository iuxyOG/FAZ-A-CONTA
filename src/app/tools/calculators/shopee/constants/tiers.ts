import type { TierInfo } from '../lib/types'

/** Tabela oficial de comissões Shopee — Março 2026 */
export const TIERS: TierInfo[] = [
  { tier: 1, label: 'Faixa 1', minPrice: 0,      maxPrice: 7.99,    rate: 0.50, fixed: 0 },
  { tier: 2, label: 'Faixa 2', minPrice: 8.00,   maxPrice: 79.99,   rate: 0.20, fixed: 4.00 },
  { tier: 3, label: 'Faixa 3', minPrice: 80.00,  maxPrice: 99.99,   rate: 0.14, fixed: 16.00 },
  { tier: 4, label: 'Faixa 4', minPrice: 100.00, maxPrice: 199.99,  rate: 0.14, fixed: 20.00 },
  { tier: 5, label: 'Faixa 5', minPrice: 200.00, maxPrice: Infinity, rate: 0.14, fixed: 26.00 },
]

export const ACELERA_OPTIONS: { value: string; label: string; rate: number }[] = [
  { value: 'none',      label: 'Não uso Shopee Acelera',              rate: 0 },
  { value: 'official',  label: 'Loja Oficial - Grandes Marcas (1%)',  rate: 0.01 },
  { value: 'indicated', label: 'Vendedor Indicado (2,5%)',            rate: 0.025 },
  { value: 'others',    label: 'Demais Vendedores (3,5%)',            rate: 0.035 },
]
