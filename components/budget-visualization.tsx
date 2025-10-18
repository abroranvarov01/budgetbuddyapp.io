"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

export function BudgetVisualization() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Budget <span className="text-primary">Visualization</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Interactive financial management dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Monthly Expenses</span>
                  <span className="text-2xl font-bold text-primary">$1,245</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>🍔 Food & Restaurants</span>
                      <span className="font-semibold">$345</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "35%" }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>🚗 Transportation</span>
                      <span className="font-semibold">$225</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-secondary rounded-full" style={{ width: "25%" }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>🏠 Housing</span>
                      <span className="font-semibold">$415</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-chart-3 rounded-full" style={{ width: "40%" }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>🎮 Entertainment</span>
                      <span className="font-semibold">$260</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-chart-4 rounded-full" style={{ width: "28%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-90">Potential Savings</p>
                    <p className="text-3xl font-bold">+15%</p>
                  </div>
                  <Button className="bg-white text-primary hover:bg-white/90">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Save Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
            <img
              src="/mobile-app-budget-interface-with-pie-chart.jpg"
              alt="Budget App Interface"
              className="relative rounded-3xl shadow-2xl mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
