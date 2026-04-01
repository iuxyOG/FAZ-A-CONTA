'use client'
import { useState, useEffect, useCallback, useMemo, type Dispatch, type SetStateAction } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { calculate } from './tiktok/lib/calculator'
import { parseDecimal } from '@/components/calculator-shared/format'
import type { TikTokFormState, TikTokCalcResult, TikTokCalcOptions } from './tiktok/lib/types'
import { ProductForm } from './tiktok/components/ProductForm'
import { MarketingSection } from './tiktok/components/MarketingSection'
import { ResultsPanel } from './tiktok/components/ResultsPanel'
export const DEFAULT_FORM: TikTokFormState = {
  isNewSeller: false, custoUnitario: '', custoEmbalagem: '',
  isKit: false, kitQuantidade: '',
  calcMode: 'margin', margem: '', precoVenda: '', lucroDesejado: '',
  taxRate: '', roas: '', freteCusto: '', afiliadoPct: '',
  precoMercado: '', vendasMes: '', desconto: '', useProgramaFrete: false,
}
export function TikTokCalculator({ form, setForm }: { form: TikTokFormState; setForm: Dispatch<SetStateAction<TikTokFormState>> }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    try {
      const taxRate = localStorage.getItem('tt_taxRate') ?? ''
      const roas = localStorage.getItem('tt_roas') ?? ''
      setForm((prev) => ({ ...prev, taxRate, roas }))
    } catch {}
  }, [])
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem('tt_taxRate', form.taxRate)
      localStorage.setItem('tt_roas', form.roas)
    } catch {}
  }, [form.taxRate, form.roas, mounted])
  const result = useMemo<TikTokCalcResult | null>(() => {
    if (!mounted) return null
    const opts: TikTokCalcOptions = {
      isNewSeller: form.isNewSeller, taxRate: parseDecimal(form.taxRate),
      roas: parseDecimal(form.roas), freteCusto: parseDecimal(form.freteCusto),
      afiliadoPct: parseDecimal(form.afiliadoPct), useProgramaFrete: form.useProgramaFrete,
    }
    return calculate({
      custoUnitario: parseDecimal(form.custoUnitario), custoEmbalagem: parseDecimal(form.custoEmbalagem),
      isKit: form.isKit, kitQuantidade: parseDecimal(form.kitQuantidade) || 1,
      calcMode: form.calcMode, margem: parseDecimal(form.margem),
      precoVenda: parseDecimal(form.precoVenda), lucroDesejado: parseDecimal(form.lucroDesejado),
      desconto: parseDecimal(form.desconto), vendasMes: parseDecimal(form.vendasMes), opts,
    })
  }, [form, mounted])
  const updateForm = useCallback((updates: Partial<TikTokFormState>) => {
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
