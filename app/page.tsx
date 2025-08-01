"use client"
import { MainLayout } from "@/components/layout/main-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Plus,
  Filter,
  Download,
  MoreHorizontal,
  BarChart3,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: 20.1,
      icon: <DollarSign className="h-6 w-6" />,
      color: "success" as const,
    },
    {
      title: "Active Users",
      value: "2,350",
      change: 15.3,
      icon: <Users className="h-6 w-6" />,
      color: "default" as const,
    },
    {
      title: "Products",
      value: "12,234",
      change: -2.5,
      icon: <Package className="h-6 w-6" />,
      color: "warning" as const,
    },
    {
      title: "Orders",
      value: "573",
      change: 8.2,
      icon: <ShoppingCart className="h-6 w-6" />,
      color: "destructive" as const,
    },
  ]

  const recentOrders = [
    {
      id: "#3210",
      customer: "John Smith",
      email: "john@example.com",
      amount: "$250.00",
      status: "Completed",
      date: "2024-01-15",
    },
    {
      id: "#3209",
      customer: "Sarah Johnson",
      email: "sarah@example.com",
      amount: "$180.50",
      status: "Processing",
      date: "2024-01-15",
    },
    {
      id: "#3208",
      customer: "Mike Wilson",
      email: "mike@example.com",
      amount: "$320.00",
      status: "Shipped",
      date: "2024-01-14",
    },
    {
      id: "#3207",
      customer: "Emily Davis",
      email: "emily@example.com",
      amount: "$95.00",
      status: "Completed",
      date: "2024-01-14",
    },
  ]

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      Completed: "bg-success-100 text-success-700 border-success-200",
      Processing: "bg-warning-100 text-warning-700 border-warning-200",
      Shipped: "bg-primary/10 text-primary border-primary/20",
      Cancelled: "bg-destructive/10 text-destructive border-destructive/20",
    }

    return (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
          statusClasses[status as keyof typeof statusClasses] || statusClasses.Processing,
        )}
      >
        {status}
      </span>
    )
  }

  return (
    <MainLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-semibold">Recent Orders</CardTitle>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  New Order
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{order.customer}</div>
                        <div className="text-sm text-muted-foreground">{order.email}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{order.amount}</TableCell>
                    <TableCell>{getStatusBadge(order.status)}</TableCell>
                    <TableCell className="text-muted-foreground">{order.date}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Additional Cards Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "New order received", time: "2 minutes ago", type: "order" },
                  { action: "Payment processed", time: "5 minutes ago", type: "payment" },
                  { action: "Product updated", time: "10 minutes ago", type: "product" },
                  { action: "Customer registered", time: "15 minutes ago", type: "user" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex-col bg-transparent">
                  <Plus className="h-6 w-6 mb-2" />
                  Add Product
                </Button>
                <Button variant="outline" className="h-20 flex-col bg-transparent">
                  <Users className="h-6 w-6 mb-2" />
                  New Customer
                </Button>
                <Button variant="outline" className="h-20 flex-col bg-transparent">
                  <ShoppingCart className="h-6 w-6 mb-2" />
                  Create Order
                </Button>
                <Button variant="outline" className="h-20 flex-col bg-transparent">
                  <BarChart3 className="h-6 w-6 mb-2" />
                  View Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
