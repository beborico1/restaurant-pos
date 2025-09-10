"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Edit, Trash2, Image as ImageIcon } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

// Mock data
const categories = [
  { id: "1", name: "Appetizers", itemCount: 12 },
  { id: "2", name: "Main Courses", itemCount: 18 },
  { id: "3", name: "Desserts", itemCount: 8 },
  { id: "4", name: "Beverages", itemCount: 15 },
]

const menuItems = [
  {
    id: "1",
    name: "Caesar Salad",
    description: "Crisp romaine lettuce, parmesan cheese, croutons",
    price: 12.99,
    category: "Appetizers",
    available: true,
    image: null,
    prepTime: 10,
  },
  {
    id: "2",
    name: "Grilled Salmon",
    description: "Atlantic salmon with seasonal vegetables",
    price: 28.99,
    category: "Main Courses",
    available: true,
    image: null,
    prepTime: 20,
  },
  {
    id: "3",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center",
    price: 8.99,
    category: "Desserts",
    available: false,
    image: null,
    prepTime: 15,
  },
]

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Menu Management</h1>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Item
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Categories Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              variant="ghost" 
              className="w-full justify-between mb-2"
              onClick={() => setSelectedCategory("all")}
            >
              <span>All Items</span>
              <Badge variant="secondary">{menuItems.length}</Badge>
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.name ? "secondary" : "ghost"}
                className="w-full justify-between mb-2"
                onClick={() => setSelectedCategory(category.name)}
              >
                <span>{category.name}</span>
                <Badge variant="secondary">{category.itemCount}</Badge>
              </Button>
            ))}
            <Button variant="outline" className="w-full mt-4 gap-2">
              <Plus className="h-4 w-4" />
              Add Category
            </Button>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search menu items..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Tabs defaultValue="grid" className="w-auto">
                  <TabsList>
                    <TabsTrigger value="grid">Grid</TabsTrigger>
                    <TabsTrigger value="list">List</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="overflow-hidden">
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      {item.image ? (
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      ) : (
                        <ImageIcon className="h-12 w-12 text-gray-400" />
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="mb-2 flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.description}</p>
                        </div>
                        <Badge variant={item.available ? "success" : "secondary"}>
                          {item.available ? "Available" : "Unavailable"}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold">{formatCurrency(item.price)}</span>
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        Prep time: {item.prepTime} mins
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}