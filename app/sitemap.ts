import type { MetadataRoute } from "next"

const BASE = "https://www.youngsbrasil.com.br"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/acelerador`, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${BASE}/acelerador-de-vendas/lojas-de-portas`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE}/acelerador-de-vendas/moveis-planejados`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${BASE}/falandocomigo`, changeFrequency: "monthly", priority: 0.7 },
  ]
}
