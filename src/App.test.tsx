import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'
import { dictionaries } from './i18n'

describe('App', () => {
  it('switches between English and Turkish and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Türkçe’ye geç' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Projeler' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('tr')
    expect(localStorage.getItem('lang')).toBe('tr')

    await user.click(screen.getByRole('button', { name: 'Switch to English' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeInTheDocument()
  })

  it('toggles dark mode on the html element and remembers it', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('starts in the language set on <html> before load', () => {
    document.documentElement.lang = 'tr'
    render(<App />)
    expect(screen.getByRole('heading', { level: 2, name: 'Hakkımda' })).toBeInTheDocument()
  })

  it('links the project demo and source', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /Live demo/ })).toHaveAttribute('href', 'https://job-tracker-zeta-rust.vercel.app')
    expect(screen.getByRole('link', { name: /Source code/ })).toHaveAttribute('href', 'https://github.com/utku-fe/job-tracker')
  })

  it('shows email and LinkedIn in the hero and in the contact section', () => {
    render(<App />)
    const email = screen.getAllByRole('link', { name: /Email/ })
    const linkedin = screen.getAllByRole('link', { name: /LinkedIn/ })
    expect(email).toHaveLength(2)
    expect(linkedin).toHaveLength(2)
    email.forEach((l) => expect(l).toHaveAttribute('href', 'mailto:tekinnihatutku@gmail.com'))
    linkedin.forEach((l) => expect(l).toHaveAttribute('href', 'https://www.linkedin.com/in/utkutekin/'))
  })
})

describe('translations', () => {
  const flatten = (o: object, prefix = ''): string[] =>
    Object.entries(o).flatMap(([k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v) ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`],
    )

  it('have the same keys in both languages', () => {
    expect(flatten(dictionaries.tr).sort()).toEqual(flatten(dictionaries.en).sort())
  })

  it('have no empty strings', () => {
    const strings = JSON.stringify(dictionaries)
    expect(strings).not.toContain('""')
  })
})
