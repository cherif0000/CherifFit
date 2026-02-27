"use client"

import { useState } from "react"

export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)
  const phoneNumber = "221709465202"
  const message = encodeURIComponent("Bonjour CherifFit, je souhaite avoir plus d'informations.")
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactez-nous sur WhatsApp"
      className="fixed bottom-6 right-6 z-[900] flex items-center gap-3 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span
        className={`bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-full shadow-lg border border-gray-700 transition-all duration-300 whitespace-nowrap ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
        }`}
      >
        Discutez avec nous
      </span>

      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 transition-transform duration-300 hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          fill="white"
          className="h-7 w-7"
        >
          <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.907 15.907 0 0 0 16.004 32C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.31 22.606c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.322-5.656-1.216-4.746-1.966-7.804-6.78-8.038-7.094-.226-.314-1.886-2.512-1.886-4.792s1.194-3.4 1.618-3.866c.39-.428 1.026-.642 1.634-.642.198 0 .374.02.534.036.424.182.998 1.238 1.55 2.458.192.428.32.714.322.716.226.424.3.77.058 1.236-.232.468-.348.76-.694 1.156-.226.264-.474.586-.204 1.014.27.428 1.2 1.978 2.578 3.204 1.772 1.578 3.264 2.068 3.728 2.296.424.198.77.166 1.054-.1.348-.33.756-.882 1.17-1.424.296-.388.668-.44 1.126-.264.462.17 2.928 1.382 3.43 1.634.502.252.838.374.962.586.122.212.122 1.234-.268 2.334z" />
        </svg>
      </span>
    </a>
  )
}
