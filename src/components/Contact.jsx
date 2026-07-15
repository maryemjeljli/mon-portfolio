import { useRef, useEffect, useState } from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaPhoneAlt } from 'react-icons/fa'

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

const contactLinks = [
  { icon: FaEnvelope, label: 'Mariem.Jeljli@esprit.tn', href: 'mailto:Mariem.Jeljli@esprit.tn' },
  { icon: FaPhoneAlt, label: '94 203 219', href: 'tel:+21694203219' },
  { icon: FaLinkedin, label: 'linkedin.com/in/mariem-jeljli', href: 'https://linkedin.com/in/mariem-jeljli/' },
  { icon: FaGithub, label: 'github.com/maryemjeljli', href: 'https://github.com/maryemjeljli' },
]

export default function Contact() {
  const heading = useReveal()
  const content = useReveal()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '021a1cf2-c9c3-4f0b-a4c5-ff5dc5cebb69',
          name: form.name,
          email: form.email,
          message: form.message,
          subject: 'Nouveau message depuis le portfolio',
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-6 md:px-20 py-32">
      <div className="max-w-6xl mx-auto">
        <div ref={heading.ref} className={`mb-14 transition-all duration-700 ${heading.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-accent font-display text-sm tracking-widest uppercase mb-3">Contact</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-text">
            Travaillons ensemble
          </h2>
        </div>

        <div ref={content.ref} className={`grid md:grid-cols-2 gap-16 transition-all duration-700 delay-150 ${content.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="space-y-8">
            <p className="text-text-secondary text-lg leading-relaxed">
              Disponible pour des projets web et mobile freelance — de la conception
              à la mise en production. Discutons de votre idée.
            </p>

            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex items-center gap-4 group">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-accent/15 flex items-center justify-center transition-colors group-hover:bg-accent/25">
                    <link.icon size={16} className="text-accent-light" />
                  </div>
                  <span className="text-text-secondary group-hover:text-text transition-colors">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-2">Nom</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-bg-secondary/60 backdrop-blur px-4 py-3 text-text placeholder:text-text-secondary/50 focus:outline-none focus:border-accent/50 transition-colors" placeholder="Votre nom" />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-xl border border-white/10 bg-bg-secondary/60 backdrop-blur px-4 py-3 text-text placeholder:text-text-secondary/50 focus:outline-none focus:border-accent/50 transition-colors" placeholder="vous@exemple.com" />
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="w-full rounded-xl border border-white/10 bg-bg-secondary/60 backdrop-blur px-4 py-3 text-text placeholder:text-text-secondary/50 focus:outline-none focus:border-accent/50 transition-colors resize-none" placeholder="Décrivez votre projet..." />
            </div>

            <button type="submit" disabled={status === 'sending'} className="w-full rounded-xl bg-accent text-white py-3 font-medium hover:bg-accent-light transition-colors disabled:opacity-50">
              {status === 'sending' ? 'Envoi...' : 'Envoyer le message'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-green-400">Message envoyé ! Je reviens vers vous rapidement.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">Une erreur est survenue, réessayez ou écrivez-moi directement par email.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}