import { highlights, profile } from '../data/resumeData'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <h2 className="font-display text-4xl text-paper md:text-5xl">
              Summary
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 font-mono text-sm sm:grid-cols-3">
              <div>
                <dt className="text-muted">Focus</dt>
                <dd className="mt-1 text-paper">AI Eng · RAG · Agentic AI</dd>
              </div>
              <div>
                <dt className="text-muted">Core stack</dt>
                <dd className="mt-1 text-paper">Python · FastAPI · React</dd>
              </div>
              <div>
                <dt className="text-muted">Looking for</dt>
                <dd className="mt-1 text-paper">AI / ML Internship</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {highlights.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70}>
              <div className="data-card rounded-2xl p-5 md:p-6">
                <p className="font-display text-2xl text-amber md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
