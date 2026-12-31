import { achievements } from '../data/resumeData'
import Reveal from './Reveal'

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <h2 className="font-display text-4xl text-paper md:text-5xl">
            Achievements
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5">
          {achievements.map((item, i) => (
            <Reveal key={item.name} delay={i * 80}>
              <article className="data-card relative overflow-hidden rounded-2xl p-6 md:p-7">
                <span
                  className="absolute inset-y-0 left-0 w-1 bg-amber/70"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg leading-snug text-paper md:text-xl">
                    {item.name}
                  </h3>
                  <span className="font-mono text-xs text-amber">{item.year}</span>
                </div>

                <p className="mt-2 text-sm text-muted">{item.detail}</p>
                {item.link && (
                  <div className="mt-4">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-teal transition-colors hover:text-paper"
                    >
                      {item.link.label} ↗
                    </a>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
