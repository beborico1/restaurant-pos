"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Users, Clock, DollarSign, Grid3x3, Edit, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

// Mock table data
const tablesData = [
  { id: "1", number: "1", seats: 2, status: "AVAILABLE", x: 50, y: 50, width: 80, height: 80, shape: "circle" },
  { id: "2", number: "2", seats: 4, status: "OCCUPIED", x: 200, y: 50, width: 100, height: 100, shape: "rectangle", guestCount: 3, orderTotal: 125.50 },
  { id: "3", number: "3", seats: 6, status: "OCCUPIED", x: 350, y: 50, width: 120, height: 100, shape: "rectangle", guestCount: 5, orderTotal: 238.75 },
  { id: "4", number: "4", seats: 2, status: "RESERVED", x: 50, y: 200, width: 80, height: 80, shape: "circle", reservationTime: "7:00 PM" },
  { id: "5", number: "5", seats: 4, status: "AVAILABLE", x: 200, y: 200, width: 100, height: 100, shape: "rectangle" },
  { id: "6", number: "6", seats: 8, status: "OCCUPIED", x: 350, y: 200, width: 140, height: 100, shape: "rectangle", guestCount: 7, orderTotal: 425.00 },
  { id: "7", number: "7", seats: 4, status: "CLEANING", x: 50, y: 350, width: 100, height: 100, shape: "rectangle" },
  { id: "8", number: "8", seats: 2, status: "AVAILABLE", x: 200, y: 350, width: 80, height: 80, shape: "circle" },
  { id: "9", number: "9", seats: 6, status: "OCCUPIED", x: 350, y: 350, width: 120, height: 100, shape: "rectangle", guestCount: 4, orderTotal: 186.25 },
]

const statusColors = {
  AVAILABLE: "bg-green-500",
  OCCUPIED: "bg-red-500",
  RESERVED: "bg-yellow-500",
  CLEANING: "bg-blue-500",
}

const statusBadgeVariants = {
  AVAILABLE: "success",
  OCCUPIED: "destructive",
  RESERVED: "warning",
  CLEANING: "info",
} as const

export default function TablesPage() {
  const [selectedTable, setSelectedTable] = useState<typeof tablesData[0] | null>(null)
  const [isEditMode, setIsEditMode] = useState(false)

  const stats = {
    totalTables: tablesData.length,
    availableTables: tablesData.filter(t => t.status === "AVAILABLE").length,
    occupiedTables: tablesData.filter(t => t.status === "OCCUPIED").length,
    totalRevenue: tablesData
      .filter(t => t.status === "OCCUPIED")
      .reduce((sum, t) => sum + (t.orderTotal || 0), 0),
  }

  const handleTableClick = (table: typeof tablesData[0]) => {
    if (!isEditMode) {
      setSelectedTable(table)
    }
  }

  const getTableStyle = (table: typeof tablesData[0]) => {
    const baseStyle = {
      left: `${table.x}px`,
      top: `${table.y}px`,
      width: `${table.width}px`,
      height: `${table.height}px`,
    }

    if (table.shape === "circle") {
      return {
        ...baseStyle,
        borderRadius: "50%",
      }
    }

    return baseStyle
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Table Management</h1>
        <div className="flex gap-2">
          <Button 
            variant={isEditMode ? "secondary" : "outline"}
            onClick={() => setIsEditMode(!isEditMode)}
            className="gap-2"
          >
            <Edit className="h-4 w-4" />
            {isEditMode ? "Done Editing" : "Edit Layout"}
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Table
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Tables</p>
                <p className="text-2xl font-bold">{stats.totalTables}</p>
              </div>
              <Grid3x3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Available</p>
                <p className="text-2xl font-bold">{stats.availableTables}</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Occupied</p>
                <p className="text-2xl font-bold">{stats.occupiedTables}</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Revenue</p>
                <p className="text-2xl font-bold">${stats.totalRevenue.toFixed(2)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Floor Plan */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Floor Plan</CardTitle>
            <div className="flex gap-4 text-sm">
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-green-500" />
                Available
              </span>
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-red-500" />
                Occupied
              </span>
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-yellow-500" />
                Reserved
              </span>
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-blue-500" />
                Cleaning
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-[500px] bg-gray-50 rounded-lg overflow-hidden">
              {tablesData.map((table) => (
                <div
                  key={table.id}
                  className={cn(
                    "absolute flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-105",
                    statusColors[table.status],
                    selectedTable?.id === table.id && "ring-4 ring-blue-600 ring-offset-2",
                    isEditMode && "cursor-move"
                  )}
                  style={getTableStyle(table)}
                  onClick={() => handleTableClick(table)}
                >
                  <span className="text-white font-bold text-lg">
                    {table.number}
                  </span>
                  <span className="text-white text-xs">
                    {table.seats} seats
                  </span>
                  {table.guestCount && (
                    <span className="text-white text-xs">
                      {table.guestCount} guests
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Table Details */}
        <Card>
          <CardHeader>
            <CardTitle>Table Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedTable ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">Table {selectedTable.number}</h3>
                  <Badge variant={statusBadgeVariants[selectedTable.status]}>
                    {selectedTable.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span>Capacity: {selectedTable.seats} seats</span>
                  </div>
                  
                  {selectedTable.guestCount && (
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-gray-500" />
                      <span>Current guests: {selectedTable.guestCount}</span>
                    </div>
                  )}

                  {selectedTable.orderTotal && (
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-gray-500" />
                      <span>Current order: ${selectedTable.orderTotal.toFixed(2)}</span>
                    </div>
                  )}

                  {selectedTable.reservationTime && (
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>Reserved for: {selectedTable.reservationTime}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-4">
                  {selectedTable.status === "AVAILABLE" && (
                    <>
                      <Button className="w-full">Assign Table</Button>
                      <Button variant="outline" className="w-full">Make Reservation</Button>
                    </>
                  )}
                  {selectedTable.status === "OCCUPIED" && (
                    <>
                      <Button className="w-full">View Order</Button>
                      <Button variant="outline" className="w-full">Add Items</Button>
                      <Button variant="outline" className="w-full">Print Bill</Button>
                    </>
                  )}
                  {selectedTable.status === "RESERVED" && (
                    <>
                      <Button className="w-full">Check In</Button>
                      <Button variant="outline" className="w-full">Cancel Reservation</Button>
                    </>
                  )}
                  {selectedTable.status === "CLEANING" && (
                    <Button className="w-full">Mark as Available</Button>
                  )}
                </div>

                {selectedTable.status === "OCCUPIED" && (
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold mb-2">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" variant="outline">Transfer</Button>
                      <Button size="sm" variant="outline">Split</Button>
                      <Button size="sm" variant="outline">Merge</Button>
                      <Button size="sm" variant="outline">Clear</Button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Select a table to view details
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}