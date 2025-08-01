import type React from "react"
import { cn } from "../../lib/utils"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const Input: React.FC<InputProps> = ({ label, error, helperText, leftIcon, rightIcon, className, ...props }) => {
  const inputClasses = cn(
    "block w-full rounded-lg border border-secondary-300 px-3 py-2 text-sm placeholder-secondary-400 transition-colors",
    "focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500",
    "disabled:bg-secondary-50 disabled:text-secondary-500 disabled:cursor-not-allowed",
    error && "border-error-500 focus:border-error-500 focus:ring-error-500",
    leftIcon && "pl-10",
    rightIcon && "pr-10",
    className,
  )

  return (
    <div className="space-y-1">
      {label && <label className="block text-sm font-medium text-secondary-700">{label}</label>}
      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-secondary-400">
            {leftIcon}
          </div>
        )}
        <input className={inputClasses} {...props} />
        {rightIcon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-secondary-400">
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="text-sm text-error-600">{error}</p>}
      {helperText && !error && <p className="text-sm text-secondary-500">{helperText}</p>}
    </div>
  )
}
