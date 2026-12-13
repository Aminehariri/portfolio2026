import React from 'react'
import ScrollReveal from './animations/scrollReveal'
import { stack } from '@/app/db'

export default function About() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl scroll-mt-24 bg-[#F1EBE0] px-6 py-16 sm:px-8 md:px-6"
    >
      <span className="mb-6 block text-sm font-medium text-[#151311]">
        About Me
      </span>

      <ScrollReveal
        highlightColor=""
        mode="scrub"
        splitBy="words"
        effect="fade"
        stagger={0.05}
        duration={0.8}
        smoothing={0}
        baseOpacity={0.7}
        baseRotation={3}
        baseOffset={0}
        enableBlur
        blurStrength={18}
      >
        Je suis Amine, développeur web passionné par la création de produits digitaux qui allient design, technologie et performance. De la conception d’interfaces intuitives au développement d’applications web complètes, j'aime transformer des idées en expériences digitales concrètes, réfléchies et utiles. Mon expérience dans le développement de projets personnels et professionnels m'a appris à voir au-delà du code, en accordant autant d'importance à l'expérience utilisateur qu'aux objectifs et aux besoins de chaque projet.
      </ScrollReveal>

      {/* Stats */}
      <div className="rule mt-12 grid grid-cols-2 sm:grid-cols-4">
        {[
          [`+4`, "ans d'expérience"],
          ["2", "entreprises"],
          ["15+", "technologies"],
          ["100+", "projets réalisés"],
        ].map(([n, l], i) => (
          <div
            key={l}
            className={`px-3 py-8 text-center sm:px-6 sm:py-10 ${
              i > 0 ? "sm:border-l sm:border-dashed sm:border-neutral-300" : ""
            }`}
          >
            <p className="text-4xl font-semibold">{n}</p>
            <p className="mt-1 text-sm text-neutral-500">{l}</p>
          </div>
        ))}
      </div>

      {/* Stack marquee */}
      <div className="rule overflow-hidden py-8 sm:py-12">
        <div className="marquee flex w-max text-sm font-medium text-neutral-400">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-10 pr-10">
              {s}
              <span className="text-neutral-300">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
