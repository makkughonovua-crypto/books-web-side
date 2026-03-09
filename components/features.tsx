import { Truck, Shield, CreditCard, Headphones } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Быстрая доставка",
    description: "Доставим ваш заказ в течение 1-3 дней по всей России",
  },
  {
    icon: Shield,
    title: "Гарантия качества",
    description: "Только оригинальные издания от проверенных издательств",
  },
  {
    icon: CreditCard,
    title: "Удобная оплата",
    description: "Оплачивайте заказы картой, наличными или в рассрочку",
  },
  {
    icon: Headphones,
    title: "Поддержка 24/7",
    description: "Наши консультанты всегда готовы помочь вам с выбором",
  },
]

export function Features() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary-foreground/10 rounded-full mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-primary-foreground/80 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
