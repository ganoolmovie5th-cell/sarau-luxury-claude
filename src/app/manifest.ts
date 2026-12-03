import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarau Luxury",
    short_name: "Sarau",
    description: "Paket gathering dan event outdoor Sarau Luxury.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F0E8",
    theme_color: "#2D6A4F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
