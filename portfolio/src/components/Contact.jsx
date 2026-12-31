import { profile } from '../data/resumeData'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-28">
      <div className="mx-auto max-w-content">
        <Reveal>
          <h2 className="font-display text-4xl text-paper md:text-5xl">
            Let's build something with data.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Open to AI Engineering, Generative AI, and Machine Learning
            internships. Reach out directly — I usually reply within a day.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              {profile.email}
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Ashvini_Kumar_Gautam_Resume.pdf"
              className="rounded-full border border-teal/50 px-6 py-3 text-sm text-teal transition-colors hover:border-teal hover:bg-teal/10"
            >
              Download Resume ↓
            </a>
            <a
              href={`tel:${profile.phone.replace(/-/g, '')}`}
              className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
            >
              {profile.phone}
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
              >
                LinkedIn
              </a>
            )}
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
            {profile.agensi && (
              <a
                href={profile.agensi}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-6 py-3 text-sm text-paper transition-colors hover:border-teal/60"
              >
                Agensi.io ↗
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
