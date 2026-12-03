import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kashif Ansari — Engineering Portfolio",
    short_name: "Kashif Ansari",
    description: "AI systems, secure infrastructure, and full-stack engineering.",
    start_url: "/",
    display: "standalone",
    background_color: "#090c0d",
    theme_color: "#090c0d",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
