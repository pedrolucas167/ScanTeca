import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/manifesto", "/privacidade", "/termos"],
      disallow: [
        "/admin",
        "/api",
        "/books",
        "/clubes",
        "/configuracoes",
        "/descobrir",
        "/diario",
        "/feed",
        "/jornada",
        "/leitura",
        "/manual-add",
        "/oracle",
        "/perfil",
        "/rota",
        "/scanner",
        "/search-add",
        "/shared",
        "/sign-in",
        "/sign-up",
      ],
    },
    sitemap: "https://scanteca.vercel.app/sitemap.xml",
  };
}
