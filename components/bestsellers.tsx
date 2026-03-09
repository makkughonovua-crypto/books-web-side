import { BookCard } from "./book-card"

const books = [
  {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    price: 589,
    oldPrice: 750,
    rating: 4.9,
    reviews: 2456,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    badge: "Бестселлер",
  },
  {
    title: "1984",
    author: "Джордж Оруэлл",
    price: 420,
    rating: 4.8,
    reviews: 1890,
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=600&fit=crop",
  },
  {
    title: "Преступление и наказание",
    author: "Фёдор Достоевский",
    price: 490,
    oldPrice: 620,
    rating: 4.7,
    reviews: 3210,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    badge: "-20%",
  },
  {
    title: "Война и мир",
    author: "Лев Толстой",
    price: 890,
    rating: 4.9,
    reviews: 4567,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
  },
  {
    title: "Гарри Поттер и философский камень",
    author: "Дж. К. Роулинг",
    price: 650,
    rating: 4.9,
    reviews: 8920,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    badge: "Топ продаж",
  },
  {
    title: "Маленький принц",
    author: "Антуан де Сент-Экзюпери",
    price: 380,
    rating: 4.8,
    reviews: 5670,
    image: "https://images.unsplash.com/photo-1629992101753-56d196c8aabb?w=400&h=600&fit=crop",
  },
  {
    title: "Атомные привычки",
    author: "Джеймс Клир",
    price: 720,
    oldPrice: 890,
    rating: 4.7,
    reviews: 2340,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    badge: "Новинка",
  },
  {
    title: "Анна Каренина",
    author: "Лев Толстой",
    price: 560,
    rating: 4.6,
    reviews: 1890,
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
  },
]

export function Bestsellers() {
  return (
    <section id="bestsellers" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Бестселлеры
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Самые популярные книги, которые выбирают наши читатели
            </p>
          </div>
          <button className="text-accent hover:text-accent/80 font-medium text-sm flex items-center gap-1 self-start sm:self-auto">
            Смотреть все
            <span aria-hidden>→</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {books.map((book) => (
            <BookCard key={book.title} {...book} />
          ))}
        </div>
      </div>
    </section>
  )
}
