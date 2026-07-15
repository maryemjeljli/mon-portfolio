import { useEffect, useRef, useState } from 'react'
import {
  FaGraduationCap, FaCode, FaGlobe, FaServer, FaMobileAlt,
  FaDatabase, FaCubes, FaDownload, FaArrowRight, FaAward,
} from 'react-icons/fa'

const education = [
  {
    degree: "Cycle d'ingénieur — Génie Logiciel",
    school: "ESPRIT — École Supérieure Privée d'Ingénierie et de Technologies, Tunis",
    years: '2023 – 2026',
  },
  {
    degree: 'Cycle préparatoire — Mathématique Physique',
    school: "Institut Préparatoire aux Études d'Ingénieur de Bizerte",
    years: '2020 – 2022',
  },
]

const skills = [
  { icon: FaCode, title: 'Langages', items: ['C', 'Python', 'Java', 'JavaScript', 'HTML/CSS'] },
  { icon: FaGlobe, title: 'Frontend & Web', items: ['React.js', 'Angular', 'Tailwind CSS'] },
  { icon: FaServer, title: 'Backend', items: ['Node.js', 'Spring Boot', '.NET', 'Flask', 'Symfony'] },
  { icon: FaMobileAlt, title: 'Mobile', items: ['React Native', 'Expo'] },
  { icon: FaDatabase, title: 'Bases de données', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { icon: FaCubes, title: '3D & Animation', items: ['Three.js', 'React Three Fiber', 'GSAP'] },
]

const certifications = [
  { title: 'Applications of AI for Anomaly Detection', issuer: 'NVIDIA', file: '/certificates/Application-of-AI-anomaly-Detection.jpg' },
  { title: 'AWS Academy Graduate — Cloud Foundations', issuer: 'Amazon Web Services', file: '/certificates/aws-cloud-foundations.jpg' },
  { title: 'Hashgraph Developer', issuer: 'The Hashgraph Association', file: '/certificates/hashgraph-developer.jpg' },
  { title: 'Building Transformer-Based Natural Language Processing Applications', issuer: 'NVIDIA', file: '/certificates/nlp-transformers.jpg' },
]

function useCardReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

function SkillCard({ cat, index }) {
  const { ref, visible } = useCardReveal()
  return (
    <div ref={ref} style={{ transitionDelay: `${index * 90}ms` }} className={`group rounded-2xl border border-white/10 bg-bg-secondary/60 backdrop-blur p-6 transition-all duration-500 ease-out hover:border-accent/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 shrink-0 rounded-xl bg-accent/15 flex items-center justify-center transition-all duration-300 group-hover:bg-accent/25 group-hover:rotate-6">
          <cat.icon size={18} className="text-accent-light" />
        </div>
        <p className="text-text font-medium">{cat.title}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {cat.items.map((item) => (
          <span key={item} className="text-xs px-3 py-1 rounded-full border border-white/10 text-text-secondary transition-all duration-200 hover:border-accent/50 hover:text-text hover:bg-accent/10 hover:scale-105">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
function CertCard({ cert, index }) {
  const { ref, visible } = useCardReveal()
  return (
    <a ref={ref} href={cert.file} target="_blank" rel="noreferrer" style={{ transitionDelay: `${index * 90}ms` }} className={`group rounded-2xl border border-white/10 bg-bg-secondary/60 backdrop-blur overflow-hidden transition-all duration-500 ease-out hover:border-accent/40 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/10 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="w-full aspect-[16/10] bg-white flex items-center justify-center p-3">
        <img src={cert.file} alt={cert.title} className="w-full h-full object-contain" />
      </div>
      <div className="p-5 flex gap-3 items-start">
        <div className="w-9 h-9 shrink-0 rounded-lg bg-accent/15 flex items-center justify-center transition-all duration-300 group-hover:bg-accent/25 group-hover:rotate-6">
          <FaAward size={15} className="text-accent-light" />
        </div>
        <div>
          <p className="text-text text-sm font-medium leading-snug mb-1">{cert.title}</p>
          <p className="text-accent-light text-xs">{cert.issuer}</p>
        </div>
      </div>
    </a>
  )
}
export default function About() {
  const sectionRef = useRef(null)
  const heroRef = useRef(null)
  const eduRef = useRef(null)
  const skillsHeadingRef = useRef(null)
  const certRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [eduVisible, setEduVisible] = useState(false)
  const [skillsHeadingVisible, setSkillsHeadingVisible] = useState(false)
  const [certVisible, setCertVisible] = useState(false)

  useEffect(() => {
    const obs1 = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    const obs2 = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setEduVisible(true) },
      { threshold: 0.1 }
    )
    const obs3 = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSkillsHeadingVisible(true) },
      { threshold: 0.3 }
    )
    const obs4 = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCertVisible(true) },
      { threshold: 0.1 }
    )
    if (heroRef.current) obs1.observe(heroRef.current)
    if (eduRef.current) obs2.observe(eduRef.current)
    if (skillsHeadingRef.current) obs3.observe(skillsHeadingRef.current)
    if (certRef.current) obs4.observe(certRef.current)
    return () => {
      obs1.disconnect()
      obs2.disconnect()
      obs3.disconnect()
      obs4.disconnect()
    }
  }, [])

  const base = 'transition-all duration-700 ease-out'
  const state = (delay) =>
    `${base} ${delay} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`

  return (
    <section id="about" ref={sectionRef} className="px-6 md:px-20 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={heroRef} className="grid md:grid-cols-[380px_1fr] gap-16 items-center mb-20">
          <div className={state('delay-0')}>
            <div className="relative w-full max-w-[380px] aspect-[4/5] mx-auto">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/30 to-accent-light/10 blur-2xl" />
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-accent/30 shadow-2xl shadow-accent/20">
                <img src="/photo.jpg" alt="Mariem Jeljli" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className={state('delay-150')}>
              <p className="text-accent font-display text-sm tracking-widest uppercase mb-3">
                À propos
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-text">
                Ingénieure Informatique
                <span className="block text-accent-light">Développement Web & Mobile</span>
              </h2>
            </div>

            <p className={`${state('delay-300')} text-text-secondary text-lg leading-relaxed`}>
              Je conçois des expériences web et mobile qui ne se contentent pas de
              fonctionner — elles marquent. Fraîchement diplômée ingénieure en Génie
              Logiciel, je transforme des idées complexes en interfaces fluides,
              intuitives et pensées dans les moindres détails.
            </p>

            <p className={`${state('delay-450')} text-text-secondary text-lg leading-relaxed`}>
              Ce qui m'anime, c'est cette exigence rare qui concilie rigueur technique
              et sensibilité design : chaque ligne de code que j'écris vise une seule
              chose, une expérience utilisateur impeccable.
            </p>

            <p className={`${state('delay-600')} text-text-secondary text-lg leading-relaxed`}>
              Curieuse et exigeante, j'apprends vite et je n'ai pas peur des défis
              techniques ambitieux — c'est souvent là que naissent les meilleures
              solutions.
            </p>

            <p className={`${state('delay-700')} text-text font-medium text-lg leading-relaxed`}>
              Aujourd'hui, je mets cette exigence au service de mes clients freelance,
              de la conception à la mise en production.
            </p>

            <div className={`${state('delay-700')} flex flex-wrap gap-4 pt-2`}>
              <a href="/cv-mariem-jeljli.pdf" download className="inline-flex items-center gap-2 text-sm px-5 py-3 rounded-full bg-accent text-white hover:bg-accent-light transition-colors">
                <FaDownload size={14} />
                Télécharger mon CV
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm px-5 py-3 rounded-full border border-white/15 text-text hover:bg-white/5 transition-colors">
                Me contacter
                <FaArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div
          ref={eduRef}
          className={`mb-20 transition-all duration-700 ${eduVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-text mb-6">
            Education
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {education.map((item) => (
              <div key={item.degree} className="rounded-2xl border border-white/10 bg-bg-secondary/60 backdrop-blur p-6 flex gap-4">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-accent/15 flex items-center justify-center">
                  <FaGraduationCap size={20} className="text-accent-light" />
                </div>
                <div>
                  <p className="text-text font-medium leading-snug mb-1">{item.degree}</p>
                  <p className="text-text-secondary text-sm">{item.school}</p>
                  <p className="text-text-secondary text-sm">{item.years}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="skills" className="mb-20">
          <h3
            ref={skillsHeadingRef}
            className={`font-display text-2xl md:text-3xl font-semibold text-text mb-6 transition-all duration-700 ${
              skillsHeadingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Mes Compétences
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((cat, i) => (
              <SkillCard key={cat.title} cat={cat} index={i} />
            ))}
          </div>
        </div>

        <div ref={certRef} className={`transition-all duration-700 ${certVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-text mb-6">
            Certifications
          </h3>
       <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {certifications.map((cert, i) => (
              <CertCard key={cert.title} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}