"use client"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Package, Calendar, Download } from "lucide-react"

export default function AnalyticsPage() {
  const metrics = [
    {
      title: "Revenue",
      value: "$54,239",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "success",
    },
    {
      title: "Orders",
      value: "1,429",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart,
      color: "primary",
    },
    {
      title: "Customers",
      value: "892",
      change: "-2.1%",
      trend: "down",
      icon: Users,
      color: "warning",
    },
    {
      title: "Products Sold",
      value: "3,247",
      change: "+15.3%",
      trend: "up",
      icon: Package,
      color: "destructive",
    },
  ]

  const salesData = [
    { month: "Jan", revenue: 45000, orders: 1200 },
    { month: "Feb", revenue: 52000, orders: 1350 },
    { month: "Mar", revenue: 48000, orders: 1180 },
    { month: "Apr", revenue: 61000, orders: 1520 },
    { month: "May", revenue: 55000, orders: 1400 },
    { month: "Jun", revenue: 67000, orders: 1680 },
  ]

  const topProducts = [
    { name: "Wireless Headphones", sales: 245, revenue: "$24,500" },
    { name: "Bluetooth Speaker", sales: 189, revenue: "$15,120" },
    { name: "USB-C Cable", sales: 156, revenue: "$3,120" },
    { name: "Laptop Stand", sales: 134, revenue: "$6,700" },
    { name: "Phone Case", sales: 98, revenue: "$2,940" },
  ]

  return (
    <MainLayout title="Analytics & Reports">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Last 30 days</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button size="sm">Generate Report</Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      {metric.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-success-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-destructive" />
                      )}
                      <span
                        className={`text-sm font-medium ml-1 ${
                          metric.trend === "up" ? "text-success-600" : "text-destructive"
                        }`}
                      >
                        {metric.change}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">vs last month</span>
                    </div>
                  </div>
                  <div
                    className={`p-3 rounded-lg ${
                      metric.color === "success"
                        ? "bg-success-100"
                        : metric.color === "primary"
                          ? "bg-primary/10"
                          : metric.color === "warning"
                            ? "bg-warning-100"
                            : "bg-destructive/10"
                    }`}
                  >
                    <metric.icon
                      className={`h-6 w-6 ${
                        metric.color === "success"
                          ? "text-success-600"
                          : metric.color === "primary"
                            ? "text-primary"
                            : metric.color === "warning"
                              ? "text-warning-600"
                              : "text-destructive"
                      }`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-end justify-between space-x-2">
                {salesData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div
                      className="w-full bg-primary rounded-t-sm"
                      style={{
                        height: `${(data.revenue / 70000) * 200}px`,
                        minHeight: "20px",
                      }}
                    ></div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                    <span className="text-xs font-medium">${(data.revenue / 1000).toFixed(0)}k</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Orders Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Orders Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-end justify-between space-x-2">
                {salesData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div
                      className="w-full bg-success-500 rounded-t-sm"
                      style={{
                        height: `${(data.orders / 1800) * 200}px`,
                        minHeight: "20px",
                      }}
                    ></div>
                    <span className="text-xs text-muted-foreground">{data.month}</span>
                    <span className="text-xs font-medium">{data.orders}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Products */}
          <Card>
            <CardHeader>
              <CardTitle>Top Selling Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center">
                        <Package className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{product.revenue}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "New order #ORD-1234 received", time: "2 minutes ago", type: "order" },
                  { action: "Payment of $299.99 processed", time: "5 minutes ago", type: "payment" },
                  { action: "Product 'Wireless Headphones' updated", time: "10 minutes ago", type: "product" },
                  { action: "Customer John Doe registered", time: "15 minutes ago", type: "user" },
                  { action: "Inventory alert: Low stock on USB-C Cable", time: "20 minutes ago", type: "alert" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
