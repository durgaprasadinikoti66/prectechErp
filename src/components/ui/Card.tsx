import type React from "react"
import { cn } from "../../lib/utils"

interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: "none" | "sm" | "md" | "lg"
  shadow?: "none" | "sm" | "md" | "lg"
}

export const Card: React.FC<CardProps> = ({ children, className, padding = "md", shadow = "md" }) => {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  }

  const shadowClasses = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-card",
    lg: "shadow-soft",
  }

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-secondary-200",
        paddingClasses[padding],
        shadowClasses[shadow],
        className,
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: React.ReactNode
  className?: string
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => (
  <div className={cn("border-b border-secondary-200 pb-4 mb-6", className)}>{children}</div>
)

interface CardTitleProps {
  children: React.ReactNode
  className?: string
}

export const CardTitle: React.FC<CardTitleProps> = ({ children, className }) => (
  <h3 className={cn("text-lg font-semibold text-secondary-900", className)}>{children}</h3>
)
