import type { MetadataRoute } from "next";
import { business, pwa } from "@/content";
import { show } from "@/lib/facts";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: show(business.name) as string,
    short_name: pwa.shortName,
    description: pwa.description,
    start_url: "/",
    display: "browser",
    background_color: pwa.themeLight,
    theme_color: pwa.themeLight,
    icons: [{ src: "/icon.png", sizes: "any", type: "image/png" }],
  };
}
