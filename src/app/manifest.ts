import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Buy Verified Cloud Accounts`,
    short_name: SITE.name,
    description: "Buy 100% verified, ready-to-use cloud accounts for AWS, Google Cloud, Azure, DigitalOcean, Linode, and Hetzner.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
