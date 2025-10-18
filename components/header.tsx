"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl">🤖💰</div>
            <span className="text-xl font-bold">
              Budget<span className="text-primary">Buddy</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#why" className="text-sm font-medium hover:text-primary transition-colors">
              Why Us
            </a>
            <a href="#how" className="text-sm font-medium hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </a>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Download
            </Button>
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <a href="#why" className="text-sm font-medium hover:text-primary transition-colors">
              Why Us
            </a>
            <a href="#how" className="text-sm font-medium hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </a>
            <Button size="sm" className="bg-primary hover:bg-primary/90 w-full">
              Download
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
