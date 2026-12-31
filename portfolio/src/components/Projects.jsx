import { profile, projects } from '../data/resumeData'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl text-paper md:text-5xl">Projects</h2>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-teal transition-colors hover:text-paper"
              >
                Explore all repositories on GitHub ↗
              </a>
            )}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const validLinks = project.links.filter((link) => link.href && link.href !== '#')
            return (
              <Reveal key={project.title} delay={(i % 2) * 90}>
                <article className="data-card flex h-full flex-col rounded-2xl p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl text-paper">{project.title}</h3>
                      {project.live && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/40 bg-teal/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-teal">
                          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                          Live
                        </span>
                      )}
                    </div>
                    {project.period && (
                      <span className="shrink-0 font-mono text-[11px] text-amber">
                        {project.period}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="rounded-md border border-line bg-panel2 px-2 py-0.5 font-mono text-[11px] text-muted">
                        {s}
                      </span>
                    ))}
                  </div>

                  {project.metrics && project.metrics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md border border-teal/30 bg-teal/10 px-2 py-0.5 font-mono text-[11px] text-teal"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="mt-5 flex-1 space-y-2 text-sm text-muted">
                    {project.points.map((pt, idx) => (
                      <li key={idx} className="flex gap-3 leading-relaxed">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  {validLinks.length > 0 && (
                    <div className="mt-6 flex gap-4 border-t border-line pt-4">
                      {validLinks.map((link) => {
                        const isExternal = /^https?:\/\//.test(link.href)
                        return (
                          <a
                            key={link.label}
                            href={link.href}
                            {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="font-mono text-xs text-amber transition-colors hover:text-paper"
                          >
                            {link.label}
                            {isExternal ? ' ↗' : ''}
                          </a>
                        )
                      })}
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
