import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["Basic features", "Up to 3 categories", "Monthly statistics", "Mobile app"],
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$8",
    period: "per month",
    features: ["All Free features", "AI savings tips", "Shared budget", "Unlimited categories", "Priority support"],
    highlighted: true,
  },
  {
    name: "Family",
    price: "$13",
    period: "per month",
    features: [
      "All Premium features",
      "Up to 5 users",
      "Family shared goals",
      "Detailed analytics",
      "Personal manager",
    ],
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Pricing and <span className="text-primary">Plans</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Choose the right plan for your finances
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative hover:shadow-2xl transition-all ${
                plan.highlighted ? "border-primary border-2 shadow-xl scale-105" : "hover:scale-105"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-4">{plan.name}</CardTitle>
                
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-secondary hover:bg-secondary/90 text-foreground"
                  }`}
                  size="lg"
                >
                  Choose Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
