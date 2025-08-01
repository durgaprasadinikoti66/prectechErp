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
  Package,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react"

export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = React.useState("")

  const products = [
    {
      id: "PRD001",
      name: "Wireless Headphones",
      sku: "WH-001",
      category: "Electronics",
      stock: 45,
      minStock: 10,
      price: "$99.99",
      cost: "$65.00",
      supplier: "TechCorp",
      status: "In Stock",
      lastUpdated: "2024-01-15",
    },
    {
      id: "PRD002",
      name: "Bluetooth Speaker",
      sku: "BS-002",
      category: "Electronics",
      stock: 5,
      minStock: 15,
      price: "$79.99",
      cost: "$45.00",
      supplier: "AudioMax",
      status: "Low Stock",
      lastUpdated: "2024-01-14",
    },
    {
      id: "PRD003",
      name: "USB-C Cable",
      sku: "UC-003",
      category: "Accessories",
      stock: 120,
      minStock: 25,
      price: "$19.99",
      cost: "$8.50",
      supplier: "CableCo",
      status: "In Stock",
      lastUpdated: "2024-01-16",
    },
    {
      id: "PRD004",
      name: "Laptop Stand",
      sku: "LS-004",
      category: "Accessories",
      stock: 0,
      minStock: 5,
      price: "$49.99",
      cost: "$28.00",
      supplier: "DeskTech",
      status: "Out of Stock",
      lastUpdated: "2024-01-10",
    },
  ]

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusBadge = (status: string, stock: number, minStock: number) => {
    if (stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>
    } else if (stock <= minStock) {
      return <Badge className="bg-warning-100 text-warning-700 hover:bg-warning-100">Low Stock</Badge>
    } else {
      return <Badge className="bg-success-100 text-success-700 hover:bg-success-100">In Stock</Badge>
    }
  }

  const getStockIndicator = (stock: number, minStock: number) => {
    if (stock === 0) {
      return <AlertTriangle className="h-4 w-4 text-destructive" />
    } else if (stock <= minStock) {
      return <TrendingDown className="h-4 w-4 text-warning-600" />
    } else {
      return <TrendingUp className="h-4 w-4 text-success-600" />
    }
  }

  return (
    <MainLayout title="Inventory Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="flex-1 max-w-md">
            <Input
              placeholder="Search products..."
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
              Add Product
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">1,456</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Low Stock Items</p>
                  <p className="text-2xl font-bold">23</p>
                </div>
                <div className="h-12 w-12 bg-warning-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-warning-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Out of Stock</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
                <div className="h-12 w-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <TrendingDown className="h-6 w-6 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">$89,450</p>
                </div>
                <div className="h-12 w-12 bg-success-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-success-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Table */}
        <Card>
          <CardHeader>
            <CardTitle>Product Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-muted-foreground">SKU: {product.sku}</div>
                      </div>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStockIndicator(product.stock, product.minStock)}
                        <span className="font-medium">{product.stock}</span>
                        <span className="text-sm text-muted-foreground">/ {product.minStock} min</span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(product.status, product.stock, product.minStock)}</TableCell>
                    <TableCell className="font-medium">{product.price}</TableCell>
                    <TableCell className="text-muted-foreground">{product.cost}</TableCell>
                    <TableCell>{product.supplier}</TableCell>
                    <TableCell className="text-muted-foreground">{product.lastUpdated}</TableCell>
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
