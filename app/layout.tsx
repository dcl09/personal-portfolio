import type { Metadata } from 'next'
import '@fontsource-variable/manrope'
import { defaultTheme, themeColors } from '@/lib/portfolio'
import './globals.css'
import './fonts.css'

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  title: {
    default: 'Daniel Lobo',
    template: '%s • Daniel Lobo',
  },
  description:
    'Academic projects, experience and education from Daniel, an Informatics and Computing Engineering student at FEUP.',
  robots: { index: false, follow: false },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const initialColors = themeColors[defaultTheme]
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      style={{ backgroundColor: initialColors.bg, colorScheme: defaultTheme }}
    >
      <body>
        {children}
        // Cloudflare Web Analytics
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "582fafac0a29481d9f2900db640f642a"}'
        ></script>
      </body>
    </html>
  )
}
