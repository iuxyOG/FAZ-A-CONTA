import type { TikTokCalcOptions, TikTokFeeBreakdown } from './types'

export function calculateTikTokFees(price: number, opts: TikTokCalcOptions): TikTokFeeBreakdown {
  // Comissão: 6% (ou 0% se novo vendedor), teto R$ 50
  const comissaoRate = opts.isNewSeller ? 0 : 0.06
  const comissao = Math.min(price * comissaoRate, 50)

  // Taxa fixa: R$ 2 para itens < R$ 79
  const taxaFixa = price < 79 ? 2.00 : 0

  // Programa de frete: 6% do pedido, máx R$ 50
  const taxaFrete = opts.useProgramaFrete ? Math.min(price * 0.06, 50) : 0

  const imposto          = price * (opts.taxRate / 100)
  const freteCusto       = opts.freteCusto
  const comissaoAfiliado = price * (opts.afiliadoPct / 100)
  const adsCost          = opts.roas > 0 ? price / opts.roas : 0

  const totalFees = comissao + taxaFixa + taxaFrete + imposto + freteCusto + comissaoAfiliado + adsCost

  return { comissao, taxaFixa, taxaFrete, imposto, freteCusto, comissaoAfiliado, adsCost, totalFees }
}
