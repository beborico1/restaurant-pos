"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, DollarSign, User, MapPin, MoreVertical } from "lucide-react"
import { formatCurrency, formatDate } from "@/lib/utils"

// Mock data
const orders = [
  {
    id: "ORD-001",
    tableNumber: "12",
    customerName: "Walk-in",
    status: "IN_PROGRESS",
    type: "DINE_IN",
    items: [
      { name: "Caesar Salad", quantity: 2, price: 12.99 },
      { name: "Grilled Salmon", quantity: 1, price: 28.99 },
      { name: "Pasta Carbonara", quantity: 1, price: 18.99 },
    ],
    subtotal: 73.96,
    tax: 6.48,
    total: 80.44,
    createdAt: new Date(Date.now() - 15 * 60000), // 15 minutes ago
    server: "John Doe",
  },
  {
    id: "ORD-002",
    tableNumber: "8",
    customerName: "Jane Smith",
    status: "READY",
    type: "DINE_IN",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 16.99 },
      { name: "Tiramisu", quantity: 2, price: 7.99 },
    ],
    subtotal: 32.97,
    tax: 2.89,
    total: 35.86,
    createdAt: new Date(Date.now() - 25 * 60000),
    server: "Emily Johnson",
  },
  {
    id: "ORD-003",
    customerName: "Mike Wilson",
    status: "PENDING",
    type: "TAKEOUT",
    items: [
      { name: "Burger & Fries", quantity: 3, price: 14.99 },
    ],
    subtotal: 44.97,
    tax: 3.94,
    total: 48.91,
    createdAt: new Date(Date.now() - 5 * 60000),
    server: "John Doe",
  },
]

const statusColors = {
  PENDING: "warning",
  IN_PROGRESS: "info",
  READY: "success",
  SERVED: "secondary",
  COMPLETED: "default",
  CANCELLED: "destructive",
} as const

const typeIcons = {
  DINE_IN: MapPin,
  TAKEOUT: User,
  DELIVERY: Clock,
}

export default function OrdersPage() {
  const [selectedTab, setSelectedTab] = useState("all")

  const filteredOrders = orders.filter(order => {
    if (selectedTab === "all") return true
    if (selectedTab === "active") return ["PENDING", "IN_PROGRESS", "READY"].includes(order.status)
    if (selectedTab === "completed") return ["SERVED", "COMPLETED"].includes(order.status)
    return order.type === selectedTab.toUpperCase()
  })

  const stats = {
    activeOrders: orders.filter(o => ["PENDING", "IN_PROGRESS", "READY"].includes(o.status)).length,
    todayTotal: orders.reduce((sum, o) => sum + o.total, 0),
    averageTime: "18 mins",
    completedToday: 42,
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Orders</p>
                <p className="text-2xl font-bold">{stats.activeOrders}</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Today's Total</p>
                <p className="text-2xl font-bold">{formatCurrency(stats.todayTotal)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg. Prep Time</p>
                <p className="text-2xl font-bold">{stats.averageTime}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed Today</p>
                <p className="text-2xl font-bold">{stats.completedToday}</p>
              </div>
              <User className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Orders Tabs */}
      <Card>
        <CardHeader>
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="all">All Orders</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="dine_in">Dine In</TabsTrigger>
              <TabsTrigger value="takeout">Takeout</TabsTrigger>
              <TabsTrigger value="delivery">Delivery</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {filteredOrders.map((order) => {
              const TypeIcon = typeIcons[order.type as keyof typeof typeIcons]
              return (
                <Card key={order.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{order.id}</h3>
                          <Badge variant={statusColors[order.status as keyof typeof statusColors]}>
                            {order.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <TypeIcon className="h-4 w-4" />
                            {order.type.replace("_", " ")}
                          </span>
                          {order.tableNumber && (
                            <span>Table {order.tableNumber}</span>
                          )}
                        </div>
                      </div>
                      <Button size="icon" variant="ghost">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 border-b pb-3 mb-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span>{item.quantity}x {item.name}</span>
                          <span>{formatCurrency(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>{formatCurrency(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Tax</span>
                        <span>{formatCurrency(order.tax)}</span>
                      </div>
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>{formatCurrency(order.total)}</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs text-gray-500">
                      <span>{order.server}</span>
                      <span>{formatDate(order.createdAt)}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" className="flex-1">View Details</Button>
                      {order.status === "READY" && (
                        <Button size="sm" variant="success" className="flex-1">
                          Mark Served
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}