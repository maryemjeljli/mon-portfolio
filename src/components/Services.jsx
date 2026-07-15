import { useRef, useEffect, useState } from 'react'
import { FaGlobe, FaPaintBrush, FaRobot } from 'react-icons/fa'

const services = [
  {
    icon: FaGlobe,
    title: 'Développement Web Full-Stack',
    description: "Conception et développement d'applications web complètes, du frontend à l'API backend, avec une attention particulière portée à la performance, la sécurité et la maintenabilité.",
  },
  {
    icon: FaPaintBrush,
    title: 'UI/UX Design',
    description: "Création d'interfaces propres, accessibles et centrées utilisateur — traduire des besoins fonctionnels en expériences intuitives et agréables à utiliser.",
  },
  {
    icon: FaRobot,
    title: 'IA & Automatisation',
    description: "Intégration de fonctionnalités intelligentes et de workflows automatisés pour optimiser les processus et enrichir l'expérience produit.",
  },
]

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function ServiceCard({ service, index }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} style={{ transitionDelay: `${index * 100}ms` }} className={`group rounded-2xl border border-white/10 bg-bg-secondary/60 backdrop-blur p-8 transition-all duration-500 hover:border-accent/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="w-14 h-14 rounded-xl bg-accent/15 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-accent/25 group-hover:rotate-6">
        <service.icon size={24} className="text-accent-light" />
      </div>
      <h3 className="font-display text-xl font-semibold text-text mb-3">{service.title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{service.description}</p>
    </div>
  )
}

export default function Services() {
  const heading = useReveal()
  return (
    <section id="services" className="px-6 md:px-20 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={heading.ref} className={`mb-14 transition-all duration-700 ${heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-accent font-display text-sm tracking-widest uppercase mb-3">Services</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-text">Mes Services</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}