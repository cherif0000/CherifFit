"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useStore } from "@/contexts/store-context"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const router = useRouter()
  const { state, clearCart, cartTotal } = useStore()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    citeAvion: "",
    phone: "",
  })

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: formData,
          cart: state.cart,
          storeSettings: state.storeSettings,
        }),
      })

      if (response.ok) {
        clearCart()
        onClose()
        router.push("/success")
      } else {
        alert("Erreur lors de la commande. Veuillez réessayer.")
      }
    } catch (error) {
      alert("Erreur de connexion. Veuillez réessayer.")
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-lg bg-card p-6 shadow-xl">
        <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
          <X className="h-5 w-5" />
        </button>

        <h2 className="mb-6 text-2xl font-bold text-foreground">Finaliser la commande</h2>

        <div className="mb-6 rounded-lg bg-muted p-4">
          <p className="text-sm text-muted-foreground">Total de la commande</p>
          <p className="text-2xl font-bold text-red-600">{formatPrice(cartTotal)}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="fullName" className="text-foreground">
              Nom complet
            </Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
              className="mt-1"
              placeholder="Votre nom complet"
            />
          </div>

          <div>
            <Label htmlFor="citeAvion" className="text-foreground">
              Cité / Quartier
            </Label>
            <Input
              id="citeAvion"
              value={formData.citeAvion}
              onChange={(e) => setFormData({ ...formData, citeAvion: e.target.value })}
              required
              className="mt-1"
              placeholder="Votre adresse de livraison"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-foreground">
              Téléphone
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="mt-1"
              placeholder="Votre numéro de téléphone"
            />
          </div>

          <Button type="submit" className="w-full bg-green-600 text-white hover:bg-green-700" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Traitement...
              </>
            ) : (
              "Confirmer la commande"
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}
