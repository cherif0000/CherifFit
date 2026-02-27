"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Minus, Plus, ShoppingCart, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/contexts/store-context"
import { products } from "@/lib/products"
import { CheckoutModal } from "@/components/checkout-modal"

export default function ProductPage() {
  const params = useParams()
  const id = params.id as string
  const { addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [showCheckout, setShowCheckout] = useState(false)

  const product = products.find((p) => p.id === Number.parseInt(id))

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl text-muted-foreground">Produit non trouvé</p>
      </div>
    )
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
  }

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setShowCheckout(true)
  }

  return (
    <main className="min-h-screen bg-gray-950">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/boutique"
          className="mb-6 inline-flex items-center text-gray-400 hover:text-red-400 transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour a la boutique
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-800 shadow-lg">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </div>

          <div className="flex flex-col">
            <h1 className="text-3xl font-bold text-white md:text-4xl">{product.name}</h1>
            <p className="mt-4 text-lg text-gray-400">{product.description}</p>
            <p className="mt-6 text-4xl font-bold text-red-500">{formatPrice(product.price)}</p>

            <div className="mt-8 rounded-lg bg-red-600/10 p-6 border border-red-500/20">
              <h2 className="text-xl font-bold text-white mb-3">Description detaillee</h2>
              <p className="text-gray-400 leading-relaxed">{product.fullDescription}</p>
            </div>

            <div className="mt-8">
              <label className="mb-2 block text-sm font-medium text-gray-300">Quantite</label>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="border-gray-700 bg-transparent text-white hover:bg-gray-800"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center text-xl font-semibold text-white">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="border-gray-700 bg-transparent text-white hover:bg-gray-800"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6 text-lg font-semibold text-white">
              Total: <span className="text-red-500">{formatPrice(product.price * quantity)}</span>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="flex-1 bg-red-600 text-white hover:bg-red-700" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ajouter au panier
              </Button>
              <Button className="flex-1 bg-green-600 text-white hover:bg-green-700" onClick={handleBuyNow}>
                <Zap className="mr-2 h-5 w-5" />
                Acheter maintenant
              </Button>
            </div>
          </div>
        </div>
      </div>

      <CheckoutModal isOpen={showCheckout} onClose={() => setShowCheckout(false)} />
    </main>
  )
}
