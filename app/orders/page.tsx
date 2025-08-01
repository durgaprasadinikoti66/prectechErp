"use client"

import * as React from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Filter, Download, MoreHorizontal, ShoppingCart, Clock, CheckCircle, XCircle } from "lucide-react"

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const orders = [
    {
      id: "#ORD-001",
      customer: "John Smith",
      email: "john@example.com",
      items: 3,
      total: "$299.97",
      status: "Completed",
      paymentStatus: "Paid",
      shippingAddress: "123 Main St, New York, NY",
      orderDate: "2024-01-15",
      deliveryDate: "2024-01-18",
    },
    {
      id: "#ORD-002",
      customer: "Sarah Johnson",
      email: "sarah@company.com",
      items: 2,
      total: "$159.98",
      status: "Processing",
      paymentStatus: "Paid",
      shippingAddress: "456 Oak Ave, Los Angeles, CA",
      orderDate: "2024-01-14",
      deliveryDate: "2024-01-17",
    },
    {
      id: "#ORD-003",
      customer: "Mike Wilson",
      email: "mike@business.com",
      items: 1,
      total: "$79.99",
      status: "Shipped",
      paymentStatus: "Paid",
      shippingAddress: "789 Pine St, Chicago, IL",
      orderDate: "2024-01-13",
      deliveryDate: "2024-01-16",
    },
    {
      id: "#ORD-004",
      customer: "Emily Davis",
      email: "emily@startup.io",
      items: 5,
      total: "$449.95",
      status: "Pending",
      paymentStatus: "Pending",
      shippingAddress: "321 Elm St, San Francisco, CA",
      orderDate: "2024-01-16",
      deliveryDate: "2024-01-19",
    },
  ]

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Completed: { variant: "default", className: "bg-success-100 text-success-700 hover:bg-success-100" },
      Processing: { variant: "default", className: "bg-warning-100 text-warning-700 hover:bg-warning-100" },
      Shipped: { variant: "default", className: "bg-primary/10 text-primary hover:bg-primary/10" },
      Pending: { variant: "secondary" as const, className: "" },
      Cancelled: { variant: "destructive" as const, className: "" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Pending

    return (
      <Badge variant={config.variant} className={config.className}>
        {status}
      </Badge>
    )
  }

  const getPaymentBadge = (status: string) => {
    return status === "Paid" ? (
      <Badge className="bg-success-100 text-success-700 hover:bg-success-100">Paid</Badge>
    ) : (
      <Badge variant="outline">Pending</Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case "Processing":
        return <Clock className="h-4 w-4 text-warning-600" />
      case "Shipped":
        return <ShoppingCart className="h-4 w-4 text-primary" />
      case "Cancelled":
        return <XCircle className="h-4 w-4 text-destructive" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <MainLayout title="Orders Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Order
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">2,847</p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Orders</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
                <div className="h-12 w-12 bg-warning-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-warning-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completed Today</p>
                  <p className="text-2xl font-bold">89</p>
                </div>
                <div className="h-12 w-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-success-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Revenue Today</p>
                  <p className="text-2xl font-bold">$12,450</p>
                </div>
                <div className="h-12 w-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <XCircle className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Order Date</TableHead>
                  <TableHead>Delivery Date</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{order.customer}</div>
                        <div className="text-sm text-muted-foreground">{order.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>{order.items} items</TableCell>
                    <TableCell className="font-medium">{order.total}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(order.status)}
                        {getStatusBadge(order.status)}
                      </div>
                    </TableCell>
                    <TableCell>{getPaymentBadge(order.paymentStatus)}</TableCell>
                    <TableCell className="text-muted-foreground">{order.orderDate}</TableCell>
                    <TableCell className="text-muted-foreground">{order.deliveryDate}</TableCell>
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
      </div>
    </MainLayout>
  )
}
