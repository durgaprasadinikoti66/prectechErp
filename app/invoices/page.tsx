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
  FileText,
  DollarSign,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Send,
  Printer,
} from "lucide-react"

export default function InvoicesPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const invoices = [
    {
      id: "INV-001",
      invoiceNumber: "2024-001",
      customer: "John Smith",
      customerEmail: "john@example.com",
      amount: "$1,250.00",
      tax: "$125.00",
      total: "$1,375.00",
      status: "Paid",
      dueDate: "2024-01-30",
      issueDate: "2024-01-15",
      paymentDate: "2024-01-28",
      items: [
        { description: "Wireless Headphones", quantity: 2, price: "$99.99" },
        { description: "Bluetooth Speaker", quantity: 1, price: "$79.99" },
      ],
    },
    {
      id: "INV-002",
      invoiceNumber: "2024-002",
      customer: "Sarah Johnson",
      customerEmail: "sarah@company.com",
      amount: "$850.00",
      tax: "$85.00",
      total: "$935.00",
      status: "Pending",
      dueDate: "2024-02-15",
      issueDate: "2024-01-16",
      paymentDate: null,
      items: [
        { description: "USB-C Cable", quantity: 5, price: "$19.99" },
        { description: "Laptop Stand", quantity: 1, price: "$49.99" },
      ],
    },
    {
      id: "INV-003",
      invoiceNumber: "2024-003",
      customer: "Mike Wilson",
      customerEmail: "mike@business.com",
      amount: "$2,100.00",
      tax: "$210.00",
      total: "$2,310.00",
      status: "Overdue",
      dueDate: "2024-01-20",
      issueDate: "2024-01-05",
      paymentDate: null,
      items: [
        { description: "Professional Monitor", quantity: 2, price: "$299.99" },
        { description: "Wireless Keyboard", quantity: 3, price: "$89.99" },
      ],
    },
    {
      id: "INV-004",
      invoiceNumber: "2024-004",
      customer: "Emily Davis",
      customerEmail: "emily@startup.io",
      amount: "$675.00",
      tax: "$67.50",
      total: "$742.50",
      status: "Draft",
      dueDate: "2024-02-20",
      issueDate: "2024-01-17",
      paymentDate: null,
      items: [
        { description: "Phone Case", quantity: 10, price: "$29.99" },
        { description: "Screen Protector", quantity: 10, price: "$12.99" },
      ],
    },
  ]

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Paid: { variant: "default", className: "bg-success-100 text-success-700 hover:bg-success-100" },
      Pending: { variant: "default", className: "bg-warning-100 text-warning-700 hover:bg-warning-100" },
      Overdue: { variant: "destructive" as const, className: "" },
      Draft: { variant: "secondary" as const, className: "" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Draft

    return (
      <Badge variant={config.variant} className={config.className}>
        {status}
      </Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Paid":
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case "Pending":
        return <Clock className="h-4 w-4 text-warning-600" />
      case "Overdue":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      case "Draft":
        return <FileText className="h-4 w-4 text-muted-foreground" />
      default:
        return <FileText className="h-4 w-4 text-muted-foreground" />
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <MainLayout title="Invoice Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search invoices..."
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
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Invoices</p>
                  <p className="text-2xl font-bold">1,247</p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Outstanding Amount</p>
                  <p className="text-2xl font-bold">$45,230</p>
                </div>
                <div className="h-12 w-12 bg-warning-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-warning-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overdue Invoices</p>
                  <p className="text-2xl font-bold">23</p>
                </div>
                <div className="h-12 w-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Paid This Month</p>
                  <p className="text-2xl font-bold">$128,450</p>
                </div>
                <div className="h-12 w-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-success-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Invoices Table */}
        <Card>
          <CardHeader>
            <CardTitle>Invoice History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{invoice.customer}</div>
                        <div className="text-sm text-muted-foreground">{invoice.customerEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{invoice.total}</div>
                        <div className="text-sm text-muted-foreground">Tax: {invoice.tax}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(invoice.status)}
                        {getStatusBadge(invoice.status)}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(invoice.issueDate)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(invoice.dueDate)}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(invoice.paymentDate)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Send className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Printer className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Invoice Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Invoice INV-2024-045 paid by John Smith", time: "2 minutes ago", type: "payment" },
                  { action: "Invoice INV-2024-044 sent to Sarah Johnson", time: "15 minutes ago", type: "sent" },
                  { action: "Invoice INV-2024-043 created for Mike Wilson", time: "1 hour ago", type: "created" },
                  { action: "Payment reminder sent for INV-2024-042", time: "2 hours ago", type: "reminder" },
                  { action: "Invoice INV-2024-041 marked as overdue", time: "1 day ago", type: "overdue" },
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

          <Card>
            <CardHeader>
              <CardTitle>Payment Reminders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { invoice: "INV-2024-038", customer: "Tech Solutions Inc.", amount: "$2,450.00", daysOverdue: 5 },
                  { invoice: "INV-2024-035", customer: "Digital Marketing Co.", amount: "$1,890.00", daysOverdue: 12 },
                  { invoice: "INV-2024-032", customer: "Wilson Enterprises", amount: "$3,200.00", daysOverdue: 18 },
                ].map((reminder, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">{reminder.invoice}</p>
                      <p className="text-sm text-muted-foreground">{reminder.customer}</p>
                      <p className="text-sm font-medium text-destructive">{reminder.daysOverdue} days overdue</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{reminder.amount}</p>
                      <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                        Send Reminder
                      </Button>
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
