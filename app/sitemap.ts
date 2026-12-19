import type { MetadataRoute } from "next";

const baseUrl = "https://scanteca.vercel.app";

// Apenas rotas públicas reais. Áreas autenticadas, admin, API e vitrines
// compartilhadas ficam fora do sitemap (e bloqueadas no robots).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/manifesto`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/termos`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
