'use client'
import { useState, useEffect, useCallback, useMemo, type Dispatch, type SetStateAction } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { calculate } from './shopee/lib/calculator'
import { parseDecimal } from '@/components/calculator-shared/format'
import { ACELERA_OPTIONS } from './shopee/constants/tiers'
import type { FormState, CalcResult, CalcOptions } from './shopee/lib/types'
import { ProductForm } from './shopee/components/ProductForm'
import { MarketingSection } from './shopee/components/MarketingSection'
import { ResultsPanel } from './shopee/components/ResultsPanel'
export const DEFAULT_FORM: FormState = {
  sellerType: 'CNPJ', cpfHighVolume: false,
  custoUnitario: '', custoEmbalagem: '',
  isKit: false, kitQuantidade: '',
  calcMode: 'margin', margem: '', precoVenda: '', lucroDesejado: '',
  taxRate: '', roas: '', precoMercado: '', vendasMes: '',
  desconto: '', couponType: 'pct', couponValue: '',
  useCampanhas: false, aceleraOption: 'none', useDevolucao: false,
}
export function ShopeeCalculator({ form, setForm }: { form: FormState; setForm: Dispatch<SetStateAction<FormState>> }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    try {
      const taxRate = localStorage.getItem('shopee_taxRate') ?? ''
      const roas = localStorage.getItem('shopee_roas') ?? ''
      const sellerType = (localStorage.getItem('shopee_sellerType') ?? 'CNPJ') as FormState['sellerType']
      const cpfHighVolume = localStorage.getItem('shopee_cpfHighVolume') === 'true'
      setForm((prev) => ({ ...prev, taxRate, roas, sellerType, cpfHighVolume }))
    } catch {}
  }, [])
  useEffect(() => {
    if (!mounted) return
    try {
      localStorage.setItem('shopee_taxRate', form.taxRate)
      localStorage.setItem('shopee_roas', form.roas)
      localStorage.setItem('shopee_sellerType', form.sellerType)
      localStorage.setItem('shopee_cpfHighVolume', String(form.cpfHighVolume))
    } catch {}
  }, [form.taxRate, form.roas, form.sellerType, form.cpfHighVolume, mounted])
  const result = useMemo<CalcResult | null>(() => {
    if (!mounted) return null
    const aceleraRate = ACELERA_OPTIONS.find((o) => o.value === form.aceleraOption)?.rate ?? 0
    const opts: CalcOptions = {
      sellerType: form.sellerType, cpfHighVolume: form.cpfHighVolume,
      taxRate: parseDecimal(form.taxRate), roas: parseDecimal(form.roas),
      useCampanhas: form.useCampanhas, aceleraRate, useDevolucao: form.useDevolucao,
    }
    return calculate({
      custoUnitario: parseDecimal(form.custoUnitario), custoEmbalagem: parseDecimal(form.custoEmbalagem),
      isKit: form.isKit, kitQuantidade: parseDecimal(form.kitQuantidade) || 1,
      calcMode: form.calcMode, margem: parseDecimal(form.margem),
      precoVenda: parseDecimal(form.precoVenda), lucroDesejado: parseDecimal(form.lucroDesejado),
      desconto: parseDecimal(form.desconto), couponType: form.couponType,
      couponValue: parseDecimal(form.couponValue), vendasMes: parseDecimal(form.vendasMes), opts,
    })
  }, [form, mounted])
  const updateForm = useCallback((updates: Partial<FormState>) => {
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
