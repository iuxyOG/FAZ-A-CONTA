export type AmazonPlan = 'individual' | 'profissional'
export type CalcMode = 'margin' | 'price' | 'profit'

export interface AmazonCategory {
  value: string
  label: string
  rate: number
  /** If set, tiered pricing applies: rate on first X reais, tierExcessRate on the rest */
  tierThreshold?: number
  tierExcessRate?: number
}

export interface AmazonCalcOptions {
  plan: AmazonPlan
  categoryRate: number
  category: string
  taxRate: number
  roas: number
  freteCusto: number
  fbaCost: number
  vendasMes: number
}

export interface AmazonFeeBreakdown {
  comissao: number
  taxaPlano: number
  mensalidadeUnit: number
  imposto: number
  freteCusto: number
  fbaCost: number
  adsCost: number
  totalFees: number
  categoryLabel: string
}

export interface AmazonCalcResult {
  price: number
  listedPrice: number
  fees: AmazonFeeBreakdown
  totalCost: number
  lucro: number
  margem: number
  faturamentoMensal: number
  custoMensalTotal: number
  lucroMensal: number
  kitQty: number
}

export interface AmazonFormState {
  plan: AmazonPlan
  category: string
  custoUnitario: string
  custoEmbalagem: string
  isKit: boolean
  kitQuantidade: string
  calcMode: CalcMode
  margem: string
  precoVenda: string
  lucroDesejado: string
  taxRate: string
  roas: string
  freteCusto: string
  fbaCost: string
  precoMercado: string
  vendasMes: string
  desconto: string
}
