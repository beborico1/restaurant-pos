import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ShoppingCart, 
  UtensilsCrossed, 
  Users, 
  BarChart3, 
  CreditCard, 
  Grid3x3,
  ArrowRight
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Restaurant POS System
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Modern, fast, and intuitive point of sale for restaurants
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Go to Dashboard
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pos">
              <Button size="lg" variant="outline" className="gap-2">
                <CreditCard className="h-5 w-5" />
                Open POS Terminal
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          <Link href="/pos">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <CreditCard className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle>POS Terminal</CardTitle>
                <CardDescription>
                  Quick order entry and payment processing
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/orders">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <ShoppingCart className="h-10 w-10 text-green-600 mb-2" />
                <CardTitle>Orders</CardTitle>
                <CardDescription>
                  Manage and track all restaurant orders
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/tables">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <Grid3x3 className="h-10 w-10 text-purple-600 mb-2" />
                <CardTitle>Tables</CardTitle>
                <CardDescription>
                  Visual floor plan and table management
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/menu">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <UtensilsCrossed className="h-10 w-10 text-orange-600 mb-2" />
                <CardTitle>Menu</CardTitle>
                <CardDescription>
                  Manage menu items and categories
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Analytics</CardTitle>
                <CardDescription>
                  Real-time insights and reporting
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/dashboard">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <Users className="h-10 w-10 text-teal-600 mb-2" />
                <CardTitle>Staff</CardTitle>
                <CardDescription>
                  Employee management and scheduling
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}