"use client"

import Link from "next/link"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStore } from "@/contexts/store-context"
import Image from "next/image"
import { useState, useEffect, useCallback } from "react"

export function Header() {
  const { cartCount } = useStore()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMenuOpen])

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/equipe", label: "Equipe" },
    { href: "/inscriptions", label: "Inscriptions" },
    { href: "/boutique", label: "Boutique" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-gray-950/95 backdrop-blur-md">
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12">
              <Image src="/images/logo.jpeg" alt="CherifFit" fill className="object-contain" />
            </div>
            <span className="text-2xl font-bold font-sans text-white">CherifFit</span>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button variant="ghost" className="font-sans font-medium text-gray-300 hover:bg-red-600/10 hover:text-red-400">
                  {link.label}
                </Button>
              </Link>
            ))}
            <Link href="/cart" className="relative ml-2">
              <Button size="icon" className="relative bg-red-600 text-white shadow-md hover:bg-red-700">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-red-600 bg-white text-xs font-bold text-red-600">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/cart" className="relative">
              <Button size="icon" className="relative bg-red-600 text-white shadow-md hover:bg-red-700">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-red-600 bg-white text-xs font-bold text-red-600">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              className="text-gray-300 hover:bg-red-600/10 hover:text-red-400"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile menu - rendered outside header to avoid stacking context issues */}
      <div
        className={`fixed inset-0 z-[998] bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
      />
      <div
        className={`fixed right-0 top-0 z-[999] flex h-full w-80 flex-col border-l border-gray-800 bg-gray-950 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-800 px-6">
          <span className="text-xl font-bold font-sans text-white">Menu</span>
          <Button
            size="icon"
            variant="ghost"
            onClick={closeMenu}
            className="text-gray-400 hover:bg-red-600/10 hover:text-red-400"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href} onClick={closeMenu}>
              <div
                className="rounded-xl px-4 py-4 font-sans text-lg font-semibold text-gray-300 transition-all duration-200 hover:scale-[1.02] hover:bg-red-600 hover:text-white"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </div>
            </Link>
          ))}
        </nav>
        <div className="border-t border-gray-800 px-6 py-6">
          <Link href="/inscriptions" onClick={closeMenu}>
            <Button className="w-full bg-red-600 py-6 font-sans text-lg font-bold text-white hover:bg-red-700">
              Rejoindre CherifFit
            </Button>
          </Link>
        </div>
      </div>
    </>
  )
}
