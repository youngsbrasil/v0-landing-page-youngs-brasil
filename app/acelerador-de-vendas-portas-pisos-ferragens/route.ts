import { readFileSync } from "node:fs"
import { join } from "node:path"

export const dynamic = "force-static"

export function GET() {
  const htmlPath = join(
    process.cwd(),
    "app",
    "acelerador-de-vendas-portas-pisos-ferragens",
    "approved-source.html",
  )
  const html = readFileSync(htmlPath, "utf8")
  const structuredData = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Acelerador de Vendas para portas, pisos e ferragens",
    provider: {
      "@type": "Organization",
      name: "Young's Brasil",
      url: "https://www.youngsbrasil.com.br",
    },
    audience: {
      "@type": "Audience",
      audienceType: "Fabricantes e lojas de portas, pisos e ferragens",
    },
    serviceType: "Tráfego pago, CRM com automação e IA, marketing estratégico e agentes de IA",
    url: "https://www.youngsbrasil.com.br/acelerador-de-vendas-portas-pisos-ferragens",
  })}</script>`
  const analytics = `<script async src="https://www.googletagmanager.com/gtag/js?id=G-7515S9W1P6"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-7515S9W1P6');
    </script>`
  const tracking = `<script>
    document.addEventListener("click", function (event) {
      const link = event.target.closest("a.js-whatsapp-acelerador");
      if (!link) return;
      const params = { origem: "landing_acelerador_vendas_portas_pisos_ferragens" };
      if (typeof window.gtag === "function") {
        window.gtag("event", "clique_whatsapp", params);
      } else {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "clique_whatsapp", ...params });
      }
    });
  </script>`

  return new Response(html.replace("</head>", `${structuredData}${analytics}${tracking}</head>`), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=63072000",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    },
  })
}
