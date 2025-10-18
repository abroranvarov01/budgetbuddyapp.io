import { Card, CardContent } from "@/components/ui/card"
import { Layers, Bell, PiggyBank as Piggy, Users, Calendar } from "lucide-react"

const features = [
  {
    icon: Layers,
    title: "Automatic Expense Distribution",
    description: "AI analyzes every purchase and sorts by category",
  },
  {
    icon: Bell,
    title: "Bill Reminders",
    description: "Never forget to pay utilities and subscriptions",
  },
  {
    icon: Piggy,
    title: "Goals and Savings",
    description: "Create financial goals and track progress",
  },
  {
    icon: Users,
    title: "Shared Budget with Family",
    description: "Manage family finances together",
  },
  {
    icon: Calendar,
    title: "Weekly Analysis Mode",
    description: "Detailed expense statistics for any period",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            App <span className="text-primary">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Everything you need for complete financial control
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-xl hover:scale-105 transition-all duration-300">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
                <div className="text-2xl">🤖</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
