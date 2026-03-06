'use client'

import { ChangeEventHandler, FocusEventHandler, InputHTMLAttributes } from 'react'

interface InputProps {
  label?: string
  error?: string
  success?: string
  className?: string
  id?: string
  name?: string
  type?: string
  placeholder?: string
  value?: string | number
  defaultValue?: string | number
  disabled?: boolean
  required?: boolean
  maxLength?: number
  minLength?: number
  min?: number | string
  max?: number | string
  step?: number | string
  readOnly?: boolean
  autoComplete?: InputHTMLAttributes<HTMLInputElement>['autoComplete']
  onChange?: ChangeEventHandler<HTMLInputElement>
  onFocus?: FocusEventHandler<HTMLInputElement>
  onBlur?: FocusEventHandler<HTMLInputElement>
  'aria-label'?: string
  'aria-describedby'?: string
}

export function Input({
  label,
  error,
  success,
  className = '',
  id,
  name,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  disabled,
  required,
  maxLength,
  minLength,
  min,
  max,
  step,
  readOnly,
  autoComplete,
  onChange,
  onFocus,
  onBlur,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedby,
}: InputProps) {
  const inputId = id || name

  const stateClasses = error
    ? 'ring-2 ring-danger border-danger'
    : success
    ? 'ring-2 ring-success border-success'
    : 'focus:ring-2 focus:ring-accent focus:border-accent'

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-foreground/80"
        >
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        min={min}
        max={max}
        step={step}
        readOnly={readOnly}
        autoComplete={autoComplete}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedby || (error ? `${inputId}-error` : success ? `${inputId}-success` : undefined)}
        aria-invalid={!!error}
        className={`w-full rounded-lg border border-border bg-white/5 px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 transition-all duration-150 outline-none disabled:opacity-50 disabled:cursor-not-allowed ${stateClasses} ${className}`.trim()}
      />
      {error && (
        <p id={`${inputId}-error`} className="text-danger text-xs">
          {error}
        </p>
      )}
      {success && !error && (
        <p id={`${inputId}-success`} className="text-success text-xs">
          {success}
        </p>
      )}
    </div>
  )
}
