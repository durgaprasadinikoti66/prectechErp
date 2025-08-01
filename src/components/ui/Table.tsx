"use client"

import type React from "react"
import { cn } from "../../lib/utils"

interface TableProps {
  children: React.ReactNode
  className?: string
}

export const Table: React.FC<TableProps> = ({ children, className }) => (
  <div className="overflow-x-auto">
    <table className={cn("min-w-full divide-y divide-secondary-200", className)}>{children}</table>
  </div>
)

interface TableHeaderProps {
  children: React.ReactNode
  className?: string
}

export const TableHeader: React.FC<TableHeaderProps> = ({ children, className }) => (
  <thead className={cn("bg-secondary-50", className)}>{children}</thead>
)

interface TableBodyProps {
  children: React.ReactNode
  className?: string
}

export const TableBody: React.FC<TableBodyProps> = ({ children, className }) => (
  <tbody className={cn("bg-white divide-y divide-secondary-200", className)}>{children}</tbody>
)

interface TableRowProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export const TableRow: React.FC<TableRowProps> = ({ children, className, onClick }) => (
  <tr
    className={cn("hover:bg-secondary-50 transition-colors", onClick && "cursor-pointer", className)}
    onClick={onClick}
  >
    {children}
  </tr>
)

interface TableCellProps {
  children: React.ReactNode
  className?: string
  header?: boolean
}

export const TableCell: React.FC<TableCellProps> = ({ children, className, header }) => {
  const Component = header ? "th" : "td"

  return (
    <Component
      className={cn(
        "px-6 py-4 text-sm",
        header ? "font-medium text-secondary-900 text-left tracking-wider uppercase" : "text-secondary-700",
        className,
      )}
    >
      {children}
    </Component>
  )
}
