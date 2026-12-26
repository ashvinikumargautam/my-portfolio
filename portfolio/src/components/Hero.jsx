import { education, profile } from '../data/resumeData'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-6 pt-24"
    >
      <div className="mx-auto grid w-full max-w-content gap-10">
        {/* Who Am I */}
        <Reveal>
          <p className="font-mono text-sm text-teal">
            <span className="text-muted">$</span> whoami
          </p>
        </Reveal>

        {/* Name + Profile Image */}
        <Reveal delay={80}>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            {/* Name */}
            <h1 className="rainbow-text font-display text-[13vw] font-medium leading-[0.92] tracking-tight sm:text-7xl md:text-8xl">
              Ashvini Kumar
              <br />
              Gautam
            </h1>

            {/* Profile Image */}
            <div className="rainbow-ring shrink-0 rounded-full p-1 shadow-2xl shadow-purple-500/20">
              <img
                src={`${import.meta.env.BASE_URL}profile.jpg`}
                alt={profile.name}
                className="h-40 w-40 rounded-full border-4 border-ink object-cover transition-transform duration-300 hover:scale-105 sm:h-48 sm:w-48 md:h-56 md:w-56"
              />
            </div>
          </div>
        </Reveal>

        {/* Description + Buttons */}
        <Reveal delay={160}>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              {profile.role} building retrieval-augmented applications, AI
              chatbots, and full-stack software with Python, LangChain, FastAPI,
              and React — turning messy data into systems that reason, retrieve,
              and ship.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                View projects
              </a>

              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Ashvini_Kumar_Gautam_Resume.pdf"
                className="rounded-full border border-teal/50 px-6 py-3 text-sm text-teal transition-colors hover:border-teal hover:bg-teal/10"
              >
                Download Resume ↓
              </a>

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
                >
                  GitHub ↗
                </a>
              )}

              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
                >
                  LinkedIn ↗
                </a>
              )}

              <a
                href="#contact"
                className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
              >
                Contact
              </a>
            </div>
          </div>
        </Reveal>

        {/* Bottom Information */}
        <Reveal delay={240}>
          <div className="flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 font-mono text-xs text-muted">
            <span>{profile.location}</span>
            <span className="hidden sm:inline">
              B.Tech CSE, {education.period}
            </span>
            <span className="hidden sm:inline">
              {education.score.replace(':', '')}
              {education.highlight ? ` · ${education.highlight}` : ''}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
