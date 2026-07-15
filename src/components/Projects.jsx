import { useState, useEffect, useRef } from 'react'

const projects = [
  {
    title: 'Bestrade — Application Mobile B2B',
    short: 'App mobile cross-platform pour une plateforme B2B.',
    description: "Application mobile cross-platform développée pour Best Tech Systems, connectée à la plateforme B2B Bestrade.net. Gestion commerciale et opérations Import/Export, conformité documentaire, intégration d'un assistant IA et développement de tableaux de bord Power BI.",
    stack: ['React Native', 'Node.js', 'Power BI'],
    images: ['/projects/bestrade-1.jpg', '/projects/bestrade-2.jpg', '/projects/bestrade-3.jpg'],
    featured: true,
  },
  {
    title: 'SMART Meet — Plateforme de Networking',
    short: "Plateforme de networking propulsée par l'IA.",
    description: "Plateforme de networking pour conférences, propulsée par l'IA. Implémentation d'un modèle Random Forest via Flask pour recommander événements et documents personnalisés.",
    stack: ['Angular', 'Spring Boot', 'Flask', 'MySQL'],
    images: ['/projects/smartmeet-1.jpg', '/projects/smartmeet-2.jpg', '/projects/smartmeet-3.jpg'],
  },
  {
    title: 'Assistant IA — CV & Lettres de Motivation',
    short: 'Plateforme IA de génération de CV et matching emploi.',
    description: "Plateforme d'assistant IA développée chez Elite Council Consulting pour la génération de CV et de lettres de motivation, avec un système de matching intelligent entre profils candidats et offres d'emploi.",
    stack: ['Flask', 'React.js', 'MongoDB'],
    images: ['/projects/cv-1.jpg', '/projects/cv-2.jpg', '/projects/cv-3.jpg'],
  },
  {
    title: 'Portfolio Felblad',
    short: 'Site vitrine responsive déployé en production.',
    description: "Développement du site portfolio officiel de l'entreprise Felblad (felblad.com) — interface web responsive avec React, backend Spring Boot, et déploiement complet en production.",
    stack: ['React.js', 'Spring Boot'],
    images: ['/projects/portfolio-1.jpg', '/projects/portfolio-2.jpg', '/projects/portfolio-3.jpg'],
  },
 
  {
    title: 'Automatisation   n8n ',
    short: 'Notifications automatiques aux parents via WhatsApp & Email.',
    description: "Workflow d'automatisation n8n conçu pour un centre de soutien scolaire. Dès qu'une séance est planifiée dans un calendrier Google Sheets, les parents reçoivent automatiquement un message WhatsApp et un email avec le groupe, la date et l'heure — sans aucun appel téléphonique.",
    stack: ['n8n', 'Google Sheets', 'WhatsApp API', 'Gmail'],
    images: ['/projects/automation-1.jpg'],
  },
]

// Affiche l'image entière (sans recadrage), avec un fond flouté de la même
// image pour remplir joliment l'espace, que la capture soit portrait ou paysage.
function SmartImage({ src, alt, className = '', imgClassName = '' }) {
  return (
    <div className={`relative overflow-hidden bg-bg-secondary ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-40"
      />
      <img
        src={src}
        alt={alt}
        className={`relative w-full h-full object-contain ${imgClassName}`}
      />
    </div>
  )
}

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return { ref, visible }
}

function ProjectModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    setActiveImage(0)
  }, [project])

  if (!project) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-bg-secondary shadow-2xl shadow-accent/20"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-bg/60 backdrop-blur text-text-secondary hover:text-text hover:bg-white/10 transition-colors"
        >
          ✕
        </button>

        <SmartImage
          key={activeImage}
          src={project.images[activeImage]}
          alt={project.title}
          className="w-full h-64 md:h-96 rounded-t-2xl"
        />

        {project.images.length > 1 && (
          <div className="flex gap-2 px-6 pt-4">
            {project.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  i === activeImage ? 'border-accent' : 'border-white/10 opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 md:p-8">
          {project.featured && (
            <span className="inline-block text-xs font-medium tracking-wide text-accent-light bg-accent/10 px-3 py-1 rounded-full mb-3">
              Projet Vedette — PFE
            </span>
          )}
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-text mb-3">{project.title}</h3>
          <p className="text-text-secondary text-base leading-relaxed mb-5">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full border border-white/10 text-text-secondary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const heading = useReveal()
  const [selectedProject, setSelectedProject] = useState(null)
  const [paused, setPaused] = useState(false)

  const loopProjects = [...projects, ...projects]
  const duration = projects.length * 6

  return (
    <section id="projects" className="py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div
          ref={heading.ref}
          className={`mb-14 transition-all duration-700 ${
            heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-accent font-display text-sm tracking-widest uppercase mb-3">Projets</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-text">
            Ce que j'ai construit
          </h2>
        </div>
      </div>

      <div
        className="marquee-fade relative w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div
          className="flex gap-6 w-max"
          style={{
            animation: `marquee ${duration}s linear infinite`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {loopProjects.map((project, i) => (
            <div
              key={i}
              onClick={() => setSelectedProject(project)}
              className="group relative flex-shrink-0 w-[320px] md:w-[400px] rounded-2xl border border-white/10 bg-bg-secondary/60 backdrop-blur overflow-hidden cursor-pointer transition-all duration-500 hover:border-accent/40 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/20"
            >
              <SmartImage
                src={project.images[0]}
                alt={project.title}
                className="h-52 md:h-60"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              {project.featured && (
                <span className="absolute top-4 left-4 text-[11px] font-medium tracking-wide text-accent-light bg-bg/80 backdrop-blur px-3 py-1 rounded-full">
                  Vedette
                </span>
              )}
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-text mb-1.5">{project.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-3">{project.short}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}