# Portfolio · Utku Nihat Tekin

[![CI](https://github.com/utku-fe/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/utku-fe/portfolio/actions/workflows/ci.yml)

**Live:** [utkutekin.dev](https://utkutekin.dev)

My personal site: who I am, what I build and how to reach me. Bilingual (English / Türkçe) with light and dark themes.

## Features

- **English / Turkish toggle**: remembers your choice, defaults to your browser language and updates `<html lang>` for screen readers and search engines ([`i18n.ts`](src/i18n.ts))
- **Light / dark toggle**: follows the system setting on first visit ([`App.tsx`](src/App.tsx))
- **No flash on load**: theme and language are applied by a tiny inline script before React renders ([`index.html`](index.html))
- **Accessible**: semantic landmarks, skip link, labelled toggles, visible focus states, respects reduced motion
- **One place for personal data**: links and projects live in [`profile.ts`](src/profile.ts); an empty link is hidden

## Key decisions

| Decision | Why |
|---|---|
| **No i18n library** | Two languages and ~40 strings. A typed dictionary plus React context is ~20 lines, adds 0 KB, and the Turkish dictionary is typed against the English one, so a missing key fails the build. |
| **Toggle shows the target language** (`TR` on the English page) | It reads as an action, not a state, which is what users expect from a language switch. |
| **Theme via a `dark` class on `<html>`** | Lets the pre-render script and Tailwind's `dark:` variant share one source of truth. |

## Tests

```bash
npm test
```

Covers the language and theme toggles and their persistence, the initial language, project links, hidden empty contact links, and that both dictionaries have identical keys ([`App.test.tsx`](src/App.test.tsx)). CI runs lint, type-check, tests and build on every push.

## Run it locally

```bash
npm install
npm run dev
```

## License

[MIT](LICENSE)
