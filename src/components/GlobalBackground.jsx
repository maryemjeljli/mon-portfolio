import { useState } from 'react'

function generateStars(count) {
  const stars = []
  for (let i = 0; i < count; i++) {
    stars.push({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 2,
    })
  }
  return stars
}

export default function GlobalBackground() {
  const [stars] = useState(() => generateStars(150))

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg pointer-events-none">
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="absolute bottom-[15%] right-[15%] w-[400px] h-[400px] rounded-full bg-accent-light/10 blur-[120px]" />

      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-accent-light"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: 0.5,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}