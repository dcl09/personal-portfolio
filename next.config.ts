import type { NextConfig } from 'next'

const config: NextConfig = {
  agentRules: false,
  devIndicators: false,
  poweredByHeader: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  ...(process.env.STATIC_EXPORT === '1'
    ? {
        output: 'export',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
}

export default config
