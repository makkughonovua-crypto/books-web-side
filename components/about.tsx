import { BookOpen, Users, Award, MapPin } from "lucide-react"

const stats = [
  { icon: BookOpen, value: "50,000+", label: "Книг в каталоге" },
  { icon: Users, value: "100,000+", label: "Довольных клиентов" },
  { icon: Award, value: "15+", label: "Лет на рынке" },
  { icon: MapPin, value: "50+", label: "Городов доставки" },
]

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6">
              О нашем книжном магазине
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                БукМаркет — это больше, чем просто книжный магазин. Мы — сообщество 
                любителей чтения, которые верят в силу слова и магию книг.
              </p>
              <p>
                С 2010 года мы помогаем нашим читателям находить книги, которые 
                меняют жизнь, вдохновляют на новые свершения и открывают 
                удивительные миры.
              </p>
              <p>
                Наша команда тщательно отбирает каждое издание, работает напрямую 
                с лучшими издательствами и гарантирует качество каждой книги.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center p-3 bg-accent/10 rounded-full mb-4">
                  <stat.icon className="h-5 w-5 text-accent" />
                </div>
                <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
