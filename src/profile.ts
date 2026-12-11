/** Personal details in one place. Leave a link empty to hide it. */
export const profile = {
  name: 'Utku Nihat Tekin',
  photo: '/avatar.jpg',
  github: 'https://github.com/utku-fe',
  linkedin: '', // e.g. https://www.linkedin.com/in/your-name
  email: '', // e.g. you@example.com
}

export const projects = [
  {
    id: 'job-tracker',
    name: 'Job Tracker',
    demo: 'https://job-tracker-zeta-rust.vercel.app',
    source: 'https://github.com/utku-fe/job-tracker',
    tech: ['React 19', 'TypeScript', 'Zustand', 'dnd-kit', 'React Hook Form', 'Zod', 'Recharts', 'Vitest', 'GitHub Actions'],
  },
] as const

export type ProjectId = (typeof projects)[number]['id']
