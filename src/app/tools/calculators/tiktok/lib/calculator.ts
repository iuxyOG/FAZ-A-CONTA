import { calculateTikTokFees } from './tiktok-fees'
import type { TikTokCalcOptions, TikTokCalcResult, TikTokBoundaryAlert } from './types'

// ─── Preço anunciado ─────────────────────────────────────────────────────────

export function calcListedPrice(basePrice: number, discountPct: number): number {
  if (discountPct > 0 && discountPct < 100) {
    return Math.ceil((basePrice / (1 - discountPct / 100)) * 100) / 100
  }
  return basePrice
}

// ─── Alerta de fronteira R$ 79 ───────────────────────────────────────────────

function checkBoundaryAlert(price: number, opts: TikTokCalcOptions): TikTokBoundaryAlert | null {
  // Só alertar perto da fronteira R$ 79 (entre 74 e 78.99)
  if (price < 74 || price >= 79) return null

  const altPrice = 79
  const currentFees = calculateTikTokFees(price, opts)
  const altFees     = calculateTikTokFees(altPrice, opts)
  const economia = currentFees.totalFees - altFees.totalFees

  // Só alertar se subir para R$79 resulta em taxas menores (por perder a taxa fixa de R$2)
  if (economia <= 0) return null

  return {
    precoAlternativo: altPrice,
    economia: parseFloat(economia.toFixed(2)),
  }
}

// ─── Solvers iterativos ──────────────────────────────────────────────────────

export function solveForMargin(
  totalCost: number,
  marginPct: number,
  opts: TikTokCalcOptions,
): number {
  if (marginPct <= 0 || marginPct >= 100) return 0
  let price = totalCost / (1 - marginPct / 100)
  for (let i = 0; i < 100; i++) {
    const fees   = calculateTikTokFees(price, opts)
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
  opts: TikTokCalcOptions,
): number {
  if (targetProfit < 0) return 0
  let price = totalCost + targetProfit + 10
  for (let i = 0; i < 100; i++) {
    const fees   = calculateTikTokFees(price, opts)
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
  opts: TikTokCalcOptions
}

export function calculate(params: CalculateParams): TikTokCalcResult | null {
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

  const fees      = calculateTikTokFees(price, opts)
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
