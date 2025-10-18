import { Check, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  { name: "Automatic allocation", budgetBuddy: true, competitors: false },
  { name: "Goals and advice", budgetBuddy: true, competitors: "partial" },
  { name: "Shared budget", budgetBuddy: true, competitors: false },
  { name: "Beautiful design", budgetBuddy: true, competitors: false },
  { name: "AI expense analysis", budgetBuddy: true, competitors: false },
]

export function Comparison() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Compare with <span className="text-primary">others</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Why BudgetBuddy is better than competitors
          </p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="col-span-1" />
              <CardTitle className="text-primary">BudgetBuddy</CardTitle>
              <CardTitle className="text-muted-foreground">Competitors</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="grid grid-cols-3 gap-4 items-center py-3 border-b last:border-0">
                  <div className="font-medium">{feature.name}</div>
                  <div className="flex justify-center">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    {feature.competitors === true ? (
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Check className="w-5 h-5 text-primary" />
                      </div>
                    ) : feature.competitors === "partial" ? (
                      <span className="text-sm text-muted-foreground">partially</span>
                    ) : (
                      <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                        <X className="w-5 h-5 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
