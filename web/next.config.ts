import type { NextConfig } from 'next'
import { createMDX } from 'fumadocs-mdx/next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['macbook-air-lenix.local'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        port: '',
        pathname: '/vi/**/**/**.jpg',
      },
    ],
  },
}

export default createMDX()(nextConfig)
