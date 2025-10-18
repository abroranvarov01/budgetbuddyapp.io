import { HeroSection } from "@/components/hero-section"
import { WhyBudgetBuddy } from "@/components/why-budget-buddy"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { BudgetVisualization } from "@/components/budget-visualization"
import { Testimonials } from "@/components/testimonials"
import { Comparison } from "@/components/comparison"
import { VideoDemo } from "@/components/video-demo"
import { Pricing } from "@/components/pricing"
import { CTASection } from "@/components/cta-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { CookieBanner } from "@/components/cookie-banner"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <WhyBudgetBuddy />
      <HowItWorks />
      <Features />
      <BudgetVisualization />
      <Testimonials />
      <Comparison />
      <VideoDemo />
      <Pricing />
      <CTASection />
      <ContactSection />
      <Footer />
      <CookieBanner />
    </main>
  )
}
