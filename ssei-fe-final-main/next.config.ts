import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/videos/:path*",
          destination: "https://lms.autogpt.tools/pluginfile.php/:path*",
        },
      ],
    };
  },
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '13.234.37.66',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'conv-test-1.s3.ap-south-1.amazonaws.com',
        pathname: '/**',
      }
    ],
  },
  /* config options here */
};

export default nextConfig;
