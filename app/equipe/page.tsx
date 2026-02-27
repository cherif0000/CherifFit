"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Dumbbell, Trophy, Star, ChevronRight } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const coaches = [
  {
    name: "Mamadou Diallo",
    role: "Coach Musculation & Fitness",
    image: "/images/coach-1.jpg",
    specialties: ["Musculation", "Prise de masse", "Perte de poids", "Fitness"],
    description:
      "Avec plus de 8 ans d'experience dans le coaching sportif, Mamadou est specialise dans la transformation physique. Diplome en sciences du sport, il accompagne chaque membre avec un programme sur mesure adapte a ses objectifs. Sa methode combine force, endurance et nutrition pour des resultats durables.",
    certifications: ["Diplome STAPS", "Certification CrossFit Level 2", "Nutrition Sportive"],
  },
  {
    name: "Ibrahima Sow",
    role: "Coach Boxe & Karate",
    image: "/images/coach-2.jpg",
    specialties: ["Boxe anglaise", "Karate", "Self-defense", "Cardio-boxing"],
    description:
      "Champion regional de boxe et ceinture noire de karate, Ibrahima transmet sa passion des arts martiaux avec rigueur et bienveillance. Ses cours allient technique, discipline et plaisir. Que vous soyez debutant ou confirme, il saura vous pousser a vous depasser tout en respectant votre rythme.",
    certifications: ["Ceinture noire 3e dan Karate", "Champion Regional Boxe", "Brevet d'Etat"],
  },
]

const owner = {
  name: "Cherif Abdallah",
  role: "Fondateur & Proprietaire",
  image: "/images/coach-1.jpg",
  description:
    "Passionne de sport depuis toujours, Cherif a fonde CherifFit avec une vision claire : creer la meilleure salle de sport de Dakar, accessible a tous. Ancien athlete, il a investi dans des equipements de pointe et recrute les meilleurs coachs pour offrir une experience fitness unique. Sous sa direction, CherifFit est devenue une reference dans le monde du fitness a Dakar, avec plus de 500 membres actifs et une communaute soudee.",
  achievements: [
    "Fondateur de CherifFit en 2020",
    "Plus de 500 membres actifs",
    "3 etages d'equipements",
    "Partenaire des federations sportives",
  ],
}

export default function EquipePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [coachesVisible, setCoachesVisible] = useState(false)
  const [ownerVisible, setOwnerVisible] = useState(false)
  const coachesRef = useRef<HTMLDivElement>(null)
  const ownerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setCoachesVisible(true)
      },
      { threshold: 0.15 }
    )
    if (coachesRef.current) observer.observe(coachesRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOwnerVisible(true)
      },
      { threshold: 0.15 }
    )
    if (ownerRef.current) observer.observe(ownerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-gray-950">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gray-950 px-4 pb-8 pt-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/30 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-6 text-red-400 hover:bg-red-600/10 hover:text-red-300"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Retour a l'accueil
            </Button>
          </Link>

          <div
            className={`text-center transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <span className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-600/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-red-400">
              Notre equipe
            </span>
            <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">
              Les <span className="text-red-500">visages</span> de CherifFit
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
              Des professionnels passionnes, devoues a votre reussite. Decouvrez ceux qui font de CherifFit
              un lieu d'excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Coaches Section */}
      <section className="px-4 py-16" ref={coachesRef}>
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Nos <span className="text-red-500">Coachs</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-red-600" />
          </div>

          <div className="flex flex-col gap-16">
            {coaches.map((coach, index) => (
              <div
                key={index}
                className={`group overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm transition-all duration-700 hover:border-red-500/30 ${
                  coachesVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className={`grid items-stretch gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  {/* Image side */}
                  <div className={`relative h-[400px] overflow-hidden lg:h-auto lg:min-h-[500px] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Image
                      src={coach.image}
                      alt={coach.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-gray-900/30" />
                    <div className="absolute bottom-6 left-6 lg:hidden">
                      <h3 className="text-3xl font-bold text-white">{coach.name}</h3>
                      <p className="text-red-400">{coach.role}</p>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className={`flex flex-col justify-center p-8 lg:p-12 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="hidden lg:block">
                      <h3 className="text-4xl font-bold text-white">{coach.name}</h3>
                      <p className="mt-1 text-lg font-medium text-red-400">{coach.role}</p>
                    </div>

                    <p className="mt-6 text-lg leading-relaxed text-gray-400">{coach.description}</p>

                    <div className="mt-6">
                      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                        Specialites
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {coach.specialties.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-red-500/20 bg-red-600/10 px-4 py-1.5 text-sm text-red-400"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6">
                      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                        Certifications
                      </h4>
                      <div className="flex flex-col gap-2">
                        {coach.certifications.map((c) => (
                          <div key={c} className="flex items-center gap-2 text-gray-400">
                            <Trophy className="h-4 w-4 flex-shrink-0 text-red-500" />
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="px-4 py-24" ref={ownerRef}>
        <div className="container mx-auto">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Le <span className="text-red-500">Fondateur</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-red-600" />
          </div>

          <div
            className={`overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 backdrop-blur-sm transition-all duration-700 ${
              ownerVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
            }`}
          >
            <div className="grid items-center gap-0 lg:grid-cols-5">
              {/* Image */}
              <div className="relative h-[450px] overflow-hidden lg:col-span-2 lg:h-full lg:min-h-[600px]">
                <Image
                  src={owner.image}
                  alt={owner.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-gray-900/60" />
                <div className="absolute bottom-6 left-6 lg:hidden">
                  <h3 className="text-3xl font-bold text-white">{owner.name}</h3>
                  <p className="text-red-400">{owner.role}</p>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-8 lg:col-span-3 lg:p-14">
                <div className="hidden lg:block">
                  <div className="mb-2 flex items-center gap-3">
                    <Star className="h-6 w-6 text-red-500" />
                    <span className="text-sm font-semibold uppercase tracking-widest text-red-400">
                      {owner.role}
                    </span>
                  </div>
                  <h3 className="text-5xl font-bold text-white">{owner.name}</h3>
                </div>

                <p className="mt-8 text-lg leading-relaxed text-gray-400">{owner.description}</p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {owner.achievements.map((achievement) => (
                    <div
                      key={achievement}
                      className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-4"
                    >
                      <Dumbbell className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                      <span className="text-sm text-gray-300">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-20">
        <div className="container mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 to-red-600 p-10 text-center md:p-16">
            <div className="absolute inset-0 bg-[url('/images/toph2.jpg')] bg-cover bg-center opacity-10" />
            <div className="relative z-10">
              <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
                Rejoignez CherifFit
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-red-100/80">
                Decouvrez nos installations en personne et rencontrez notre equipe. Premiere seance
                d'essai offerte !
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="/inscriptions">
                  <Button
                    size="lg"
                    className="bg-white px-8 font-semibold text-red-600 hover:bg-gray-100"
                  >
                    Voir les Tarifs
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  >
                    Nous Contacter
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
