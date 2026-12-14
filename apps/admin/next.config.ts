import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // packages/* нь build хийгдээгүй .tsx файлууд тул Next өөрөө compile хийнэ
  transpilePackages: ["@venue/ui", "@venue/shell"],
}

export default nextConfig
