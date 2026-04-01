import { calculateMLFees, getMLTier } from './ml-fees'
import type { MLCalcOptions, MLCalcResult, MLBoundaryAlert } from './types'

// ─── Preço anunciado ─────────────────────────────────────────────────────────

export function calcListedPrice(basePrice: number, discountPct: number): number {
  if (discountPct > 0 && discountPct < 100) {
    return Math.ceil((basePrice / (1 - discountPct / 100)) * 100) / 100
  }
  return basePrice
}

// ─── Alerta de fronteira ─────────────────────────────────────────────────────

function checkBoundaryAlert(price: number, opts: MLCalcOptions): MLBoundaryAlert | null {
  // Check 1: Near R$79 from below — suggest going UP to eliminate custo fixo
  if (price >= 74 && price < 79) {
    const currentFees = calculateMLFees(price, opts)
    const altFees     = calculateMLFees(79, opts)
    const economia    = currentFees.totalFees - altFees.totalFees
    if (economia > 0) {
      return {
        reducao:          parseFloat((79 - price).toFixed(2)),
        precoAlternativo: 79,
        economiaFees:     parseFloat(economia.toFixed(2)),
        message:          'Acima de R$79 não tem custo fixo + ganha selo Frete Grátis',
      }
    }
  }

  // Check 2: Near lower boundary of current tier — suggest going DOWN
  const currentTier = getMLTier(price)
  if (currentTier.tier <= 1) return null

  const distanceToLower = price - currentTier.minPrice
  if (distanceToLower >= 5) return null

  const alternativePrice = currentTier.minPrice - 0.01
  if (alternativePrice <= 0) return null

  const currentFees = calculateMLFees(price, opts)
  const altFees     = calculateMLFees(alternativePrice, opts)
  const economiaFees = currentFees.totalFees - altFees.totalFees
  if (economiaFees <= 0) return null

  return {
    reducao:           parseFloat((price - alternativePrice).toFixed(2)),
    precoAlternativo:  alternativePrice,
    economiaFees:      parseFloat(economiaFees.toFixed(2)),
  }
}

// ─── Solvers iterativos ──────────────────────────────────────────────────────

export function solveForMargin(
  totalCost: number,
  marginPct: number,
  opts: MLCalcOptions,
): number {
  if (marginPct <= 0 || marginPct >= 100) return 0
  let price = totalCost / (1 - marginPct / 100)
  for (let i = 0; i < 100; i++) {
    const fees   = calculateMLFees(price, opts)
    const needed = (totalCost + fees.totalFees) / (1 - marginPct / 100)
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

export function solveForProfit(
  totalCost: number,
  targetProfit: number,
  opts: MLCalcOptions,
): number {
  if (targetProfit < 0) return 0
  let price = totalCost + targetProfit + 10
  for (let i = 0; i < 100; i++) {
    const fees   = calculateMLFees(price, opts)
    const needed = totalCost + targetProfit + fees.totalFees
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

// ─── Engine principal ────────────────────────────────────────────────────────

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
  opts: MLCalcOptions
}

export function calculate(params: CalculateParams): MLCalcResult | null {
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

  const fees      = calculateMLFees(price, opts)
  const lucro     = price - totalCost - fees.totalFees
  const margemCalc = price > 0 ? (lucro / price) * 100 : 0

  const listedPrice = calcListedPrice(price, desconto)

  const boundaryAlert = checkBoundaryAlert(price, opts)

  const faturamentoMensal  = vendasMes > 0 ? price * vendasMes : 0
  const custoMensalTotal   = vendasMes > 0 ? (totalCost + fees.totalFees) * vendasMes : 0
  const lucroMensal        = vendasMes > 0 ? lucro * vendasMes : 0

  return {
    price,
    listedPrice,
    fees,
    totalCost,
    lucro,
    margem: margemCalc,
    boundaryAlert,
    faturamentoMensal,
    custoMensalTotal,
    lucroMensal,
    kitQty: qty,
  }
}
