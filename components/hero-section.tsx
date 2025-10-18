import { Button } from "@/components/ui/button"
import { Smartphone, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 text-6xl opacity-20 animate-coin-fall"
          style={{ animationDelay: "0.5s" }}
        >
          💰
        </div>
        <div
          className="absolute top-1/3 right-1/4 text-5xl opacity-20 animate-coin-fall"
          style={{ animationDelay: "1s" }}
        >
          💸
        </div>
        <div
          className="absolute bottom-1/3 left-1/4 text-4xl opacity-20 animate-coin-fall"
          style={{ animationDelay: "1.5s" }}
        >
          🪙
        </div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
            The Smart Way to Manage Your <span className="text-primary">Budget</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            BudgetBuddy helps you plan, save, and understand where your money goes — simply and with a smile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 gap-2">
              <Smartphone className="w-5 h-5" />
              Download App
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 gap-2 bg-transparent">
              <Play className="w-5 h-5" />
              Try Demo
            </Button>
          </div>

          <div className="pt-12">
            <img
              src="/modern-budget-app-dashboard-with-charts-and-catego.jpg"
              alt="BudgetBuddy App Dashboard"
              className="rounded-2xl shadow-2xl mx-auto max-w-4xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
