export type ListingType = 'classic' | 'premium'
export type CalcMode = 'margin' | 'price' | 'profit'
export type CouponType = 'pct' | 'fixed'

export interface MLTierInfo {
  tier: number
  label: string
  minPrice: number
  maxPrice: number
  fixed: number
  /** true = custo fixo é porcentagem do preço (faixa 1: 50%) */
  isPercentage: boolean
  percentageRate: number
}

export interface MLCalcOptions {
  listingType: ListingType
  comissaoPct: number
  taxRate: number
  roas: number
  freteCusto: number
  usePromo: boolean
  promoPct: number
}

export interface MLFeeBreakdown {
  comissao: number
  custoFixo: number
  imposto: number
  adsCost: number
  freteCusto: number
  promoExtra: number
  totalFees: number
  tierLabel: string
}

export interface MLBoundaryAlert {
  reducao: number
  precoAlternativo: number
  economiaFees: number
  message?: string
}

export interface MLCalcResult {
  price: number
  listedPrice: number
  fees: MLFeeBreakdown
  totalCost: number
  lucro: number
  margem: number
  boundaryAlert: MLBoundaryAlert | null
  faturamentoMensal: number
  custoMensalTotal: number
  lucroMensal: number
  kitQty: number
}

export interface MLFormState {
  listingType: ListingType
  comissaoPct: string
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
  precoMercado: string
  vendasMes: string
  desconto: string
  usePromo: boolean
  promoPct: string
}
