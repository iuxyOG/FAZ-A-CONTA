'use client'
import { useState, useEffect, useCallback, useMemo, type Dispatch, type SetStateAction } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { calculate } from './mercadolivre/lib/calculator'
import { parseDecimal } from '@/components/calculator-shared/format'
import { ML_DEFAULT_COMISSAO } from './mercadolivre/constants/tiers'
import type { MLFormState, MLCalcResult, MLCalcOptions } from './mercadolivre/lib/types'
import { ProductForm } from './mercadolivre/components/ProductForm'
import { MarketingSection } from './mercadolivre/components/MarketingSection'
import { ResultsPanel } from './mercadolivre/components/ResultsPanel'
export const DEFAULT_FORM: MLFormState = {
  listingType: 'premium', comissaoPct: String(ML_DEFAULT_COMISSAO.premium),
  custoUnitario: '', custoEmbalagem: '',
  isKit: false, kitQuantidade: '',
  calcMode: 'margin', margem: '', precoVenda: '', lucroDesejado: '',
  taxRate: '', roas: '', freteCusto: '', precoMercado: '', vendasMes: '',
  desconto: '', usePromo: false, promoPct: '',
}
export function MercadoLivreCalculator({ form, setForm }: { form: MLFormState; setForm: Dispatch<SetStateAction<MLFormState>> }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    try {
      const taxRate = localStorage.getItem('ml_taxRate') ?? ''
      const roas = localStorage.getItem('ml_roas') ?? ''
      setForm((prev) => ({ ...prev, taxRate, roas }))
    } catch {}
  }, [])
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem('ml_taxRate', form.taxRate)
      localStorage.setItem('ml_roas', form.roas)
    } catch {}
  }, [form.taxRate, form.roas, mounted])
  const result = useMemo<MLCalcResult | null>(() => {
    if (!mounted) return null
    const opts: MLCalcOptions = {
      listingType: form.listingType, comissaoPct: parseDecimal(form.comissaoPct),
      taxRate: parseDecimal(form.taxRate), roas: parseDecimal(form.roas),
      freteCusto: parseDecimal(form.freteCusto), usePromo: form.usePromo,
      promoPct: parseDecimal(form.promoPct),
    }
    return calculate({
      custoUnitario: parseDecimal(form.custoUnitario), custoEmbalagem: parseDecimal(form.custoEmbalagem),
      isKit: form.isKit, kitQuantidade: parseDecimal(form.kitQuantidade) || 1,
      calcMode: form.calcMode, margem: parseDecimal(form.margem),
      precoVenda: parseDecimal(form.precoVenda), lucroDesejado: parseDecimal(form.lucroDesejado),
      desconto: parseDecimal(form.desconto), vendasMes: parseDecimal(form.vendasMes), opts,
    })
  }, [form, mounted])
  const updateForm = useCallback((updates: Partial<MLFormState>) => {
    setForm((prev) => ({ ...prev, ...updates }))
  }, [])
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,780px)_minmax(420px,1fr)] xl:items-start">
      <div className="min-w-0">
        <ProductForm form={form} onChange={updateForm} />
        <MarketingSection form={form} onChange={updateForm} />
      </div>
      <AnimatePresence mode="wait">
        {result ? (
          <div key="results-wrap" className="xl:sticky xl:top-5">
            <ResultsPanel key="results" result={result} form={form} />
          </div>
        ) : (
          <div key="empty" className="hidden xl:flex xl:sticky xl:top-5 flex-col items-center justify-center min-h-[340px] rounded-xl border border-dashed border-[#E5E7EB] bg-white p-8 text-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center">
              <BarChart3 size={24} className="text-[#D1D5DB]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[#9CA3AF] text-sm font-semibold font-[family-name:var(--font-space)]">Resultados em tempo real</p>
              <p className="text-[#D1D5DB] text-xs mt-1 font-[family-name:var(--font-space)]">Preencha os campos obrigatórios</p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
