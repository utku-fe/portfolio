import { useI18n } from '../i18n'
import { MoonIcon, SunIcon } from './Icons'

interface Props {
  dark: boolean
  onToggleTheme: () => void
  onToggleLang: () => void
}

const iconButton =
  'inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-slate-200 px-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800'

export function Header({ dark, onToggleTheme, onToggleLang }: Props) {
  const { lang, t } = useI18n()
  const sections = ['about', 'skills', 'projects', 'contact'] as const

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
        <a href="#top" className="mr-auto font-bold tracking-tight">
          Utku<span className="text-indigo-600 dark:text-indigo-400">.</span>
        </a>
        <nav aria-label="Main" className="hidden sm:block">
          <ul className="flex gap-5 text-sm text-slate-600 dark:text-slate-300">
            {sections.map((s) => (
              <li key={s}>
                <a href={`#${s}`} className="hover:text-slate-900 dark:hover:text-white">
                  {t.nav[s]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={onToggleLang} className={iconButton} aria-label={t.toggles.language}>
          {/* Shows the language you switch to. */}
          {lang === 'en' ? 'TR' : 'EN'}
        </button>
        <button type="button" onClick={onToggleTheme} className={iconButton} aria-label={dark ? t.toggles.toLight : t.toggles.toDark}>
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
