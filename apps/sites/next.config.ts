import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // packages/* нь build хийгдээгүй .tsx файлууд тул Next өөрөө compile хийнэ
  transpilePackages: ["@venue/ui"],
}

export default nextConfig
