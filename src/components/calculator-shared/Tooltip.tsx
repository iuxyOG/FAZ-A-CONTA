'use client'

import { useState, useId } from 'react'
import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

interface TooltipProps {
  content: string
  children?: ReactNode
}

export function Tooltip({ content, children }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const id = useId()

  return (
    <div className="relative inline-flex items-center">
      <div
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        onFocus={() => setVisible(true)}
        onBlur={() => setVisible(false)}
        aria-describedby={visible ? id : undefined}
      >
        {children ?? (
          <button
            type="button"
            tabIndex={0}
            aria-label={`Informação: ${content}`}
            className="inline-flex items-center rounded text-[#9CA3AF] transition-colors hover:text-[#6B7280] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
          >
            <Info size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      {visible && (
        <div
          id={id}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 -translate-x-1/2"
        >
          <div
            className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] px-3.5 py-2.5 text-xs leading-relaxed text-[#1A1A1A] font-[family-name:var(--font-space)]"
            style={{ minWidth: 180, maxWidth: 260, boxShadow: '0 12px 24px rgba(15, 23, 42, 0.12)' }}
          >
            {content}
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-[#E5E7EB] bg-[#FFFFFF]"
          />
        </div>
      )}
    </div>
  )
}
