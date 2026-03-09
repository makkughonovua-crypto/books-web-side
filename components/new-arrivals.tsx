import { BookCard } from "./book-card"

const newBooks = [
  {
    title: "Думай и богатей",
    author: "Наполеон Хилл",
    price: 520,
    rating: 4.6,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    badge: "Новинка",
  },
  {
    title: "Богатый папа, бедный папа",
    author: "Роберт Кийосаки",
    price: 680,
    oldPrice: 850,
    rating: 4.7,
    reviews: 3450,
    image: "https://images.unsplash.com/photo-1509266272358-7701da638078?w=400&h=600&fit=crop",
    badge: "-20%",
  },
  {
    title: "Тонкое искусство пофигизма",
    author: "Марк Мэнсон",
    price: 490,
    rating: 4.5,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    badge: "Новинка",
  },
  {
    title: "7 навыков высокоэффективных людей",
    author: "Стивен Кови",
    price: 750,
    rating: 4.8,
    reviews: 4230,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop",
  },
]

export function NewArrivals() {
  return (
    <section id="new" className="py-16 md:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Новинки
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Недавно поступившие книги, которые стоит прочитать
            </p>
          </div>
          <button className="text-accent hover:text-accent/80 font-medium text-sm flex items-center gap-1 self-start sm:self-auto">
            Смотреть все
            <span aria-hidden>→</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newBooks.map((book) => (
            <BookCard key={book.title} {...book} />
          ))}
        </div>
      </div>
    </section>
  )
}
