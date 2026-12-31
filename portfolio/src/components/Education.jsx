import { education, training } from '../data/resumeData'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <h2 className="font-display text-4xl text-paper md:text-5xl">
            Education &amp; Training
          </h2>
        </Reveal>

        <div className="mt-12 space-y-6">
          <Reveal delay={100}>
            <div className="data-card rounded-2xl p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl text-paper">{education.degree}</h3>
                <span className="font-mono text-xs text-muted">{education.period}</span>
              </div>
              <p className="mt-1 text-sm text-teal">{education.school}</p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-muted">{education.score}</span>
                {education.highlight && (
                  <span className="rounded-md border border-amber/40 bg-amber/10 px-2.5 py-0.5 font-mono text-[11px] text-amber">
                    {education.highlight}
                  </span>
                )}
              </div>

              <div className="mt-6 border-t border-line pt-6">
                <p className="font-mono text-xs text-muted">Relevant coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((c) => (
                    <span key={c} className="rounded-md border border-line bg-panel2 px-2.5 py-1 text-xs text-muted">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {training.map((item, i) => (
            <Reveal key={item.program} delay={160 + i * 80}>
              <div className="data-card rounded-2xl p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl text-paper">{item.program}</h3>
                  <span className="font-mono text-xs text-muted">{item.period}</span>
                </div>
                <p className="mt-1 text-sm text-teal">{item.org}</p>
                <ul className="mt-5 space-y-2 text-muted">
                  {item.points.map((pt, idx) => (
                    <li key={idx} className="flex gap-3 leading-relaxed">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {item.link && (
                  <div className="mt-5 border-t border-line pt-4">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-amber transition-colors hover:text-paper"
                    >
                      {item.link.label} ↗
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
