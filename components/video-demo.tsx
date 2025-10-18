import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function VideoDemo() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Video <span className="text-primary">Demo</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">1 minute with BudgetBuddy</p>
        </div>

        <div className="relative group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all" />
          <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl overflow-hidden flex items-center justify-center">
            <img
              src="/budget-app-video-preview-with-play-button.jpg"
              alt="Video Demo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                size="lg"
                className="w-20 h-20 rounded-full bg-white hover:bg-white/90 text-primary shadow-2xl group-hover:scale-110 transition-transform"
              >
                <Play className="w-8 h-8 fill-current" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
