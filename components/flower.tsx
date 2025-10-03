"use client"

interface FlowerProps {
  x: number
  y: number
  delay: number
  size: number
  rotation: number
}

export function Flower({ x, y, delay, size, rotation }: FlowerProps) {
  const colors = [
    { petal: "#FFB6C1", center: "#FFD700" }, // Light pink with gold
    { petal: "#FFC0CB", center: "#FF69B4" }, // Pink with hot pink
    { petal: "#FFE4E1", center: "#FFA07A" }, // Misty rose with light salmon
    { petal: "#F0E68C", center: "#FFD700" }, // Khaki with gold
    { petal: "#DDA0DD", center: "#DA70D6" }, // Plum with orchid
  ]

  const color = colors[Math.floor(Math.random() * colors.length)]

  return (
    <div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${size})`,
        animation: `sway ${4 + Math.random() * 2}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      {/* Stem */}
      <div
        className="absolute left-1/2 top-0 w-1 -translate-x-1/2 bg-gradient-to-b from-green-600 to-green-700"
        style={{
          height: "80px",
          animation: `stemGrow 1s ease-out forwards`,
          animationDelay: `${delay}s`,
          transformOrigin: "top",
        }}
      />

      {/* Leaves */}
      <div
        className="absolute left-1/2 top-8 h-4 w-8 -translate-x-1/2 rounded-full bg-green-500"
        style={{
          clipPath: "ellipse(40% 50% at 30% 50%)",
          animation: `petalUnfold 0.8s ease-out forwards`,
          animationDelay: `${delay + 0.5}s`,
          opacity: 0,
          animationFillMode: "forwards",
        }}
      />
      <div
        className="absolute left-1/2 top-12 h-4 w-8 -translate-x-1/2 rotate-180 rounded-full bg-green-500"
        style={{
          clipPath: "ellipse(40% 50% at 70% 50%)",
          animation: `petalUnfold 0.8s ease-out forwards`,
          animationDelay: `${delay + 0.6}s`,
          opacity: 0,
          animationFillMode: "forwards",
        }}
      />

      {/* Flower head */}
      <div
        className="relative"
        style={{
          animation: `bloom 1.5s ease-out forwards`,
          animationDelay: `${delay + 0.8}s`,
          opacity: 0,
          animationFillMode: "forwards",
        }}
      >
        {/* Petals */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-8 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: `radial-gradient(ellipse at center, ${color.petal} 0%, ${color.petal}dd 100%)`,
              transform: `rotate(${i * 45}deg) translateY(-12px)`,
              transformOrigin: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          />
        ))}

        {/* Center */}
        <div
          className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle, ${color.center} 0%, ${color.center}cc 100%)`,
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2)",
          }}
        >
          {/* Center details */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-600/40"
              style={{
                transform: `rotate(${i * 30}deg) translateY(-6px)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
