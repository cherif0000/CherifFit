"use client"

import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gray-950 py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/30 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto text-center">
          <h1 className="text-4xl font-bold text-white md:text-5xl mb-4">Contactez-nous</h1>
          <p className="text-xl text-gray-400">Nous sommes la pour vous aider a atteindre vos objectifs</p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            <Card className="border-gray-800 bg-gray-900/50 hover:shadow-lg hover:shadow-red-600/5 transition-all hover:border-red-500/30">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 mb-4">
                  <Phone className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">Telephone</h3>
                <a href="tel:+221709465202" className="text-red-400 hover:text-red-300 font-medium">
                  +221 70 946 52 02
                </a>
              </CardContent>
            </Card>

            <Card className="border-gray-800 bg-gray-900/50 hover:shadow-lg hover:shadow-red-600/5 transition-all hover:border-red-500/30">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 mb-4">
                  <Mail className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">Email</h3>
                <a
                  href="mailto:contact@cheriffit.com"
                  className="text-red-400 hover:text-red-300 font-medium break-all"
                >
                  cheriffit@gmail.com
                </a>
              </CardContent>
            </Card>

            <Card className="border-gray-800 bg-gray-900/50 hover:shadow-lg hover:shadow-red-600/5 transition-all hover:border-red-500/30">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 mb-4">
                  <MapPin className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">Adresse</h3>
                <p className="text-gray-400">
                  Dakar
                  <br />
                  Mermoz
                </p>
              </CardContent>
            </Card>

            <Card className="border-gray-800 bg-gray-900/50 hover:shadow-lg hover:shadow-red-600/5 transition-all hover:border-red-500/30">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 mb-4">
                  <Clock className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">Horaires</h3>
                <p className="text-gray-400">
                  Lun - Ven: 6h - 23h
                  <br />
                  Sam - Dim: 8h - 22h
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="mt-12 border-gray-800 bg-gray-900/50">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">Envoyez-nous un message</h2>
              <form className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-gray-500"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-gray-500"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent placeholder:text-gray-500"
                    placeholder="Comment pouvons-nous vous aider?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-700 bg-gray-800 text-white rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none placeholder:text-gray-500"
                    placeholder="Votre message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
                >
                  Envoyer le message
                </button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
