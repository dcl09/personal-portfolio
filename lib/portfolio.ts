export type Theme = 'light' | 'dark'

export const defaultTheme: Theme = 'dark'

export const themeColors: Record<Theme, Record<string, string>> = {
  light: {
    bg: '#eef3fc',
    surface: '#f9fbff',
    ink: '#121358',
    muted: '#444c73',
    accent: '#232F72',
    wash: '#c0d5ee',
    secondary: '#dce8fa',
    line: '#8594b5',
  },
  dark: {
    bg: '#121633',
    surface: '#1b2454',
    ink: '#E3F2FD',
    muted: '#c1cfe7',
    accent: '#b8d8f5',
    wash: '#232F72',
    secondary: '#2F578A',
    line: '#788db3',
  },
}

export const contact = {
  github: 'https://github.com/dcl09',
  linkedin: 'https://www.linkedin.com/in/daniel-lobo-758051330/',
  email: null,
  cv: process.env.NEXT_PUBLIC_CV_URL || null,
} as {
  github: string | null
  linkedin: string | null
  email: string | null
  cv: string | null
}
