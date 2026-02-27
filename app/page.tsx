"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Dumbbell, Users, Clock, Award, ChevronRight, Swords, ChevronLeft, Play } from "lucide-react"
import { useEffect, useState, useRef } from "react"

const carouselImages = [
  {
    url: "/images/carousel-1.jpg",
    title: "Bienvenue chez CherifFit",
    subtitle: "Votre salle de sport complete avec equipements modernes",
  },
  {
    url: "/images/carousel-2.jpg",
    title: "Entrainement Intense",
    subtitle: "Halteres, poids libres et machines professionnelles",
  },
  {
    url: "/images/carousel-3.jpg",
    title: "Boxe & Arts Martiaux",
    subtitle: "Cours de boxe et karate dispenses par des experts",
  },
  {
    url: "/images/carousel-4.jpg",
    title: "Esprit d'Equipe",
    subtitle: "Rejoignez une communaute motivee et passionnee",
  },
]

function AnimatedCounter({ target, suffix = "", isVisible }: { target: number; suffix?: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    let current = 0
    const step = Math.max(1, Math.floor(target / 40))
    const timer = setInterval(() => {
      current += step
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [countersVisible, setCountersVisible] = useState(false)
  const [featuresVisible, setFeaturesVisible] = useState(false)
  const [missionVisible, setMissionVisible] = useState(false)
  const countersRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const missionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const createObserver = (
      ref: React.RefObject<HTMLDivElement | null>,
      setter: (v: boolean) => void,
      threshold = 0.3
    ) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setter(true)
        },
        { threshold }
      )
      if (ref.current) observer.observe(ref.current)
      return observer
    }

    const o1 = createObserver(countersRef, setCountersVisible)
    const o2 = createObserver(featuresRef, setFeaturesVisible, 0.15)
    const o3 = createObserver(missionRef, setMissionVisible, 0.2)

    return () => {
      o1.disconnect()
      o2.disconnect()
      o3.disconnect()
    }
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)

  return (
    <main className="min-h-screen bg-gray-950 font-sans">
      <h1 className="sr-only">CherifFit - Salle de Sport a Dakar - Musculation, Boxe, Karate, Fitness, Gym</h1>

      {/* ===== VIDEO HERO ===== */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          poster="/images/carousel-1.jpg"
        >
          <source
            src="/videos/video2.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-gray-950" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <div
            className={`transition-all duration-1000 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <span className="mb-4 inline-block rounded-full border border-red-500/40 bg-red-600/20 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-red-400 backdrop-blur-sm">
              La salle de sport #1 a Dakar
            </span>
          </div>

          <h2
            className={`mt-4 text-balance text-5xl font-bold leading-tight text-white md:text-7xl lg:text-8xl transition-all duration-1000 delay-200 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            DEPASSEZ
            <br />
            <span className="text-red-500">VOS LIMITES</span>
          </h2>

          <p
            className={`mt-6 max-w-2xl text-pretty text-lg text-gray-300 md:text-xl transition-all duration-1000 delay-300 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            Musculation, Boxe, Karate, Fitness - Tout pour transformer votre corps
          </p>

          <div
            className={`mt-10 flex flex-col gap-4 sm:flex-row transition-all duration-1000 delay-500 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <Link href="/inscriptions">
              <Button
                size="lg"
                className="bg-red-600 px-10 text-lg font-bold text-white shadow-lg shadow-red-600/30 hover:bg-red-700"
              >
                Commencer Maintenant
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/equipe">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 bg-white/10 text-lg text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
              >
                <Play className="mr-2 h-5 w-5" />
                Notre Equipe
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-10 w-6 rounded-full border-2 border-white/40 p-1">
            <div className="h-2 w-full animate-pulse rounded-full bg-white/70" />
          </div>
        </div>
      </section>

      {/* ===== IMAGE CAROUSEL ===== */}
      <section className="px-4 py-20">
        <div className="container mx-auto">
          <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
            Nos <span className="text-red-500">Installations</span>
          </h2>
          <div className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-2xl shadow-red-600/5 md:h-[550px]">
            {carouselImages.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentSlide ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              >
                <Image
                  src={slide.url}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3
                    className={`text-3xl font-bold md:text-5xl transition-all duration-500 delay-200 ${
                      index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    {slide.title}
                  </h3>
                  <p
                    className={`mt-2 text-lg text-gray-300 md:text-xl transition-all duration-500 delay-300 ${
                      index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    {slide.subtitle}
                  </p>
                </div>
              </div>
            ))}

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-red-600/80 hover:text-white"
              onClick={prevSlide}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-red-600/80 hover:text-white"
              onClick={nextSlide}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "w-10 bg-red-500" : "w-4 bg-white/40"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HERO TEXT + LOGO ===== */}
      <section className="relative overflow-hidden px-4 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-950/30 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="text-left">
              <h2 className="text-5xl font-bold text-white md:text-7xl">
                Transformez
                <br />
                <span className="text-red-500">votre corps</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-gray-400 md:text-xl">
                Rejoignez la communaute CherifFit et atteignez vos objectifs fitness avec nos equipements de pointe, nos
                cours de boxe et karate, et l&#39;accompagnement de coachs professionnels certifies.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link href="/boutique">
                  <Button
                    size="lg"
                    className="bg-red-600 px-8 text-lg text-white shadow-lg shadow-red-600/20 hover:bg-red-700"
                  >
                    Decouvrir la Boutique
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-red-500/40 bg-transparent text-lg text-red-400 hover:bg-red-600 hover:text-white"
                  >
                    Nous Contacter
                  </Button>
                </Link>
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 ease-out ${
                isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
              }`}
            >
              <div className="relative mx-auto aspect-square w-full max-w-lg">
                <div className="absolute -inset-4 rounded-full bg-red-600/10 blur-3xl" />
                <Image
                  src="/images/logo.jpeg"
                  alt="CherifFit Logo"
                  fill
                  className="relative z-10 object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="px-4 py-24" ref={featuresRef}>
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
              Pourquoi Choisir <span className="text-red-500">CherifFit</span> ?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-400">
              Une experience fitness complete avec des equipements modernes et un accompagnement personnalise
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {[
              {
                icon: Dumbbell,
                title: "Equipements pro",
                desc: "Plus de 100 machines et equipements de derniere generation",
                delay: 0,
              },
              {
                icon: Swords,
                title: "Boxe & Karate",
                desc: "Cours dispenses par des instructeurs qualifies et experimentes",
                delay: 100,
              },
              {
                icon: Users,
                title: "Coachs certifies",
                desc: "Plusieurs coachs diplomes a votre disponibilite au quotidien",
                delay: 200,
              },
              {
                icon: Clock,
                title: "Ouvert 7j/7",
                desc: "Acces de 7h a 23h tous les jours, meme les jours feries",
                delay: 300,
              },
              {
                icon: Award,
                title: "Resultats garantis",
                desc: "Programmes personnalises avec suivi de progression continu",
                delay: 400,
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`group rounded-2xl border border-gray-800 bg-gray-900/50 p-8 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-600/10 ${
                  featuresVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: `${feature.delay}ms` }}
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-red-600/10 transition-colors group-hover:bg-red-600 group-hover:shadow-lg group-hover:shadow-red-600/30">
                  <feature.icon className="h-10 w-10 text-red-500 transition-colors group-hover:text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MISSION + COUNTERS ===== */}
      <section className="px-4 py-24" ref={missionRef}>
        <div className="container mx-auto">
          <div
            className={`grid items-center gap-12 lg:grid-cols-2 transition-all duration-1000 ${
              missionVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            <div>
              <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">Notre mission</h2>
              <p className="mb-4 text-lg leading-relaxed text-gray-400">
                CherifFit accompagne des milliers de personnes dans leur transformation physique. Notre philosophie est
                simple : offrir un environnement motivant, des equipements de qualite et un accompagnement humain pour
                vous aider a atteindre vos objectifs.
              </p>
              <p className="mb-8 text-lg leading-relaxed text-gray-400">
                Que vous soyez debutant ou athlete confirme, notre equipe est la pour vous guider a chaque etape de
                votre parcours fitness.
              </p>
              <div ref={countersRef} className="grid grid-cols-3 gap-8">
                {[
                  { value: 500, suffix: "+", label: "Membres actifs" },
                  { value: 3, suffix: "", label: "Etages" },
                  { value: 20, suffix: "+", label: "Cours/semaine" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className={`text-center transition-all duration-700 ${
                      countersVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                    }`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <p className="mb-2 text-5xl font-bold text-red-500">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} isVisible={countersVisible} />
                    </p>
                    <p className="text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[500px] overflow-hidden rounded-2xl shadow-2xl shadow-red-600/10">
              <Image
                src="/images/carousel-2.jpg"
                alt="Entrainement en groupe"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 to-transparent" />
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/equipe">
              <Button
                size="lg"
                className="bg-red-600 px-8 text-white shadow-lg shadow-red-600/20 hover:bg-red-700"
              >
                Rencontrez nos Coachs
                <Users className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/inscriptions">
              <Button
                size="lg"
                variant="outline"
                className="border-red-500/40 bg-transparent text-red-400 hover:bg-red-600 hover:text-white"
              >
                S&#39;inscrire
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden px-4 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-red-950/40 via-transparent to-transparent" />
        <div className="container relative z-10 mx-auto text-center">
          <h2 className="mb-6 text-3xl font-bold text-white md:text-5xl">
            Besoin de <span className="text-red-500">supplements</span> ?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-400">
            Decouvrez notre boutique en ligne avec une selection de proteines, creatines et vitamines de qualite premium
            pour optimiser vos performances et accelerer votre progression.
          </p>
          <Link href="/boutique">
            <Button
              size="lg"
              className="bg-red-600 px-12 text-lg font-semibold text-white shadow-lg shadow-red-600/30 hover:bg-red-700"
            >
              Visiter la Boutique
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-800 px-4 py-12">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <Dumbbell className="h-8 w-8 text-red-500" />
              <span className="text-xl font-bold text-white">CherifFit</span>
            </div>
            <p className="text-gray-500">&copy; 2025 CherifFit. Tous droits reserves.</p>
            <div className="flex gap-6 text-gray-400">
              <Link href="/boutique" className="transition-colors hover:text-red-500">
                Boutique
              </Link>
              <Link href="/contact" className="transition-colors hover:text-red-500">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
