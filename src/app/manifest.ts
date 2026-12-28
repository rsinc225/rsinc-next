import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RSINC Digital",
    short_name: "RSINC",
    description:
      "Application Android à votre nom, site lisible sur téléphone, paiement Mobile Money pour vos clients. Depuis Abidjan.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F8F5",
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
