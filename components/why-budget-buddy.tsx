import { Card, CardContent } from "@/components/ui/card"
import { Calculator, Lightbulb, Lock, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Calculator,
    title: "Automatic Expense Analysis",
    description: "All expenses are automatically categorized",
  },
  {
    icon: Lightbulb,
    title: "Smart Savings Tips",
    description: "Personalized recommendations based on your habits",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description: "Bank-grade encryption and complete confidentiality",
  },
  {
    icon: BarChart3,
    title: "Visual Charts and Statistics",
    description: "Clear diagrams instead of boring tables",
  },
]

export function WhyBudgetBuddy() {
  return (
    <section id="why" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Why <span className="text-primary">BudgetBuddy</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Financial control made easier and more enjoyable
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2 hover:border-primary/50"
            >
              <CardContent className="pt-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
