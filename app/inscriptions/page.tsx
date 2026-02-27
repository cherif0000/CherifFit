"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Check, Clock, Users, Dumbbell, Swords } from "lucide-react"

export default function InscriptionsPage() {
  const services = [
    {
      icon: Dumbbell,
      title: "Musculation",
      description: "Acces a plus de 100 machines et equipements",
    },
    {
      icon: Swords,
      title: "Boxe & Karate & Fitness",
      description: "Cours collectifs plusieurs fois par semaine",
    },
    {
      icon: Users,
      title: "Coaching Personnel",
      description: "Seances individuelles avec nos coachs certifies",
    },
    {
      icon: Clock,
      title: "Horaires Flexibles",
      description: "Ouvert de 7h a 23h, 7 jours sur 7",
    },
  ]

  return (
    <main className="min-h-screen bg-gray-950">
      <section className="relative overflow-hidden px-4 py-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/30 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto">
          <Link href="/">
            <Button variant="ghost" className="mb-6 text-red-400 hover:text-red-300 hover:bg-red-600/10">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Retour a l'accueil
            </Button>
          </Link>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Tarifs</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Choisissez la formule qui vous convient et commencez votre transformation des aujourd'hui
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
            {/* Pass Journalier */}
            <Card className="relative p-8 border-gray-800 bg-gray-900/50 hover:border-red-500/30 transition-all">
              <h3 className="text-2xl font-bold text-white mb-4">Pass Journalier</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-red-500">1 500</span>
                <span className="text-gray-400 text-lg ml-2">FCFA / jour</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Acces a tous les equipements</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Valide pour une journee</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white" size="lg">
                  S'inscrire Maintenant
                </Button>
              </Link>
            </Card>

            {/* Abonnement Mensuel - Popular */}
            <Card className="relative p-8 border-2 border-red-600 bg-gray-900/50 shadow-xl shadow-red-600/10 scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Le Plus Populaire
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Abonnement Mensuel</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-red-500">20 000</span>
                <span className="text-gray-400 text-lg ml-2">FCFA / mois</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Acces illimite</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Tous les equipements</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Cours de boxe inclus</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Cours de karate inclus</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Acces vestiaires et douches</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white" size="lg">
                  S'inscrire Maintenant
                </Button>
              </Link>
            </Card>

            {/* Abonnement Annuel */}
            <Card className="relative p-8 border-gray-800 bg-gray-900/50 hover:border-red-500/30 transition-all">
              <h3 className="text-2xl font-bold text-white mb-4">Abonnement Annuel</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-red-500">200 000</span>
                <span className="text-gray-400 text-lg ml-2">FCFA / an</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Acces illimite</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Tous les equipements</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Tous les cours inclus</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Suivi personnalise</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">2 mois offerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400">Programme nutrition</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white" size="lg">
                  S'inscrire Maintenant
                </Button>
              </Link>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Nos Services Inclus</h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <Card key={service.title} className="p-6 text-center border-gray-800 bg-gray-900/50 hover:shadow-lg hover:shadow-red-600/5 hover:border-red-500/30 transition-all">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-600/10 flex items-center justify-center">
                    <service.icon className="h-8 w-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 to-red-600 p-8 md:p-12 text-center text-white">
            <div className="absolute inset-0 bg-[url('/images/toph1.jpg')] bg-cover bg-center opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Pret a Commencer ?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto text-red-100/80">
                Venez nous rendre visite pour une visite gratuite de nos installations et rencontrer notre equipe.
                Premiere seance d'essai offerte !
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-semibold px-8">
                  Nous Contacter
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
