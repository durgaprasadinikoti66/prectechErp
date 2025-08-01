import type React from "react"
import { Card } from "../ui/Card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  change: number
  icon: React.ReactNode
  color?: "blue" | "green" | "yellow" | "red"
}

export const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon, color = "blue" }) => {
  const colorClasses = {
    blue: "bg-primary-50 text-primary-600",
    green: "bg-success-50 text-success-600",
    yellow: "bg-warning-50 text-warning-600",
    red: "bg-error-50 text-error-600",
  }

  const isPositive = change >= 0

  return (
    <Card className="hover:shadow-soft transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-secondary-600">{title}</p>
          <p className="text-2xl font-bold text-secondary-900 mt-2">{value}</p>
          <div className="flex items-center mt-2">
            {isPositive ? (
              <TrendingUp className="h-4 w-4 text-success-500" />
            ) : (
              <TrendingDown className="h-4 w-4 text-error-500" />
            )}
            <span className={`text-sm font-medium ml-1 ${isPositive ? "text-success-600" : "text-error-600"}`}>
              {Math.abs(change)}%
            </span>
            <span className="text-sm text-secondary-500 ml-1">vs last month</span>
          </div>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>
      </div>
    </Card>
  )
}
