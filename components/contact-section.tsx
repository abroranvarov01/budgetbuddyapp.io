import { Card, CardContent } from "@/components/ui/card"
import { Mail, MessageCircle, HelpCircle } from "lucide-react"

const contacts = [
  {
    icon: Mail,
    title: "Email",
    value: "support@budgetbuddy.io",
    link: "mailto:support@budgetbuddy.io",
  },
  {
    icon: MessageCircle,
    title: "Telegram",
    value: "@budgetbuddy_support",
    link: "#",
  },
  {
    icon: HelpCircle,
    title: "FAQ",
    value: "Часто задаваемые вопросы",
    link: "#",
  },
]

export function ContactSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Контакты</h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            Мы всегда на связи и готовы помочь
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contacts.map((contact, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow">
              <CardContent className="pt-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center">
                  <contact.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{contact.title}</h3>
                <a href={contact.link} className="text-sm text-primary hover:underline block">
                  {contact.value}
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
