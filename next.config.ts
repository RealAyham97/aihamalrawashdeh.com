import type { NextConfig } from "next";
import { resumeRequest } from "./content/contact";

const config: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ],
    },
  ],
  // The CV used to live at these addresses, and Google still lists them.
  redirects: async () =>
    ["/Aiham%20AlRawashdeh%20CV.pdf", "/Ayham_AlRawashdeh_CV.pdf"].map((source) => ({
      source,
      destination: resumeRequest.href,
      permanent: true,
    })),
};

export default config;
