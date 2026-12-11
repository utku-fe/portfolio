import { useEffect, useMemo, useState } from 'react'
import { About, Contact, Hero, Projects, Skills } from './components/Sections'
import { Header } from './components/Header'
import { dictionaries, I18nContext, initialLang, type Lang } from './i18n'

const YEAR = new Date().getFullYear()

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const t = dictionaries[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const value = useMemo(() => ({ lang, t }), [lang, t])

  return (
    <I18nContext.Provider value={value}>
      <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-white"
        >
          {t.skipToContent}
        </a>
        <Header dark={dark} onToggleTheme={() => setDark((d) => !d)} onToggleLang={() => setLang((l) => (l === 'en' ? 'tr' : 'en'))} />
        <main id="main" className="mx-auto max-w-5xl divide-y divide-slate-200 px-5 dark:divide-slate-800">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {YEAR} Utku Nihat Tekin · {t.footer}{' '}
          <a href="https://github.com/utku-fe/portfolio" className="underline hover:text-slate-900 dark:hover:text-white">
            {t.footerSource}
          </a>
        </footer>
      </div>
    </I18nContext.Provider>
  )
}
