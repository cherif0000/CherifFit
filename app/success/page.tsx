"use client"

import Link from "next/link"
import { CheckCircle, Home, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import Confetti from "react-confetti"
import { useEffect, useState } from "react"

export default function SuccessPage() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    const timer = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
          colors={["#dc2626", "#16a34a", "#eab308", "#3b82f6"]}
        />
      )}

      <div className="container mx-auto flex flex-col items-center justify-center px-4 py-16">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-green-600/30" />
          <CheckCircle className="relative h-24 w-24 text-green-600" />
        </div>

        <h1 className="mt-8 text-center text-4xl font-bold text-foreground">Félicitations !</h1>
        <p className="mt-4 max-w-md text-center text-lg text-muted-foreground">
          Votre commande a été passée avec succès. Nous vous contacterons bientôt pour la confirmation de livraison.
        </p>

        <div className="mt-8 rounded-lg border border-green-600/30 bg-green-600/10 p-6 text-center">
          <p className="text-green-700">Un email de confirmation a été envoyé au manager de la boutique.</p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/">
            <Button className="bg-red-600 text-white hover:bg-red-700">
              <Home className="mr-2 h-5 w-5" />
              Retour à l&apos;accueil
            </Button>
          </Link>
          <Link href="/">
            <Button
              variant="outline"
              className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white bg-transparent"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Continuer les achats
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
