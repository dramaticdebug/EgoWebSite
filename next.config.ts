import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  turbopack: {} // Silence Turbopack error when using webpack-based plugins
}

export default nextConfig
