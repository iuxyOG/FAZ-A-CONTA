import { AMAZON_CATEGORIES } from '../constants/categories'
import type { AmazonCalcOptions, AmazonFeeBreakdown } from './types'

export function calculateAmazonFees(price: number, opts: AmazonCalcOptions): AmazonFeeBreakdown {
  const priceWithFrete = price + opts.freteCusto

  const cat = AMAZON_CATEGORIES.find((c) => c.value === opts.category)
  const categoryLabel = cat?.label ?? 'Outros'

  // Comissão: regras especiais para categorias com tier
  let comissao: number
  if (cat?.tierThreshold && priceWithFrete > cat.tierThreshold) {
    comissao = cat.tierThreshold * cat.rate + (priceWithFrete - cat.tierThreshold) * (cat.tierExcessRate ?? cat.rate)
  } else {
    comissao = priceWithFrete * opts.categoryRate
  }

  // Comissão mínima R$ 1,00
  comissao = Math.max(comissao, 1.00)

  // Taxa do plano
  const taxaPlano = opts.plan === 'individual' ? 2.00 : 0
  const mensalidadeUnit = opts.plan === 'profissional' && opts.vendasMes > 0
    ? 19.00 / opts.vendasMes
    : 0

  const imposto  = price * (opts.taxRate / 100)
  const fbaCost  = opts.fbaCost
  const adsCost  = opts.roas > 0 ? price / opts.roas : 0

  const freteCusto = opts.freteCusto
  const totalFees = comissao + taxaPlano + mensalidadeUnit + imposto + freteCusto + fbaCost + adsCost

  return { comissao, taxaPlano, mensalidadeUnit, imposto, freteCusto, fbaCost, adsCost, totalFees, categoryLabel }
}
