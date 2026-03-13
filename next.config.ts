import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  images: {
    domains: ['travelrithm-bucket.s3.ap-northeast-2.amazonaws.com','tong.visitkorea.or.kr'],
  },
  
};

export default nextConfig;
