import { certifications } from '../data/resumeData'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <h2 className="font-display text-4xl text-paper md:text-5xl">Certifications</h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 80}>
              <div className="data-card flex h-full flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg leading-snug text-paper">{cert.name}</h3>
                    <span className="shrink-0 font-mono text-xs text-amber">{cert.year}</span>
                  </div>
                  <p className="mt-2 text-sm text-teal">{cert.issuer}</p>
                  {cert.detail && (
                    <p className="mt-2 text-xs leading-relaxed text-muted">{cert.detail}</p>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
