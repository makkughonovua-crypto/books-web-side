import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { Bestsellers } from "@/components/bestsellers"
import { Features } from "@/components/features"
import { NewArrivals } from "@/components/new-arrivals"
import { About } from "@/components/about"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <Bestsellers />
        <Features />
        <NewArrivals />
        <About />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
