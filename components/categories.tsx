import { BookOpen, Heart, Lightbulb, GraduationCap, Baby, Globe } from "lucide-react"

const categories = [
  {
    name: "Художественная литература",
    icon: BookOpen,
    count: 15420,
    color: "bg-accent/10 text-accent",
  },
  {
    name: "Романы",
    icon: Heart,
    count: 8340,
    color: "bg-rose-100 text-rose-600",
  },
  {
    name: "Саморазвитие",
    icon: Lightbulb,
    count: 4560,
    color: "bg-amber-100 text-amber-600",
  },
  {
    name: "Учебная литература",
    icon: GraduationCap,
    count: 12890,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Детские книги",
    icon: Baby,
    count: 6780,
    color: "bg-green-100 text-green-600",
  },
  {
    name: "Иностранная литература",
    icon: Globe,
    count: 9230,
    color: "bg-indigo-100 text-indigo-600",
  },
]

export function Categories() {
  return (
    <section id="catalog" className="py-16 md:py-24 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Категории книг
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Выберите интересующую вас категорию и найдите книгу своей мечты
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              className="group flex flex-col items-center p-6 bg-card rounded-xl border border-border hover:border-accent hover:shadow-lg transition-all cursor-pointer"
            >
              <div className={`p-3 rounded-full ${category.color} mb-4 group-hover:scale-110 transition-transform`}>
                <category.icon className="h-6 w-6" />
              </div>
              <h3 className="font-medium text-sm text-foreground text-center mb-1">
                {category.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {category.count.toLocaleString()} книг
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
