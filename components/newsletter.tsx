"use client"

import { useState } from "react"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <div className="mx-auto max-w-2xl">
            <div className="inline-flex items-center justify-center p-3 bg-accent/10 rounded-full mb-6">
              <Mail className="h-6 w-6 text-accent" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Подпишитесь на новости
            </h2>
            <p className="text-muted-foreground mb-8">
              Получайте информацию о новинках, скидках и специальных предложениях первыми. 
              Только полезный контент, без спама.
            </p>
            {isSubscribed ? (
              <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg">
                Спасибо за подписку! Мы отправим вам письмо с подтверждением.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Ваш email адрес"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Подписаться
                </Button>
              </form>
            )}
            <p className="text-xs text-muted-foreground mt-4">
              Нажимая «Подписаться», вы соглашаетесь с политикой конфиденциальности
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
