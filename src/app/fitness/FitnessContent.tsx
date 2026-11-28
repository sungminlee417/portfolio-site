'use client'

import { useEffect, useRef, useState } from 'react'
import PageShell from '@/components/PageShell'
import type { SiteSettings } from '@/lib/sanity/types'

interface Props {
  settings: SiteSettings
}

const YouTubeIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
)

const TikTokIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13a8.28 8.28 0 005.58 2.17V11.7a4.83 4.83 0 01-3.77-1.24V6.69h3.77z" />
  </svg>
)

const principles = [
  {
    title: 'Progressive Overload',
    description: 'Systematic progression in weight, reps, or intensity to drive continuous adaptation.',
  },
  {
    title: 'Movement Quality',
    description: 'Building a strong foundation through proper form before adding intensity.',
  },
  {
    title: 'Sustainable Habits',
    description: 'Fitness that fits your life — not the other way around.',
  },
  {
    title: 'Recovery & Balance',
    description: 'Sleep, nutrition, and rest are as important as the training itself.',
  },
]

const offerings = [
  {
    title: 'Online Coaching',
    description: 'Personalized training programs delivered remotely. Check-ins, form reviews, and ongoing adjustments.',
    tags: ['Flexible schedule', 'Custom programming', 'Video feedback'],
  },
  {
    title: 'Strength Training',
    description: 'Compound-focused lifting programs built around your goals — whether that\'s muscle, strength, or longevity.',
    tags: ['Powerlifting basics', 'Hypertrophy', 'Functional strength'],
  },
  {
    title: 'Nutrition Guidance',
    description: 'Practical nutrition strategies that support your training without obsession.',
    tags: ['Macro tracking', 'Meal timing', 'Sustainable eating'],
  },
]

export default function FitnessContent({ settings }: Props) {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({})
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }))
          }
        })
      },
      { threshold: 0.1 },
    )

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const ref = (id: string) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el
  }

  const visible = (id: string) => isVisible[id]

  const socialLinks = [
    settings.fitness.youtube && { href: settings.fitness.youtube, label: 'YouTube', icon: <YouTubeIcon /> },
    settings.fitness.instagram && { href: settings.fitness.instagram, label: 'Instagram', icon: <InstagramIcon /> },
    settings.fitness.tiktok && { href: settings.fitness.tiktok, label: 'TikTok', icon: <TikTokIcon /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[]

  return (
    <PageShell variant="fitness" settings={settings}>
      {/* Hero */}
      <section
        id="hero"
        ref={ref('hero')}
        className="pt-16 pb-8 px-6 md:px-12 lg:px-20 relative overflow-hidden"
      >
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="orb orb-1 w-[380px] h-[380px] -top-20 -right-20" />
          <div className="orb orb-2 w-[320px] h-[320px] bottom-0 -left-16" />
        </div>

        <div className="max-w-4xl mx-auto py-16">
          <div
            className={`transition-all duration-1000 ${
              visible('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-subtitle mb-3">Fitness</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Move better.{' '}
              <span className="text-[hsl(var(--primary))]">Live stronger.</span>
            </h1>
            <p className="text-lg text-[hsl(var(--muted-foreground))] leading-relaxed max-w-2xl mb-8">
              NASM Certified Personal Trainer and competitive natural bodybuilder. I help
              people build sustainable strength, improve movement quality, and develop
              habits that actually stick.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href={`mailto:${settings.contactEmail}`} className="btn-primary">
                Work With Me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3">
                  {socialLinks.map(({ href, label, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 rounded-full bg-[hsl(var(--secondary))] flex items-center justify-center text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))]/80 transition-colors"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section
        id="principles"
        ref={ref('principles')}
        className="px-6 md:px-12 lg:px-20 py-20 bg-section"
      >
        <div className="max-w-4xl mx-auto">
          <div
            className={`mb-12 transition-all duration-1000 ${
              visible('principles') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-subtitle mb-3">Philosophy</p>
            <h2 className="text-3xl font-bold">How I train.</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className={`card p-6 transition-all duration-700 ${
                  visible('principles') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <h3 className="font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section
        id="offerings"
        ref={ref('offerings')}
        className="px-6 md:px-12 lg:px-20 py-20"
      >
        <div className="max-w-4xl mx-auto">
          <div
            className={`mb-12 transition-all duration-1000 ${
              visible('offerings') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-subtitle mb-3">Services</p>
            <h2 className="text-3xl font-bold">What I offer.</h2>
          </div>

          <div className="space-y-6">
            {offerings.map((o, i) => (
              <div
                key={o.title}
                className={`card p-6 transition-all duration-700 ${
                  visible('offerings') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <h3 className="font-semibold text-lg mb-2">{o.title}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed mb-4">
                  {o.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {o.tags.map((tag) => (
                    <span key={tag} className="badge">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="cta"
        ref={ref('cta')}
        className="px-6 md:px-12 lg:px-20 py-20 bg-section"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className={`transition-all duration-1000 ${
              visible('cta') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="section-subtitle mb-3">Get Started</p>
            <h2 className="text-3xl font-bold mb-4">Ready to build?</h2>
            <p className="text-[hsl(var(--muted-foreground))] max-w-lg mx-auto mb-8">
              Whether you&apos;re just starting out or looking to level up, reach out and
              we&apos;ll figure out the right plan for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={`mailto:${settings.contactEmail}`} className="btn-primary">
                Get in Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {icon}
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
