"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  DollarSign, 
  Smartphone,
  Gift,
  Search,
  User,
  ShoppingCart
} from "lucide-react"
import { cn, formatCurrency } from "@/lib/utils"

// Mock menu data
const menuCategories = [
  { id: "1", name: "Appetizers", color: "bg-blue-500" },
  { id: "2", name: "Main Courses", color: "bg-green-500" },
  { id: "3", name: "Desserts", color: "bg-purple-500" },
  { id: "4", name: "Beverages", color: "bg-orange-500" },
]

const menuItems = {
  "1": [
    { id: "1", name: "Caesar Salad", price: 12.99 },
    { id: "2", name: "Bruschetta", price: 9.99 },
    { id: "3", name: "Calamari", price: 14.99 },
    { id: "4", name: "Soup of the Day", price: 8.99 },
  ],
  "2": [
    { id: "5", name: "Grilled Salmon", price: 28.99 },
    { id: "6", name: "Ribeye Steak", price: 35.99 },
    { id: "7", name: "Pasta Carbonara", price: 18.99 },
    { id: "8", name: "Chicken Parmesan", price: 22.99 },
  ],
  "3": [
    { id: "9", name: "Tiramisu", price: 8.99 },
    { id: "10", name: "Chocolate Lava Cake", price: 9.99 },
    { id: "11", name: "Cheesecake", price: 7.99 },
  ],
  "4": [
    { id: "12", name: "Coca Cola", price: 3.99 },
    { id: "13", name: "Orange Juice", price: 4.99 },
    { id: "14", name: "Coffee", price: 2.99 },
    { id: "15", name: "Wine", price: 8.99 },
  ],
}

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  notes?: string
}

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState("1")
  const [cart, setCart] = useState<CartItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  const addToCart = (item: { id: string; name: string; price: number }) => {
    setCart(prev => {
      const existingItem = prev.find(i => i.id === item.id)
      if (existingItem) {
        return prev.map(i => 
          i.id === item.id 
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
        }
        return item
      }).filter(item => item.quantity > 0)
    })
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.0875 // 8.75% tax
  const total = subtotal + tax

  const currentItems = menuItems[selectedCategory as keyof typeof menuItems] || []
  const filteredItems = searchTerm 
    ? currentItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : currentItems

  return (
    <div className="h-screen flex">
      {/* Left Panel - Menu */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <div className="p-4 bg-white border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
            {menuCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "h-20",
                  selectedCategory === category.id && category.color
                )}
              >
                {category.name}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredItems.map((item) => (
              <Button
                key={item.id}
                variant="outline"
                className="h-24 flex flex-col justify-center p-3"
                onClick={() => addToCart(item)}
              >
                <span className="font-semibold text-sm">{item.name}</span>
                <span className="text-lg mt-1">{formatCurrency(item.price)}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Cart */}
      <div className="w-96 bg-white border-l flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Current Order</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                <User className="h-4 w-4 mr-1" />
                Customer
              </Button>
              <Button size="sm" variant="outline">
                Table
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart className="h-12 w-12 mb-2" />
              <p>Cart is empty</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cart.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {formatCurrency(item.price)} each
                        </p>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-12 text-center font-semibold">
                          {item.quantity}
                        </span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-semibold">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="p-4 border-t bg-gray-50">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (8.75%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t">
              <div className="grid grid-cols-2 gap-2 mb-3">
                <Button variant="outline" onClick={clearCart}>
                  Clear
                </Button>
                <Button variant="outline">
                  Hold
                </Button>
              </div>
              
              <div className="space-y-2">
                <Button className="w-full h-12" size="lg">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Card Payment
                </Button>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm">
                    <DollarSign className="h-4 w-4" />
                    Cash
                  </Button>
                  <Button variant="outline" size="sm">
                    <Smartphone className="h-4 w-4" />
                    Mobile
                  </Button>
                  <Button variant="outline" size="sm">
                    <Gift className="h-4 w-4" />
                    Gift
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}