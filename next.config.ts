import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/images/**",
        // search مشخص نشده تا query string (مثل ?v=3 برای بی‌اعتبارکردن کش) هم مجاز باشد
      },
    ],
  },
  reactStrictMode: false,
};

export default nextConfig;
