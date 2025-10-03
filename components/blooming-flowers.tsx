"use client"

import { useEffect, useState } from "react"
import { Flower } from "./flower"

export default function BloomingFlowers() {
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    // Show message after flowers start blooming
    const timer = setTimeout(() => {
      setShowMessage(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Generate flower positions
  const flowers = [
    { x: 15, y: 70, delay: 0, size: 1.2, rotation: -15 },
    { x: 25, y: 75, delay: 0.3, size: 0.9, rotation: 10 },
    { x: 35, y: 65, delay: 0.6, size: 1.1, rotation: -5 },
    { x: 45, y: 80, delay: 0.9, size: 0.85, rotation: 20 },
    { x: 55, y: 70, delay: 1.2, size: 1, rotation: -10 },
    { x: 65, y: 75, delay: 1.5, size: 1.15, rotation: 5 },
    { x: 75, y: 65, delay: 1.8, size: 0.95, rotation: -20 },
    { x: 85, y: 78, delay: 2.1, size: 1.05, rotation: 15 },
    { x: 20, y: 85, delay: 2.4, size: 0.8, rotation: -8 },
    { x: 80, y: 85, delay: 2.7, size: 0.9, rotation: 12 },
  ]

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-background via-accent/20 to-secondary/30">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,182,193,0.1),transparent_50%)]" />
      </div>

      {/* Flowers container */}
      <div className="relative h-screen w-full">
        {flowers.map((flower, index) => (
          <Flower
            key={index}
            x={flower.x}
            y={flower.y}
            delay={flower.delay}
            size={flower.size}
            rotation={flower.rotation}
          />
        ))}
      </div>

      {/* Central message */}
      <div
        className={`absolute left-1/2 top-1/2 z-10 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 px-6 text-center transition-all duration-1000 ${
          showMessage ? "opacity-100" : "opacity-0"
        }`}
        style={{
          animation: showMessage ? "fadeIn 1.5s ease-out forwards" : "none",
        }}
      >
        <div className="rounded-3xl bg-card/80 p-8 shadow-2xl backdrop-blur-md md:p-12">
          <h1 className="font-serif text-3xl leading-relaxed text-foreground text-balance md:text-5xl md:leading-relaxed">
            Se eu pudesse, eu gostaria de te dar todas as flores do mundo. Mas, até lá, aqui estão algumas flores que eu fiz só para você.
          </h1>
        </div>
      </div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
    </main>
  )
}
