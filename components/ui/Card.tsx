'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type CardVariant = 'glass' | 'solid'

interface CardProps {
  children: ReactNode
  variant?: CardVariant
  hoverable?: boolean
  className?: string
  delay?: number
}

const variantClasses: Record<CardVariant, string> = {
  glass: 'backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl',
  solid: 'bg-card border border-border rounded-xl',
}

export function Card({
  children,
  variant = 'solid',
  hoverable = false,
  className = '',
  delay = 0,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`${variantClasses[variant]} ${hoverable ? 'hover:ring-1 hover:ring-accent/50 transition-all duration-200 cursor-pointer' : ''} ${className}`.trim()}
    >
      {children}
    </motion.div>
  )
}
