import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground text-balance">
              Откройте мир <span className="text-accent">литературы</span> вместе с нами
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Тысячи книг на любой вкус: от классики до современных бестселлеров. 
              Найдите свою идеальную книгу в нашем каталоге с быстрой доставкой по всей России.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Перейти в каталог
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Бестселлеры
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">50k+</p>
                <p className="text-sm text-muted-foreground">Книг в каталоге</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">100k+</p>
                <p className="text-sm text-muted-foreground">Довольных клиентов</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">24/7</p>
                <p className="text-sm text-muted-foreground">Поддержка</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square relative">
              <div className="absolute inset-0 bg-accent/10 rounded-full" />
              <div className="absolute inset-4 bg-accent/5 rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 p-8">
                  <BookCard 
                    title="Мастер и Маргарита"
                    author="М. Булгаков"
                    rotation="-rotate-6"
                  />
                  <BookCard 
                    title="Преступление и наказание"
                    author="Ф. Достоевский"
                    rotation="rotate-3"
                    className="mt-8"
                  />
                  <BookCard 
                    title="Война и мир"
                    author="Л. Толстой"
                    rotation="rotate-6"
                  />
                  <BookCard 
                    title="Анна Каренина"
                    author="Л. Толстой"
                    rotation="-rotate-3"
                    className="mt-8"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BookCard({ 
  title, 
  author, 
  rotation = "", 
  className = "" 
}: { 
  title: string
  author: string
  rotation?: string
  className?: string 
}) {
  return (
    <div className={`bg-card shadow-lg rounded-lg p-4 ${rotation} ${className} hover:scale-105 transition-transform cursor-pointer border border-border`}>
      <div className="aspect-[3/4] bg-accent/20 rounded mb-3" />
      <h4 className="font-serif text-sm font-semibold text-foreground line-clamp-1">{title}</h4>
      <p className="text-xs text-muted-foreground">{author}</p>
    </div>
  )
}
