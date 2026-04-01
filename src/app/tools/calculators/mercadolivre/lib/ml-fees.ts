import { ML_TIERS } from '../constants/tiers'
import type { MLTierInfo, MLCalcOptions, MLFeeBreakdown } from './types'

export function getMLTier(price: number): MLTierInfo {
  for (const tier of ML_TIERS) {
    if (price >= tier.minPrice && price <= tier.maxPrice) return tier
  }
  return ML_TIERS[ML_TIERS.length - 1]
}

export function calculateMLFees(price: number, opts: MLCalcOptions): MLFeeBreakdown {
  const tier = getMLTier(price)

  // Custo fixo: porcentagem (faixa 1) ou valor fixo
  const custoFixo = tier.isPercentage
    ? price * tier.percentageRate
    : tier.fixed

  const comissao    = price * (opts.comissaoPct / 100)
  const imposto     = price * (opts.taxRate / 100)
  const adsCost     = opts.roas > 0 ? price / opts.roas : 0
  const freteCusto  = opts.freteCusto
  const promoExtra  = opts.usePromo ? price * (opts.promoPct / 100) : 0

  const totalFees = comissao + custoFixo + imposto + adsCost + freteCusto + promoExtra

  return {
    comissao,
    custoFixo,
    imposto,
    adsCost,
    freteCusto,
    promoExtra,
    totalFees,
    tierLabel: tier.label,
  }
}
