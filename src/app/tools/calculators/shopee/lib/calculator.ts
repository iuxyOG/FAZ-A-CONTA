import { calculateFees, getTier } from './shopee-fees'
import type { CalcOptions, CalcResult, BoundaryAlert } from './types'

// ─── Preço anunciado (com desconto + cupom) ───────────────────────────────────

/**
 * Dado o preço de venda (base), calcula o preço anunciado inflado para que,
 * após desconto e cupom, o cliente pague exatamente o preço base.
 */
export function calcListedPrice(
  basePrice: number,
  discountPct: number,
  couponType: 'pct' | 'fixed',
  couponValue: number,
): { listed: number; afterCoupon: number } {
  let afterCoupon = basePrice
  if (couponType === 'pct' && couponValue > 0) {
    const divisor = 1 - couponValue / 100
    if (divisor > 0) afterCoupon = basePrice / divisor
  } else if (couponType === 'fixed' && couponValue > 0) {
    afterCoupon = basePrice + couponValue
  }

  let listed = afterCoupon
  if (discountPct > 0 && discountPct < 100) {
    listed = afterCoupon / (1 - discountPct / 100)
  }

  return {
    listed: Math.ceil(listed * 100) / 100,
    afterCoupon: Math.ceil(afterCoupon * 100) / 100,
  }
}

// ─── Alerta de fronteira entre faixas ─────────────────────────────────────────

function checkBoundaryAlert(price: number, opts: CalcOptions): BoundaryAlert | null {
  const currentTier = getTier(price)
  if (currentTier.tier <= 1) return null

  const distanceToLower = price - currentTier.minPrice
  if (distanceToLower >= 5) return null

  const alternativePrice = currentTier.minPrice - 0.01
  if (alternativePrice <= 0) return null

  const currentFees = calculateFees(price, opts)
  const altFees     = calculateFees(alternativePrice, opts)
  const economiaFees = currentFees.totalFees - altFees.totalFees
  if (economiaFees <= 0) return null

  return {
    reducao:           parseFloat((price - alternativePrice).toFixed(2)),
    precoAlternativo:  alternativePrice,
    economiaFees:      parseFloat(economiaFees.toFixed(2)),
  }
}

// ─── Solvers iterativos ───────────────────────────────────────────────────────

/** Modo "Margem": resolve o preço de venda iterativamente para atingir a margem desejada. */
export function solveForMargin(
  totalCost: number,
  marginPct: number,
  opts: CalcOptions,
): number {
  if (marginPct <= 0 || marginPct >= 100) return 0
  let price = totalCost / (1 - marginPct / 100)
  for (let i = 0; i < 100; i++) {
    const fees   = calculateFees(price, opts)
    const needed = (totalCost + fees.totalFees) / (1 - marginPct / 100)
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

/** Modo "Lucro Desejado": resolve o preço de venda iterativamente para atingir o lucro alvo. */
export function solveForProfit(
  totalCost: number,
  targetProfit: number,
  opts: CalcOptions,
): number {
  if (targetProfit < 0) return 0
  let price = totalCost + targetProfit + 10
  for (let i = 0; i < 100; i++) {
    const fees   = calculateFees(price, opts)
    const needed = totalCost + targetProfit + fees.totalFees
    if (Math.abs(price - needed) < 0.01) break
    price = needed
    if (price > 100_000) return 100_000
  }
  return Math.ceil(price * 100) / 100
}

// ─── Engine principal ─────────────────────────────────────────────────────────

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
  couponType: 'pct' | 'fixed'
  couponValue: number
  vendasMes: number
  opts: CalcOptions
}

export function calculate(params: CalculateParams): CalcResult | null {
  const {
    custoUnitario, custoEmbalagem, isKit, kitQuantidade,
    calcMode, margem, precoVenda, lucroDesejado,
    desconto, couponType, couponValue, vendasMes, opts,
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
    // profit
    if (lucroDesejado < 0 || totalCost <= 0) return null
    price = solveForProfit(totalCost, lucroDesejado, opts)
  }

  if (price <= 0 || price > 100_000) return null

  const fees      = calculateFees(price, opts)
  const lucro     = price - totalCost - fees.totalFees
  const margemCalc = price > 0 ? (lucro / price) * 100 : 0

  const { listed: listedPrice, afterCoupon: afterCouponPrice } =
    calcListedPrice(price, desconto, couponType, couponValue)

  const boundaryAlert = checkBoundaryAlert(price, opts)

  const faturamentoMensal  = vendasMes > 0 ? price * vendasMes : 0
  const custoMensalTotal   = vendasMes > 0 ? (totalCost + fees.totalFees) * vendasMes : 0
  const lucroMensal        = vendasMes > 0 ? lucro * vendasMes : 0

  return {
    price,
    listedPrice,
    afterCouponPrice,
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
