"use client"

import * as React from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  CreditCard,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  RefreshCw,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react"

export default function PaymentsPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const payments = [
    {
      id: "PAY-001",
      transactionId: "TXN-2024-001",
      customer: "John Smith",
      customerEmail: "john@example.com",
      invoice: "INV-2024-001",
      amount: "$1,375.00",
      method: "Credit Card",
      status: "Completed",
      type: "Incoming",
      date: "2024-01-28",
      processingFee: "$41.25",
      netAmount: "$1,333.75",
      gateway: "Stripe",
      reference: "ch_3OqIC92eZvKYlo2C0b1c2d3e",
    },
    {
      id: "PAY-002",
      transactionId: "TXN-2024-002",
      customer: "Sarah Johnson",
      customerEmail: "sarah@company.com",
      invoice: "INV-2024-002",
      amount: "$935.00",
      method: "Bank Transfer",
      status: "Pending",
      type: "Incoming",
      date: "2024-01-29",
      processingFee: "$5.00",
      netAmount: "$930.00",
      gateway: "Bank Wire",
      reference: "BT-2024-0129-001",
    },
    {
      id: "PAY-003",
      transactionId: "TXN-2024-003",
      customer: "Office Supplies Co.",
      customerEmail: "billing@officesupplies.com",
      invoice: "BILL-2024-001",
      amount: "$2,450.00",
      method: "ACH",
      status: "Failed",
      type: "Outgoing",
      date: "2024-01-27",
      processingFee: "$12.25",
      netAmount: "$2,437.75",
      gateway: "Plaid",
      reference: "ACH-2024-0127-003",
    },
    {
      id: "PAY-004",
      transactionId: "TXN-2024-004",
      customer: "Emily Davis",
      customerEmail: "emily@startup.io",
      invoice: "INV-2024-004",
      amount: "$742.50",
      method: "PayPal",
      status: "Processing",
      type: "Incoming",
      date: "2024-01-30",
      processingFee: "$22.28",
      netAmount: "$720.22",
      gateway: "PayPal",
      reference: "PP-2024-0130-004",
    },
  ]

  const filteredPayments = payments.filter(
    (payment) =>
      payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.invoice.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Completed: { variant: "default", className: "bg-success-100 text-success-700 hover:bg-success-100" },
      Pending: { variant: "default", className: "bg-warning-100 text-warning-700 hover:bg-warning-100" },
      Processing: { variant: "default", className: "bg-primary/10 text-primary hover:bg-primary/10" },
      Failed: { variant: "destructive" as const, className: "" },
      Refunded: { variant: "secondary" as const, className: "" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Pending

    return (
      <Badge variant={config.variant} className={config.className}>
        {status}
      </Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case "Pending":
        return <Clock className="h-4 w-4 text-warning-600" />
      case "Processing":
        return <RefreshCw className="h-4 w-4 text-primary animate-spin" />
      case "Failed":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getTypeIcon = (type: string) => {
    return type === "Incoming" ? (
      <ArrowDownLeft className="h-4 w-4 text-success-600" />
    ) : (
      <ArrowUpRight className="h-4 w-4 text-destructive" />
    )
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "Credit Card":
        return <CreditCard className="h-4 w-4" />
      case "Bank Transfer":
        return <DollarSign className="h-4 w-4" />
      case "PayPal":
        return <CreditCard className="h-4 w-4" />
      case "ACH":
        return <DollarSign className="h-4 w-4" />
      default:
        return <CreditCard className="h-4 w-4" />
    }
  }

  return (
    <MainLayout title="Payment Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search payments..."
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
              Record Payment
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Processed</p>
                  <p className="text-2xl font-bold">$234,567</p>
                  <div className="flex items-center mt-1">
                    <TrendingUp className="h-4 w-4 text-success-600" />
                    <span className="text-sm text-success-600 ml-1">+12.5%</span>
                  </div>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending Payments</p>
                  <p className="text-2xl font-bold">$45,230</p>
                  <p className="text-sm text-muted-foreground">23 transactions</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Failed Payments</p>
                  <p className="text-2xl font-bold">$8,450</p>
                  <p className="text-sm text-muted-foreground">5 transactions</p>
                </div>
                <div className="h-12 w-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Processing Fees</p>
                  <p className="text-2xl font-bold">$2,345</p>
                  <p className="text-sm text-muted-foreground">This month</p>
                </div>
                <div className="h-12 w-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-success-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{payment.transactionId}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.customer}</div>
                        <div className="text-sm text-muted-foreground">{payment.customerEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{payment.invoice}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{payment.amount}</div>
                        <div className="text-sm text-muted-foreground">
                          Net: {payment.netAmount} (Fee: {payment.processingFee})
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getMethodIcon(payment.method)}
                        <span>{payment.method}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(payment.status)}
                        {getStatusBadge(payment.status)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(payment.type)}
                        <span className={payment.type === "Incoming" ? "text-success-600" : "text-destructive"}>
                          {payment.type}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{payment.date}</TableCell>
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

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { method: "Credit Card", transactions: 156, amount: "$89,450", percentage: 45 },
                  { method: "Bank Transfer", transactions: 89, amount: "$67,230", percentage: 35 },
                  { method: "PayPal", transactions: 67, amount: "$34,120", percentage: 15 },
                  { method: "ACH", transactions: 23, amount: "$12,890", percentage: 5 },
                ].map((method, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center">
                        {getMethodIcon(method.method)}
                      </div>
                      <div>
                        <p className="font-medium">{method.method}</p>
                        <p className="text-sm text-muted-foreground">{method.transactions} transactions</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{method.amount}</p>
                      <p className="text-sm text-muted-foreground">{method.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Payment Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Payment of $1,375.00 received from John Smith", time: "5 minutes ago", type: "success" },
                  {
                    action: "Bank transfer of $935.00 is pending verification",
                    time: "15 minutes ago",
                    type: "pending",
                  },
                  { action: "ACH payment of $2,450.00 failed - insufficient funds", time: "1 hour ago", type: "error" },
                  { action: "PayPal payment of $742.50 is processing", time: "2 hours ago", type: "processing" },
                  { action: "Refund of $299.99 issued to Sarah Johnson", time: "1 day ago", type: "refund" },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div
                      className={`h-2 w-2 rounded-full mt-2 ${
                        activity.type === "success"
                          ? "bg-success-500"
                          : activity.type === "error"
                            ? "bg-destructive"
                            : activity.type === "pending"
                              ? "bg-warning-500"
                              : "bg-primary"
                      }`}
                    ></div>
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
