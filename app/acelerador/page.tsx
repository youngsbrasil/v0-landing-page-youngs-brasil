import type { Metadata } from "next"
import Link from "next/link"
import "@/components/acelerador/acelerador.css"
import { AceleradorFooter, AceleradorHeader, Arrow, WhatsAppFab } from "@/components/acelerador/chrome"
import { WhatsAppLink } from "@/components/acelerador/whatsapp-link"

const ORIGEM = "acelerador"

export const metadata: Metadata = {
  title: "Acelerador de Vendas — HUB de soluções com IA para vender mais | Young's Brasil",
  description:
    "Um HUB de soluções integradas com uso profissional de IA para alavancar as vendas de pequenos e médios negócios: tráfego pago, CRM com IA, gestão e treinamento de vendas.",
  alternates: {
    canonical: "https://www.youngsbrasil.com.br/acelerador",
  },
  openGraph: {
    title: "Acelerador de Vendas — HUB de soluções com IA para vender mais | Young's Brasil",
    description:
      "Um HUB de soluções integradas com uso profissional de IA para alavancar as vendas de pequenos e médios negócios.",
    url: "https://www.youngsbrasil.com.br/acelerador",
    siteName: "Young's Brasil",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og-image.png", alt: "Acelerador de Vendas — Young's Brasil" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acelerador de Vendas — HUB de soluções com IA para vender mais | Young's Brasil",
    description:
      "Um HUB de soluções integradas com uso profissional de IA para alavancar as vendas de pequenos e médios negócios.",
    images: ["/og-image.png"],
  },
}

const solucoes = [
  {
    nome: "Gestão de tráfego pago",
    texto: "Campanhas geridas com foco em geração de leads para vendas, não em clique vazio.",
  },
  {
    nome: "Growth Hacking para captação de leads",
    texto: "Experimentos e canais de captação para encher o funil de quem está pronto para comprar.",
  },
  {
    nome: "Ferramentas de gestão",
    texto: "Painéis e números do funil inteiro, para decidir com dado e não com achismo.",
  },
  {
    nome: "CRM com IA ativo",
    texto: "Lead organizado, resposta imediata, qualificação e follow-up sem depender da memória de ninguém.",
  },
  {
    nome: "Treinamento de vendas",
    texto: "Equipe preparada para transformar orçamento e atendimento em venda fechada.",
  },
  {
    nome: "Ferramentas de conversão e nutrição de leads",
    texto: "Cadências que acompanham quem ainda não decidiu, até o momento certo de fechar.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Acelerador de Vendas",
  description:
    "Um HUB de soluções integradas e com uso profissional de IA, com o objetivo de alavancar as vendas de pequenos e médios negócios.",
  provider: {
    "@type": "Organization",
    name: "Young's Brasil",
    url: "https://www.youngsbrasil.com.br",
  },
  areaServed: "BR",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Pequenos e médios negócios",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Soluções do Acelerador de Vendas",
    itemListElement: solucoes.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.nome },
    })),
  },
  url: "https://www.youngsbrasil.com.br/acelerador",
}

export default function AceleradorPage() {
  return (
    <div className="acel">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AceleradorHeader
        origem={ORIGEM}
        nav={[
          { href: "#solucoes", label: "Soluções" },
          { href: "#como-funciona", label: "Como funciona" },
          { href: "#segmentos", label: "Segmentos" },
        ]}
      />

      <main>
        <section className="hub-hero">
          <div className="wrap">
            <span className="lbl">
              <Arrow /> Young&apos;s Brasil · Marketing focado em vendas desde 2004
            </span>
            <h1>Acelerador de Vendas</h1>
            <p className="def">
              Um <b>HUB de soluções integradas</b> e com <b>uso profissional de IA</b>, com o
              objetivo de alavancar as vendas de <b>pequenos e médios negócios</b>.
            </p>
            <div className="hero-ctas">
              <WhatsAppLink origem={ORIGEM} cta="hero" className="btn btn-dark">
                Ver o CRM funcionando <Arrow />
              </WhatsAppLink>
              <a className="sec" href="#solucoes">
                Conhecer as soluções
              </a>
            </div>
          </div>
        </section>

        <section className="blk" id="solucoes">
          <div className="wrap">
            <div className="sec-h">
              <h2>Soluções oferecidas</h2>
              <span className="lbl">Seis frentes, um sistema</span>
            </div>
            <div className="sol">
              {solucoes.map((s, i) => (
                <div className="item" key={s.nome}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.nome}</h3>
                  <p>{s.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="blk sys" id="como-funciona">
          <div className="wrap">
            <div className="sec-h">
              <h2>Como funciona junto</h2>
              <span className="lbl">Do lead à venda</span>
            </div>
            <div className="flow">
              <div className="f">
                <span className="n">1</span>
                <h3>Captação</h3>
                <p>Tráfego pago e growth hacking trazem quem está procurando comprar.</p>
              </div>
              <div className="f">
                <span className="n">2</span>
                <h3>CRM com IA</h3>
                <p>O lead entra organizado, é respondido na hora e qualificado.</p>
              </div>
              <div className="f">
                <span className="n">3</span>
                <h3>Conversão e nutrição</h3>
                <p>Follow-up acompanha quem compara e pensa, até fechar.</p>
              </div>
              <div className="f">
                <span className="n">4</span>
                <h3>Gestão</h3>
                <p>Você enxerga o funil inteiro e sabe onde investir mais.</p>
              </div>
              <div className="f">
                <span className="n">5</span>
                <h3>Treinamento</h3>
                <p>A equipe vende melhor com processo, argumento e número.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="who">
          <div className="wrap">
            <h2>Feito para quem vende por orçamento e atendimento.</h2>
            <div>
              <p>
                Pequenos e médios negócios perdem venda do mesmo jeito: o pedido chega e demora a
                ser respondido, a proposta sai e ninguém retorna, e o dono decide sem números.
              </p>
              <p>
                <b>
                  O Acelerador junta captação, CRM com IA, gestão e treinamento para que nenhum
                  cliente pronto para comprar esfrie esperando resposta.
                </b>
              </p>
            </div>
          </div>
        </section>

        <section className="blk" id="segmentos">
          <div className="wrap">
            <div className="sec-h">
              <h2>Segmentos atendidos</h2>
              <span className="lbl">Comece pelo seu</span>
            </div>
            <div className="seg-card">
              <div>
                <span className="lbl">Portas · Pisos · Ferragens</span>
                <h3>Para lojas de portas, pisos e ferragens</h3>
                <p>
                  Veja como o Acelerador funciona no setor de portas, pisos, madeiras e ferragens —
                  com empresas do segmento que já trabalham com a Young&apos;s Brasil.
                </p>
              </div>
              <Link href="/acelerador-de-vendas/lojas-de-portas" className="btn btn-neon">
                Ver a página do segmento <Arrow />
              </Link>
            </div>
          </div>
        </section>

        <section className="cta" id="contato">
          <div className="wrap">
            <div>
              <span className="lbl">Demonstração sem compromisso</span>
              <h2>Veja o CRM do Acelerador funcionando ao vivo.</h2>
              <p>
                Em uma conversa rápida mostramos o lead entrando, a IA qualificando e o follow-up
                acontecendo — no fluxo de um negócio como o seu.
              </p>
              <WhatsAppLink origem={ORIGEM} cta="cta-final" className="btn btn-dark">
                Agendar pelo WhatsApp <Arrow />
              </WhatsAppLink>
            </div>
            <div className="contact">
              <b>Anderson Youngs</b>
              <br />
              Young&apos;s Brasil
              <br />
              <a href="tel:+5511950234464">(11) 95023-4464</a>
              <br />
              <a href="https://www.youngsbrasil.com.br">youngsbrasil.com.br</a>
            </div>
          </div>
        </section>
      </main>

      <AceleradorFooter />
      <WhatsAppFab origem={ORIGEM} />
    </div>
  )
}
