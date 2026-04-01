'use client'
import { useState, useEffect, useCallback, useMemo, type Dispatch, type SetStateAction } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { calculate } from './amazon/lib/calculator'
import { parseDecimal } from '@/components/calculator-shared/format'
import { AMAZON_CATEGORIES } from './amazon/constants/categories'
import type { AmazonFormState, AmazonCalcResult, AmazonCalcOptions } from './amazon/lib/types'
import { ProductForm } from './amazon/components/ProductForm'
import { MarketingSection } from './amazon/components/MarketingSection'
import { ResultsPanel } from './amazon/components/ResultsPanel'
export const DEFAULT_FORM: AmazonFormState = {
  plan: 'profissional', category: 'outros',
  custoUnitario: '', custoEmbalagem: '',
  isKit: false, kitQuantidade: '',
  calcMode: 'margin', margem: '', precoVenda: '', lucroDesejado: '',
  taxRate: '', roas: '', freteCusto: '', fbaCost: '',
  precoMercado: '', vendasMes: '', desconto: '',
}
export function AmazonCalculator({ form, setForm }: { form: AmazonFormState; setForm: Dispatch<SetStateAction<AmazonFormState>> }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    try {
      const taxRate = localStorage.getItem('amz_taxRate') ?? ''
      const roas = localStorage.getItem('amz_roas') ?? ''
      setForm((prev) => ({ ...prev, taxRate, roas }))
    } catch {}
  }, [])
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem('amz_taxRate', form.taxRate)
      localStorage.setItem('amz_roas', form.roas)
    } catch {}
  }, [form.taxRate, form.roas, mounted])
  const result = useMemo<AmazonCalcResult | null>(() => {
    if (!mounted) return null
    const cat = AMAZON_CATEGORIES.find((c) => c.value === form.category)
    const opts: AmazonCalcOptions = {
      plan: form.plan, categoryRate: cat?.rate ?? 0.15, category: form.category,
      taxRate: parseDecimal(form.taxRate), roas: parseDecimal(form.roas),
      freteCusto: parseDecimal(form.freteCusto), fbaCost: parseDecimal(form.fbaCost),
      vendasMes: parseDecimal(form.vendasMes),
    }
    return calculate({
      custoUnitario: parseDecimal(form.custoUnitario), custoEmbalagem: parseDecimal(form.custoEmbalagem),
      isKit: form.isKit, kitQuantidade: parseDecimal(form.kitQuantidade) || 1,
      calcMode: form.calcMode, margem: parseDecimal(form.margem),
      precoVenda: parseDecimal(form.precoVenda), lucroDesejado: parseDecimal(form.lucroDesejado),
      desconto: parseDecimal(form.desconto), vendasMes: parseDecimal(form.vendasMes), opts,
    })
  }, [form, mounted])
  const updateForm = useCallback((updates: Partial<AmazonFormState>) => {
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
