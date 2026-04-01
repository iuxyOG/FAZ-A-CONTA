import { TIERS } from '../constants/tiers'
import type { TierInfo, CalcOptions, FeeBreakdown } from './types'

export function getTier(price: number): TierInfo {
  for (const tier of TIERS) {
    if (price >= tier.minPrice && price <= tier.maxPrice) return tier
  }
  return TIERS[TIERS.length - 1]
}

/**
 * Calcula todas as taxas para um dado preço de venda.
 *
 * Exemplo (Faixa 2 — R$50):
 *   comissao = 50 × 20% = R$10
 *   tarifa   = R$4
 *   totalFees = R$14  → repasse = R$36
 */
export function calculateFees(price: number, opts: CalcOptions): FeeBreakdown {
  const tier = getTier(price)

  const comissao  = price * tier.rate
  const tarifa    = tier.fixed
  const cpfExtra  = opts.sellerType === 'CPF' && opts.cpfHighVolume ? 3.0 : 0
  const imposto   = price * (opts.taxRate / 100)
  const campanhas = opts.useCampanhas ? price * 0.025 : 0
  const adsCost   = opts.roas > 0 ? price / opts.roas : 0

  // Acelera incide sobre o valor a receber (antes do Acelera)
  const valorReceber = price - comissao - tarifa - cpfExtra
  const aceleraCost  = opts.aceleraRate > 0 ? Math.max(0, valorReceber) * opts.aceleraRate : 0

  const devolucao = opts.useDevolucao ? 0.49 : 0

  const totalFees =
    comissao + tarifa + cpfExtra + imposto + campanhas + adsCost + aceleraCost + devolucao

  return {
    tier,
    comissao,
    tarifa,
    cpfExtra,
    imposto,
    campanhas,
    adsCost,
    aceleraCost,
    devolucao,
    totalFees,
    valorReceber,
  }
}
