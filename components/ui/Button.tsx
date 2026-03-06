'use client'

import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { MouseEventHandler, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface ButtonProps {
  variant?: ButtonVariant
  isLoading?: boolean
  children: ReactNode
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
  'aria-label'?: string
  form?: string
  name?: string
  value?: string
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-black font-semibold hover:brightness-110',
  secondary: 'bg-secondary/20 border border-secondary/50 text-secondary hover:bg-secondary/30',
  ghost: 'bg-transparent hover:bg-white/5 text-foreground',
  danger: 'bg-danger/20 hover:bg-danger/30 border border-danger/50 text-danger',
}

export function Button({
  variant = 'primary',
  isLoading = false,
  children,
  className = '',
  disabled,
  type = 'button',
  onClick,
  'aria-label': ariaLabel,
  form,
  name,
  value,
}: ButtonProps) {
  const isDisabled = disabled || isLoading

  return (
    <motion.button
      whileHover={isDisabled ? {} : { scale: 1.02 }}
      whileTap={isDisabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.15, ease: 'easeInOut' }}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-label={ariaLabel}
      form={form}
      name={name}
      value={value}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background ${variantClasses[variant]} ${isDisabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${className}`.trim()}
    >
      {isLoading ? (
        <motion.span
          className="flex items-center"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
        >
          <Loader2 className="w-4 h-4" />
        </motion.span>
      ) : (
        children
      )}
    </motion.button>
  )
}
