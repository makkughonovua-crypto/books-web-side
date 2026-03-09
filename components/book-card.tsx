"use client"

import { useState } from "react"
import { Star, ShoppingCart, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface BookCardProps {
  title: string
  author: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
}

export function BookCard({
  title,
  author,
  price,
  oldPrice,
  rating,
  reviews,
  image,
  badge,
}: BookCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all">
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span className="absolute top-3 left-3 px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded">
            {badge}
          </span>
        )}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur rounded-full hover:bg-card transition-colors"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              isLiked ? "fill-rose-500 text-rose-500" : "text-muted-foreground"
            )}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "h-3.5 w-3.5",
                i < Math.floor(rating)
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted"
              )}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({reviews})</span>
        </div>
        <h3 className="font-serif font-semibold text-foreground line-clamp-2 mb-1 group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{author}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground">{price} ₽</span>
            {oldPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {oldPrice} ₽
              </span>
            )}
          </div>
          <Button size="sm" variant="outline" className="h-8 w-8 p-0">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
