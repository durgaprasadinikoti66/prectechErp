import type * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string
  change: number
  icon: React.ReactNode
  color?: "default" | "success" | "warning" | "destructive"
  className?: string
}

export function StatsCard({ title, value, change, icon, color = "default", className }: StatsCardProps) {
  const isPositive = change >= 0

  const colorClasses = {
    default: "bg-primary/10 text-primary",
    success: "bg-success-100 text-success-600",
    warning: "bg-warning-100 text-warning-600",
    destructive: "bg-destructive/10 text-destructive",
  }

  return (
    <Card className={cn("hover:shadow-md transition-shadow", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
            <div className="flex items-center space-x-1">
              {isPositive ? (
                <TrendingUp className="h-4 w-4 text-success-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              <span className={cn("text-sm font-medium", isPositive ? "text-success-600" : "text-destructive")}>
                {isPositive ? "+" : ""}
                {change.toFixed(1)}%
              </span>
              <span className="text-sm text-muted-foreground">vs last month</span>
            </div>
          </div>
          <div className={cn("p-3 rounded-lg", colorClasses[color])}>{icon}</div>
        </div>
      </CardContent>
    </Card>
  )
}
