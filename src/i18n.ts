import { createContext, useContext } from 'react'
import type { ProjectId } from './profile'

export const LANGS = ['en', 'tr'] as const
export type Lang = (typeof LANGS)[number]

const en = {
  skipToContent: 'Skip to content',
  nav: { about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
  toggles: {
    language: 'Türkçe’ye geç',
    toDark: 'Switch to dark theme',
    toLight: 'Switch to light theme',
  },
  hero: {
    available: 'Open to frontend roles',
    greeting: 'Hi, I’m',
    role: 'Frontend Developer',
    intro:
      'I build accessible, well-tested web apps with React and TypeScript. I care about clear interfaces, predictable state and the small details users feel without noticing.',
    primary: 'See my work',
    secondary: 'Get in touch',
    photoAlt: 'Portrait of Utku Nihat Tekin',
  },
  about: {
    title: 'About',
    body: [
      'I enjoy turning messy problems into simple interfaces. My recent work focuses on React and TypeScript, and on the tooling that keeps a codebase healthy: tests with Vitest and Testing Library, CI with GitHub Actions, and automatic deploys on Vercel.',
      'I’m looking for a frontend role where I can ship features end to end, write code others enjoy reading, and keep learning from a strong team.',
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { name: 'Frameworks & libraries', items: ['React', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod', 'Recharts'] },
      { name: 'Testing & tooling', items: ['Vitest', 'Testing Library', 'Vite', 'Git', 'GitHub Actions', 'Vercel'] },
      { name: 'Practices', items: ['Accessibility (WCAG)', 'Responsive design', 'Performance', 'Code review'] },
    ],
  },
  projects: {
    title: 'Projects',
    demo: 'Live demo',
    source: 'Source code',
    items: {
      'job-tracker': {
        summary:
          'A drag-and-drop board for tracking job applications, with weekly response and interview stats. No sign-up: data stays in the browser.',
        highlights: [
          'Accessible drag-and-drop: every action also works from the keyboard and with a screen reader',
          '18 unit, component and integration tests, run in CI on every push',
          'Charts lazy-loaded to keep them off the initial load',
        ],
      },
    } satisfies Record<ProjectId, { summary: string; highlights: string[] }>,
    more: 'More projects on GitHub',
  },
  contact: {
    title: 'Contact',
    body: 'I’m open to frontend developer roles. The fastest way to reach me is below.',
    email: 'Email',
  },
  footer: 'Built with React, TypeScript and Tailwind CSS.',
  footerSource: 'Source',
}

export type Dictionary = typeof en

/** Typed against the English dictionary: a missing or extra key is a compile error. */
const tr: Dictionary = {
  skipToContent: 'İçeriğe geç',
  nav: { about: 'Hakkımda', skills: 'Yetenekler', projects: 'Projeler', contact: 'İletişim' },
  toggles: {
    language: 'Switch to English',
    toDark: 'Koyu temaya geç',
    toLight: 'Açık temaya geç',
  },
  hero: {
    available: 'Frontend pozisyonlarına açığım',
    greeting: 'Merhaba, ben',
    role: 'Frontend Developer',
    intro:
      'React ve TypeScript ile erişilebilir ve test edilmiş web uygulamaları geliştiriyorum. Anlaşılır arayüzlere, öngörülebilir state yönetimine ve kullanıcının fark etmeden hissettiği küçük detaylara önem veriyorum.',
    primary: 'Projelerime göz at',
    secondary: 'İletişime geç',
    photoAlt: 'Utku Nihat Tekin’in portresi',
  },
  about: {
    title: 'Hakkımda',
    body: [
      'Karmaşık problemleri sade arayüzlere dönüştürmeyi seviyorum. Son dönemde React ve TypeScript ile, bir kod tabanını sağlıklı tutan araçlar üzerine çalışıyorum: Vitest ve Testing Library ile testler, GitHub Actions ile CI ve Vercel ile otomatik deploy.',
      'Özellikleri baştan sona geliştirebileceğim, okunması keyifli kod yazabileceğim ve güçlü bir ekipten öğrenmeye devam edebileceğim bir frontend pozisyonu arıyorum.',
    ],
  },
  skills: {
    title: 'Yetenekler',
    groups: [
      { name: 'Diller', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { name: 'Framework ve kütüphaneler', items: ['React', 'Tailwind CSS', 'Zustand', 'React Hook Form', 'Zod', 'Recharts'] },
      { name: 'Test ve araçlar', items: ['Vitest', 'Testing Library', 'Vite', 'Git', 'GitHub Actions', 'Vercel'] },
      { name: 'Yaklaşımlar', items: ['Erişilebilirlik (WCAG)', 'Responsive tasarım', 'Performans', 'Code review'] },
    ],
  },
  projects: {
    title: 'Projeler',
    demo: 'Canlı demo',
    source: 'Kaynak kod',
    items: {
      'job-tracker': {
        summary:
          'İş başvurularını takip etmek için sürükle-bırak destekli bir pano; haftalık yanıt ve mülakat istatistikleriyle. Üyelik gerekmez, veriler tarayıcıda kalır.',
        highlights: [
          'Erişilebilir sürükle-bırak: her işlem klavyeyle ve ekran okuyucuyla da yapılabiliyor',
          'Her push’ta CI’da çalışan 18 birim, bileşen ve entegrasyon testi',
          'Grafikler ilk yüklemeyi yavaşlatmasın diye sonradan (lazy) yükleniyor',
        ],
      },
    },
    more: 'Diğer projeler GitHub’da',
  },
  contact: {
    title: 'İletişim',
    body: 'Frontend developer pozisyonlarına açığım. Bana en hızlı aşağıdan ulaşabilirsiniz.',
    email: 'E-posta',
  },
  footer: 'React, TypeScript ve Tailwind CSS ile geliştirildi.',
  footerSource: 'Kaynak kod',
}

export const dictionaries: Record<Lang, Dictionary> = { en, tr }

export function initialLang(): Lang {
  const lang = document.documentElement.lang
  return (LANGS as readonly string[]).includes(lang) ? (lang as Lang) : 'en'
}

export const I18nContext = createContext<{ lang: Lang; t: Dictionary }>({ lang: 'en', t: en })

export const useI18n = () => useContext(I18nContext)
