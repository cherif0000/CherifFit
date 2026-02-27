"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/contexts/store-context"
import { CheckoutModal } from "@/components/checkout-modal"

export default function CartPage() {
  const { state, removeFromCart, updateQuantity, cartTotal } = useStore()
  const [showCheckout, setShowCheckout] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
  }

  if (state.cart.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto flex flex-col items-center justify-center px-4 py-16">
          <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <h1 className="mt-6 text-2xl font-bold text-foreground">Votre panier est vide</h1>
          <p className="mt-2 text-muted-foreground">Découvrez nos produits et commencez vos achats</p>
          <Link href="/boutique">
            <Button className="mt-6 bg-red-600 text-white hover:bg-red-700">Voir les produits</Button>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link href="/" className="mb-6 inline-flex items-center text-muted-foreground hover:text-red-600">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Continuer les achats
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground">Mon Panier</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {state.cart.map((item) => (
                <div key={item.id} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-muted-foreground hover:text-red-600"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center font-medium text-foreground">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <p className="font-semibold text-red-600">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
              <h2 className="text-xl font-bold text-foreground">Résumé de la commande</h2>

              <div className="mt-4 space-y-2">
                {state.cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-muted-foreground">
                    <span>
                      {item.name} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-border pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-foreground">Total</span>
                  <span className="text-red-600">{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <Button
                className="mt-6 w-full bg-green-600 text-white hover:bg-green-700"
                onClick={() => setShowCheckout(true)}
              >
                Passer la commande
              </Button>
            </div>
          </div>
        </div>
      </div>

      <CheckoutModal isOpen={showCheckout} onClose={() => setShowCheckout(false)} />
    </main>
  )
}
