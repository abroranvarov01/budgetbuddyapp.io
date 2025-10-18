"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Oleg",
    age: 29,
    text: "I used to be afraid to look at my account. Now I can't live without BudgetBuddy!",
    avatar: "👨‍💼",
    rating: 5,
  },
  {
    name: "Maria",
    age: 34,
    text: "I finally understand where my money goes. This app changed my life!",
    avatar: "👩‍💻",
    rating: 5,
  },
  {
    name: "Dmitry",
    age: 41,
    text: "Shared budget with my wife is a game-changer. I recommend it to everyone!",
    avatar: "👨‍🔬",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            User <span className="text-primary">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Thousands of people already control their finances
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow">
              <CardContent className="pt-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-lg leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3 pt-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.age} years old</p>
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
