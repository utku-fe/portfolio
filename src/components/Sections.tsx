import type { ReactNode } from 'react'
import { useI18n } from '../i18n'
import { profile, projects } from '../profile'
import { ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-16">
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

const primaryBtn =
  'inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
const secondaryBtn =
  'inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'

/** Icon links under the hero buttons, so contact details are visible without scrolling. */
function SocialLinks() {
  const { t } = useI18n()
  const links = [
    { href: profile.github, label: 'GitHub', icon: <GitHubIcon /> },
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    profile.email && { href: `mailto:${profile.email}`, label: t.contact.email, icon: <MailIcon /> },
  ].filter((l) => !!l)

  return (
    <ul className="mt-6 flex justify-center gap-2 md:justify-start">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target={l.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={l.label}
            title={l.label}
            className="inline-flex size-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Hero() {
  const { t } = useI18n()
  return (
    <section id="top" className="flex flex-col-reverse items-center gap-10 py-16 sm:py-24 md:flex-row md:justify-between">
      <div className="max-w-xl text-center md:text-left">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden />
          {t.hero.available}
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="block text-lg font-medium text-slate-500 dark:text-slate-400">{t.hero.greeting}</span>
          {profile.name}
        </h1>
        <p className="mt-2 text-xl font-semibold text-indigo-600 dark:text-indigo-400">{t.hero.role}</p>
        <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">{t.hero.intro}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#projects" className={primaryBtn}>
            {t.hero.primary}
          </a>
          <a href="#contact" className={secondaryBtn}>
            {t.hero.secondary}
          </a>
        </div>
        <SocialLinks />
      </div>
      <img
        src={profile.photo}
        alt={t.hero.photoAlt}
        width={224}
        height={224}
        className="size-44 shrink-0 rounded-full object-cover shadow-xl ring-4 ring-white sm:size-56 dark:ring-slate-800"
      />
    </section>
  )
}

export function About() {
  const { t } = useI18n()
  return (
    <Section id="about" title={t.about.title}>
      <div className="max-w-3xl space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
        {t.about.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  )
}

export function Skills() {
  const { t } = useI18n()
  return (
    <Section id="skills" title={t.skills.title}>
      <div className="grid gap-6 sm:grid-cols-2">
        {t.skills.groups.map((g) => (
          <div key={g.name} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
            <h3 className="mb-3 font-semibold">{g.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-md bg-slate-100 px-2.5 py-1 text-sm dark:bg-slate-800">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Projects() {
  const { t } = useI18n()
  return (
    <Section id="projects" title={t.projects.title}>
      <div className="space-y-6">
        {projects.map((p) => {
          const copy = t.projects.items[p.id]
          return (
            <article
              key={p.id}
              className="rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50 to-white p-6 sm:p-8 dark:border-slate-800 dark:from-indigo-950/40 dark:to-slate-950"
            >
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{copy.summary}</p>
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {copy.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
                {p.tech.map((x) => (
                  <li key={x} className="rounded-md bg-white px-2 py-0.5 text-xs font-medium ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={p.demo} target="_blank" rel="noreferrer" className={primaryBtn}>
                  {t.projects.demo} <ExternalIcon />
                </a>
                <a href={p.source} target="_blank" rel="noreferrer" className={secondaryBtn}>
                  <GitHubIcon width={16} height={16} /> {t.projects.source}
                </a>
              </div>
            </article>
          )
        })}
        <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400">
          {t.projects.more} <ExternalIcon />
        </a>
      </div>
    </Section>
  )
}

export function Contact() {
  const { t } = useI18n()
  const links = [
    profile.email && { href: `mailto:${profile.email}`, label: t.contact.email, icon: <MailIcon /> },
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedInIcon /> },
    { href: profile.github, label: 'GitHub', icon: <GitHubIcon /> },
  ].filter((l) => !!l)

  return (
    <Section id="contact" title={t.contact.title}>
      <p className="max-w-2xl text-slate-600 dark:text-slate-300">{t.contact.body}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className={secondaryBtn}>
              {l.icon} {l.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
