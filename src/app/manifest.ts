import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RSINC Digital",
    short_name: "RSINC",
    description:
      "Agence digitale ROI-first : web, mobile, Mobile Money et automatisation.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#2CB834",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
