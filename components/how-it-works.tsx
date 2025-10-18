import { CreditCard, TrendingDown, Target } from "lucide-react"

const steps = [
  {
    icon: CreditCard,
    number: "01",
    title: "Connect Your Card",
    description: "Secure bank synchronization in just a few clicks",
  },
  {
    icon: TrendingDown,
    number: "02",
    title: "Track Expenses",
    description: "Everything is automatically categorized",
  },
  {
    icon: Target,
    number: "03",
    title: "Plan and Save",
    description: "Set goals and get personalized advice",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Three simple steps to financial freedom
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-primary to-secondary -translate-x-1/2 z-0" />
              )}
              <div className="relative z-10 text-center space-y-4">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center shadow-lg">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-6xl font-bold text-primary/20">{step.number}</div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
