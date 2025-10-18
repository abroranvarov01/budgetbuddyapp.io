import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Smartphone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto max-w-4xl text-center">
        <div className="space-y-8">
          <div className="text-6xl animate-float">🤖💚</div>
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Start controlling your finances <span className="text-primary">today</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
            Join thousands of users who already manage their budget with a smile
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <Input type="email" placeholder="Your email" className="h-12" />
            <Button size="lg" className="bg-primary hover:bg-primary/90 whitespace-nowrap">
              Get Access
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Smartphone className="w-5 h-5" />
              App Store
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Smartphone className="w-5 h-5" />
              Google Play
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
