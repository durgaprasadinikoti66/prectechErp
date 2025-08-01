"use client"

import type React from "react"
import { useState } from "react"
import { Sidebar } from "../components/layout/Sidebar"
import { Header } from "../components/layout/Header"
import { StatsCard } from "../components/dashboard/StatsCard"
import { Card, CardHeader, CardTitle } from "../components/ui/Card"
import { Table, TableHeader, TableBody, TableRow, TableCell } from "../components/ui/Table"
import { Button } from "../components/ui/Button"
import { DollarSign, Users, Package, ShoppingCart, Plus, Filter, Download } from "lucide-react"

const Dashboard: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: 20.1,
      icon: <DollarSign className="h-6 w-6" />,
      color: "green" as const,
    },
    {
      title: "Active Users",
      value: "2,350",
      change: 15.3,
      icon: <Users className="h-6 w-6" />,
      color: "blue" as const,
    },
    {
      title: "Products",
      value: "12,234",
      change: -2.5,
      icon: <Package className="h-6 w-6" />,
      color: "yellow" as const,
    },
    {
      title: "Orders",
      value: "573",
      change: 8.2,
      icon: <ShoppingCart className="h-6 w-6" />,
      color: "red" as const,
    },
  ]

  const recentOrders = [
    { id: "#3210", customer: "John Smith", amount: "$250.00", status: "Completed", date: "2024-01-15" },
    { id: "#3209", customer: "Sarah Johnson", amount: "$180.50", status: "Processing", date: "2024-01-15" },
    { id: "#3208", customer: "Mike Wilson", amount: "$320.00", status: "Shipped", date: "2024-01-14" },
    { id: "#3207", customer: "Emily Davis", amount: "$95.00", status: "Completed", date: "2024-01-14" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-success-100 text-success-800"
      case "Processing":
        return "bg-warning-100 text-warning-800"
      case "Shipped":
        return "bg-primary-100 text-primary-800"
      default:
        return "bg-secondary-100 text-secondary-800"
    }
  }

  return (
    <div className="flex h-screen bg-secondary-50">
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dashboard" />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Orders</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" icon={<Filter className="h-4 w-4 bg-transparent" />}>
                    Filter
                  </Button>
                  <Button variant="outline" size="sm" icon={<Download className="h-4 w-4 bg-transparent" />}>
                    Export
                  </Button>
                  <Button size="sm" icon={<Plus className="h-4 w-4" />}>
                    New Order
                  </Button>
                </div>
              </div>
            </CardHeader>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell header>Order ID</TableCell>
                  <TableCell header>Customer</TableCell>
                  <TableCell header>Amount</TableCell>
                  <TableCell header>Status</TableCell>
                  <TableCell header>Date</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell className="font-medium">{order.amount}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-secondary-500">{order.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
