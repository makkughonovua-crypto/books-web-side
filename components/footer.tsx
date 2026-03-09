import Link from "next/link"
import { BookOpen } from "lucide-react"

const navigation = {
  shop: [
    { name: "Все книги", href: "#" },
    { name: "Бестселлеры", href: "#" },
    { name: "Новинки", href: "#" },
    { name: "Акции", href: "#" },
    { name: "Подарочные сертификаты", href: "#" },
  ],
  categories: [
    { name: "Художественная литература", href: "#" },
    { name: "Детские книги", href: "#" },
    { name: "Учебная литература", href: "#" },
    { name: "Саморазвитие", href: "#" },
    { name: "Иностранная литература", href: "#" },
  ],
  company: [
    { name: "О нас", href: "#" },
    { name: "Контакты", href: "#" },
    { name: "Вакансии", href: "#" },
    { name: "Блог", href: "#" },
  ],
  support: [
    { name: "Доставка", href: "#" },
    { name: "Оплата", href: "#" },
    { name: "Возврат", href: "#" },
    { name: "FAQ", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <BookOpen className="h-8 w-8" />
              <span className="font-serif text-xl font-bold">БукМаркет</span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Книжный интернет-магазин с самым большим выбором книг по лучшим ценам.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Магазин</h3>
            <ul className="space-y-2">
              {navigation.shop.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Категории</h3>
            <ul className="space-y-2">
              {navigation.categories.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Компания</h3>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Помощь</h3>
            <ul className="space-y-2">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/70">
              © 2026 БукМаркет. Все права защищены.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Политика конфиденциальности
              </Link>
              <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
