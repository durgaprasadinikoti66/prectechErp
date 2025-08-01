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
  Truck,
  Package,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plane,
  Ship,
  Navigation,
} from "lucide-react"

export default function ShippingPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const shipments = [
    {
      id: "SHIP-001",
      trackingNumber: "1Z999AA1234567890",
      order: "ORD-001",
      customer: "John Smith",
      customerAddress: "123 Main St, New York, NY 10001",
      carrier: "UPS",
      service: "Ground",
      status: "Delivered",
      origin: "Warehouse A - New York",
      destination: "123 Main St, New York, NY",
      weight: "2.5 lbs",
      dimensions: "12x8x6 in",
      shippingCost: "$12.50",
      estimatedDelivery: "2024-01-18",
      actualDelivery: "2024-01-17",
      shipDate: "2024-01-15",
    },
    {
      id: "SHIP-002",
      trackingNumber: "1Z999AA1234567891",
      order: "ORD-002",
      customer: "Sarah Johnson",
      customerAddress: "456 Oak Ave, Los Angeles, CA 90210",
      carrier: "FedEx",
      service: "Express",
      status: "In Transit",
      origin: "Warehouse B - California",
      destination: "456 Oak Ave, Los Angeles, CA",
      weight: "1.8 lbs",
      dimensions: "10x6x4 in",
      shippingCost: "$24.99",
      estimatedDelivery: "2024-01-19",
      actualDelivery: null,
      shipDate: "2024-01-16",
    },
    {
      id: "SHIP-003",
      trackingNumber: "1Z999AA1234567892",
      order: "ORD-003",
      customer: "Mike Wilson",
      customerAddress: "789 Pine St, Chicago, IL 60601",
      carrier: "USPS",
      service: "Priority",
      status: "Processing",
      origin: "Warehouse C - Illinois",
      destination: "789 Pine St, Chicago, IL",
      weight: "3.2 lbs",
      dimensions: "14x10x8 in",
      shippingCost: "$18.75",
      estimatedDelivery: "2024-01-20",
      actualDelivery: null,
      shipDate: "2024-01-17",
    },
    {
      id: "SHIP-004",
      trackingNumber: "1Z999AA1234567893",
      order: "ORD-004",
      customer: "Emily Davis",
      customerAddress: "321 Elm St, San Francisco, CA 94102",
      carrier: "DHL",
      service: "International",
      status: "Exception",
      origin: "Warehouse D - Texas",
      destination: "321 Elm St, San Francisco, CA",
      weight: "4.1 lbs",
      dimensions: "16x12x10 in",
      shippingCost: "$45.00",
      estimatedDelivery: "2024-01-22",
      actualDelivery: null,
      shipDate: "2024-01-14",
    },
  ]

  const filteredShipments = shipments.filter(
    (shipment) =>
      shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.order.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.customer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      Delivered: { variant: "default", className: "bg-success-100 text-success-700 hover:bg-success-100" },
      "In Transit": { variant: "default", className: "bg-primary/10 text-primary hover:bg-primary/10" },
      Processing: { variant: "default", className: "bg-warning-100 text-warning-700 hover:bg-warning-100" },
      Exception: { variant: "destructive" as const, className: "" },
      Cancelled: { variant: "secondary" as const, className: "" },
    }

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.Processing

    return (
      <Badge variant={config.variant} className={config.className}>
        {status}
      </Badge>
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="h-4 w-4 text-success-600" />
      case "In Transit":
        return <Truck className="h-4 w-4 text-primary" />
      case "Processing":
        return <Clock className="h-4 w-4 text-warning-600" />
      case "Exception":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return <Package className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getCarrierIcon = (carrier: string) => {
    switch (carrier) {
      case "UPS":
        return <Truck className="h-4 w-4 text-amber-600" />
      case "FedEx":
        return <Plane className="h-4 w-4 text-purple-600" />
      case "USPS":
        return <Navigation className="h-4 w-4 text-blue-600" />
      case "DHL":
        return <Ship className="h-4 w-4 text-red-600" />
      default:
        return <Truck className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <MainLayout title="Shipping Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search shipments..."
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
              Create Shipment
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Shipments</p>
                  <p className="text-2xl font-bold">2,847</p>
                  <p className="text-sm text-muted-foreground">This month</p>
                </div>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">In Transit</p>
                  <p className="text-2xl font-bold">156</p>
                  <p className="text-sm text-muted-foreground">Active shipments</p>
                </div>
                <div className="h-12 w-12 bg-warning-100 rounded-lg flex items-center justify-center">
                  <Truck className="h-6 w-6 text-warning-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Delivered Today</p>
                  <p className="text-2xl font-bold">89</p>
                  <p className="text-sm text-muted-foreground">On-time delivery</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Shipping Costs</p>
                  <p className="text-2xl font-bold">$12,450</p>
                  <p className="text-sm text-muted-foreground">This month</p>
                </div>
                <div className="h-12 w-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shipments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Shipment Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tracking #</TableHead>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Carrier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Ship Date</TableHead>
                  <TableHead>Est. Delivery</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredShipments.map((shipment) => (
                  <TableRow key={shipment.id} className="hover:bg-muted/50">
                    <TableCell className="font-medium">{shipment.trackingNumber}</TableCell>
                    <TableCell className="font-medium">{shipment.order}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{shipment.customer}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {shipment.destination.split(",")[1]?.trim()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getCarrierIcon(shipment.carrier)}
                        <div>
                          <div className="font-medium">{shipment.carrier}</div>
                          <div className="text-sm text-muted-foreground">{shipment.service}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(shipment.status)}
                        {getStatusBadge(shipment.status)}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(shipment.shipDate)}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{formatDate(shipment.estimatedDelivery)}</div>
                        {shipment.actualDelivery && (
                          <div className="text-sm text-success-600">
                            Delivered: {formatDate(shipment.actualDelivery)}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{shipment.shippingCost}</TableCell>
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
          {/* Shipping Carriers */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Carriers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { carrier: "UPS", shipments: 1245, cost: "$18,450", onTime: "94%" },
                  { carrier: "FedEx", shipments: 892, cost: "$24,230", onTime: "96%" },
                  { carrier: "USPS", shipments: 567, cost: "$8,920", onTime: "89%" },
                  { carrier: "DHL", shipments: 234, cost: "$12,340", onTime: "91%" },
                ].map((carrier, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 bg-muted rounded-lg flex items-center justify-center">
                        {getCarrierIcon(carrier.carrier)}
                      </div>
                      <div>
                        <p className="font-medium">{carrier.carrier}</p>
                        <p className="text-sm text-muted-foreground">{carrier.shipments} shipments</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{carrier.cost}</p>
                      <p className="text-sm text-success-600">{carrier.onTime} on-time</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Shipping Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Shipping Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    action: "Package delivered to John Smith in New York",
                    time: "10 minutes ago",
                    type: "delivered",
                  },
                  {
                    action: "Shipment SHIP-456 picked up by FedEx",
                    time: "1 hour ago",
                    type: "pickup",
                  },
                  {
                    action: "Delivery exception for SHIP-789 - Address correction needed",
                    time: "2 hours ago",
                    type: "exception",
                  },
                  {
                    action: "New shipment SHIP-890 created for Order ORD-123",
                    time: "3 hours ago",
                    type: "created",
                  },
                  {
                    action: "Package out for delivery to Sarah Johnson",
                    time: "4 hours ago",
                    type: "transit",
                  },
                ].map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div
                      className={`h-2 w-2 rounded-full mt-2 ${
                        activity.type === "delivered"
                          ? "bg-success-500"
                          : activity.type === "exception"
                            ? "bg-destructive"
                            : activity.type === "pickup"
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
