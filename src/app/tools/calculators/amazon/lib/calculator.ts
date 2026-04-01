import { calculateAmazonFees } from './amazon-fees'
import type { AmazonCalcOptions, AmazonCalcResult } from './types'

export function calcListedPrice(basePrice: number, discountPct: number): number {
  if (discountPct > 0 && discountPct < 100) {
    return Math.ceil((basePrice / (1 - discountPct / 100)) * 100) / 100
  }
  return basePrice
}

export function solveForMargin(totalCost: number, marginPct: number, opts: AmazonCalcOptions): number {
  if (marginPct <= 0 || marginPct >= 100) return 0
  let price = totalCost / (1 - marginPct / 100)
  for (let i = 0; i < 100; i++) {
    const fees   = calculateAmazonFees(price, opts)
    const needed = (totalCost + fees.totalFees) / (1 - marginPct / 100)
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

export function solveForProfit(totalCost: number, targetProfit: number, opts: AmazonCalcOptions): number {
  if (targetProfit < 0) return 0
  let price = totalCost + targetProfit + 10
  for (let i = 0; i < 100; i++) {
    const fees   = calculateAmazonFees(price, opts)
    const needed = totalCost + targetProfit + fees.totalFees
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

interface CalculateParams {
  custoUnitario: number
  custoEmbalagem: number
  isKit: boolean
  kitQuantidade: number
  calcMode: 'margin' | 'price' | 'profit'
  margem: number
  precoVenda: number
  lucroDesejado: number
  desconto: number
  vendasMes: number
  opts: AmazonCalcOptions
}

export function calculate(params: CalculateParams): AmazonCalcResult | null {
  const {
    custoUnitario, custoEmbalagem, isKit, kitQuantidade,
    calcMode, margem, precoVenda, lucroDesejado,
    desconto, vendasMes, opts,
  } = params

  const qty       = isKit ? Math.max(1, Math.round(kitQuantidade)) : 1
  const totalCost = (custoUnitario + custoEmbalagem) * qty

  let price: number

  if (calcMode === 'price') {
    if (precoVenda <= 0) return null
    price = precoVenda
  } else if (calcMode === 'margin') {
    if (margem <= 0 || margem >= 100 || totalCost <= 0) return null
    price = solveForMargin(totalCost, margem, opts)
  } else {
    if (lucroDesejado < 0 || totalCost <= 0) return null
    price = solveForProfit(totalCost, lucroDesejado, opts)
  }

  if (price <= 0 || price > 100_000) return null

  const fees      = calculateAmazonFees(price, opts)
  const lucro     = price - totalCost - fees.totalFees
  const margemCalc = price > 0 ? (lucro / price) * 100 : 0
  const listedPrice = calcListedPrice(price, desconto)

  return {
    price, listedPrice, fees, totalCost, lucro, margem: margemCalc,
    faturamentoMensal:  vendasMes > 0 ? price * vendasMes : 0,
    custoMensalTotal:   vendasMes > 0 ? (totalCost + fees.totalFees) * vendasMes : 0,
    lucroMensal:        vendasMes > 0 ? lucro * vendasMes : 0,
    kitQty: qty,
  }
}
