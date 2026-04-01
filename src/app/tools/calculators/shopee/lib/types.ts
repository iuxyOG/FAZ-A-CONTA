export type SellerType = 'CNPJ' | 'CPF'
export type CalcMode = 'margin' | 'price' | 'profit'
export type CouponType = 'pct' | 'fixed'
export type AceleraOption = 'none' | 'official' | 'indicated' | 'others'

export interface TierInfo {
  tier: number
  label: string
  minPrice: number
  maxPrice: number
  rate: number
  fixed: number
}

export interface CalcOptions {
  sellerType: SellerType
  cpfHighVolume: boolean
  taxRate: number
  roas: number
  useCampanhas: boolean
  aceleraRate: number
  useDevolucao: boolean
}

export interface FeeBreakdown {
  tier: TierInfo
  comissao: number
  tarifa: number
  cpfExtra: number
  imposto: number
  campanhas: number
  adsCost: number
  aceleraCost: number
  devolucao: number
  totalFees: number
  valorReceber: number
}

export interface BoundaryAlert {
  reducao: number
  precoAlternativo: number
  economiaFees: number
}

export interface CalcResult {
  price: number
  listedPrice: number
  afterCouponPrice: number
  fees: FeeBreakdown
  totalCost: number
  lucro: number
  margem: number
  boundaryAlert: BoundaryAlert | null
  faturamentoMensal: number
  custoMensalTotal: number
  lucroMensal: number
  kitQty: number
}

export interface FormState {
  sellerType: SellerType
  cpfHighVolume: boolean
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
  precoMercado: string
  vendasMes: string
  desconto: string
  couponType: CouponType
  couponValue: string
  useCampanhas: boolean
  aceleraOption: AceleraOption
  useDevolucao: boolean
}
