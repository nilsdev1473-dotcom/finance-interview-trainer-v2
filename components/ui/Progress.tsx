'use client'

import { motion } from 'framer-motion'

interface ProgressProps {
  value: number
  className?: string
  label?: string
}

function getColorClass(value: number): string {
  if (value < 40) return 'bg-danger'
  if (value <= 70) return 'bg-warning'
  return 'bg-success'
}

export function Progress({ value, className = '', label }: ProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value))
  const colorClass = getColorClass(clampedValue)

  return (
    <div
      className={`w-full rounded-full bg-white/10 overflow-hidden h-2 ${className}`.trim()}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <motion.div
        className={`h-full rounded-full ${colorClass}`}
        initial={{ width: 0 }}
        animate={{ width: `${clampedValue}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  )
}
