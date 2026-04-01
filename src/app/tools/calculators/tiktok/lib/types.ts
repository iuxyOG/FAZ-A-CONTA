export type CalcMode = 'margin' | 'price' | 'profit'

export interface TikTokCalcOptions {
  isNewSeller: boolean
  taxRate: number
  roas: number
  freteCusto: number
  afiliadoPct: number
  useProgramaFrete: boolean
}

export interface TikTokFeeBreakdown {
  comissao: number
  taxaFixa: number
  taxaFrete: number
  imposto: number
  freteCusto: number
  comissaoAfiliado: number
  adsCost: number
  totalFees: number
}

export interface TikTokBoundaryAlert {
  precoAlternativo: number
  economia: number
}

export interface TikTokCalcResult {
  price: number
  listedPrice: number
  fees: TikTokFeeBreakdown
  totalCost: number
  lucro: number
  margem: number
  boundaryAlert: TikTokBoundaryAlert | null
  faturamentoMensal: number
  custoMensalTotal: number
  lucroMensal: number
  kitQty: number
}

export interface TikTokFormState {
  isNewSeller: boolean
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
  afiliadoPct: string
  precoMercado: string
  vendasMes: string
  desconto: string
  useProgramaFrete: boolean
}
