import type { Metadata } from "next"
import Link from "next/link"
import "@/components/acelerador/acelerador.css"
import { AceleradorFooter, AceleradorHeader, Arrow, WhatsAppFab } from "@/components/acelerador/chrome"
import { WhatsAppLink } from "@/components/acelerador/whatsapp-link"

const ORIGEM = "acelerador-de-vendas/moveis-planejados"

export const metadata: Metadata = {
  title: "Acelerador de Vendas para móveis planejados e marcenarias | Young's Brasil",
  description:
    "Tráfego pago, CRM com IA e gestão comercial em um único sistema para lojas de móveis planejados e marcenarias sob medida. Agende uma demonstração do CRM ao vivo.",
  alternates: {
    canonical: "https://www.youngsbrasil.com.br/acelerador-de-vendas/moveis-planejados",
  },
  openGraph: {
    title: "Acelerador de Vendas | Young's Brasil",
    description:
      "Quem responde primeiro, fecha o projeto. Sistema de vendas para móveis planejados e marcenarias sob medida.",
    url: "https://www.youngsbrasil.com.br/acelerador-de-vendas/moveis-planejados",
    siteName: "Young's Brasil",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/acelerador-planejados-hero.jpg", alt: "Acelerador de Vendas Young's Brasil para móveis planejados e marcenarias" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acelerador de Vendas para móveis planejados e marcenarias | Young's Brasil",
    description:
      "Tráfego pago, CRM com IA e gestão comercial em um único sistema para lojas de móveis planejados e marcenarias sob medida.",
    images: ["/images/acelerador-planejados-hero.jpg"],
  },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Acelerador de Vendas para móveis planejados e marcenarias",
  serviceType: "Tráfego pago, CRM com automação e IA, marketing estratégico para vendas e agentes de IA",
  provider: {
    "@type": "Organization",
    name: "Young's Brasil",
    url: "https://www.youngsbrasil.com.br",
  },
  areaServed: "BR",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Lojas de móveis planejados e marcenarias sob medida",
  },
  url: "https://www.youngsbrasil.com.br/acelerador-de-vendas/moveis-planejados",
}

export default function MoveisPlanejadosPage() {
  return (
    <div className="acel">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AceleradorHeader
        origem={ORIGEM}
        nav={[
          { href: "#problema", label: "O problema" },
          { href: "#sistema", label: "O sistema" },
          { href: "#como", label: "Como começa" },
        ]}
      />

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="hero-txt">
              <div>
                <span className="lbl">
                  <Arrow /> Para lojas de móveis planejados e marcenarias sob medida
                </span>
                <h1>Quem responde primeiro, fecha o projeto.</h1>
              </div>
              <div>
                <p>
                  O Acelerador de Vendas junta <b>tráfego pago, CRM com IA e gestão comercial</b> em
                  um único sistema: o pedido de projeto chega, é respondido na hora e acompanhado
                  até virar contrato assinado.
                </p>
                <div className="hero-ctas">
                  <WhatsAppLink origem={ORIGEM} cta="hero" className="btn btn-dark">
                    Ver o CRM funcionando <Arrow />
                  </WhatsAppLink>
                  <a className="sec" href="#sistema">
                    Como funciona
                  </a>
                  <a className="sec" href="/acelerador-de-vendas-moveis-planejados-apresentacao.pdf" download>
                    Baixar apresentação em PDF
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-img">
              {/* Foto do setor de móveis planejados, em /images/acelerador-planejados-hero.jpg */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/acelerador-planejados-hero.jpg" alt="Cozinha planejada premium integrada a living, marcenaria em madeira e verde-escuro" />
              <span className="cap lbl">Cozinhas · Closets · Ambientes sob medida</span>
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Experiência">
          <div className="wrap">
            <div className="proof-top">
              <div className="big">
                <small>desde</small>2004
              </div>
              <p>
                marketing focado em vendas, com experiência comprovada no setor de construção e
                acabamento.
                <span>Young&apos;s Brasil — estratégia, tráfego e CRM trabalhando para vender.</span>
              </p>
            </div>
            <div className="clients-h">
              <p className="lbl">Empresas de construção e acabamento que já atendemos</p>
              <span>Portas · Madeiras · Acabamento</span>
            </div>
            <ul className="clients">
              <li>Ideal Madeiras</li>
              <li>ByHouse</li>
              <li>Portart</li>
              <li>A Eterna Portas Sob Medida</li>
              <li className="more">+ outras empresas do mesmo setor</li>
            </ul>
          </div>
        </section>

        <section className="pain">
          <div className="wrap">
            <h2>Depender de indicação e de quem passa na frente da loja já não basta.</h2>
            <div>
              <p>
                O cliente de planejados pesquisa o projeto no Google e no Instagram meses antes da
                obra, pede orçamento pelo WhatsApp e compara propostas sem sair de casa.
              </p>
              <p>
                <b>
                  Sem estratégia digital, a equipe espera a indicação chegar. Com ela, o CRM recebe
                  todos os dias pedidos de projeto de quem está construindo ou reformando agora.
                </b>
              </p>
            </div>
          </div>
        </section>

        <section className="blk" id="problema">
          <div className="wrap">
            <div className="sec-h">
              <h2>Onde o projeto se perde</h2>
              <span className="lbl">O diagnóstico</span>
            </div>
            <div className="cols">
              <div className="col">
                <span className="n">01</span>
                <h3>O lead espera. O concorrente não.</h3>
                <p>
                  O pedido de projeto chega à noite ou no fim de semana. Quando alguém responde, o
                  cliente já conversou com duas ou três lojas.
                </p>
              </div>
              <div className="col">
                <span className="n">02</span>
                <h3>O orçamento esfria sem follow-up.</h3>
                <p>
                  Planejados é ciclo longo: o cliente compara, ajusta o projeto, consulta o arquiteto
                  e pensa. Fecha com quem acompanhou de perto até o fim.
                </p>
              </div>
              <div className="col">
                <span className="n">03</span>
                <h3>O dono decide sem números.</h3>
                <p>
                  Sem saber quantos projetos foram orçados e quantos fecharam, não dá para saber se
                  o problema é o anúncio, o preço ou o atendimento.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="blk sys" id="sistema">
          <div className="wrap">
            <div className="intro">
              <h2>
                Quatro frentes trabalhando para um único número: <em>projeto virando contrato.</em>
              </h2>
              <p>
                Cada parte alimenta a seguinte. O anúncio traz o cliente certo, o CRM garante a
                resposta e o acompanhamento, e a gestão mostra onde investir mais.
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>Tráfego pago que gera pedido de projeto</h3>
              <p>
                Campanhas no Google e no Meta para quem está{" "}
                <b>construindo, reformando ou planejando cozinha, closet e ambientes</b>, com destino
                direto ao pedido de projeto.
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>CRM próprio com automação e IA</h3>
              <p>
                Todo lead entra organizado, recebe resposta imediata, é qualificado e segue uma
                cadência de follow-up durante todo o ciclo do orçamento.{" "}
                <b>Nenhum projeto depende da memória do projetista.</b>
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>Marketing estratégico para vendas</h3>
              <p>
                Posicionamento, oferta e argumentos para a venda comparada. Quando o cliente pede
                três orçamentos, <b>o seu precisa ser o mais fácil de aceitar.</b>
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>Agentes de IA na operação</h3>
              <p>
                Atendimento inicial, lembretes e relatórios automáticos. A equipe projeta e vende em
                vez de digitar, e <b>você acompanha o funil inteiro em um painel.</b>
              </p>
            </div>
          </div>
        </section>

        <section className="blk" id="como">
          <div className="wrap">
            <div className="sec-h">
              <h2>Como começa</h2>
              <span className="lbl">Três passos</span>
            </div>
            <div className="steps">
              <div className="step">
                <span className="k">1</span>
                <h3>Demonstração</h3>
                <p>Você vê o CRM ao vivo: o lead entrando, a IA qualificando e o follow-up acontecendo.</p>
              </div>
              <div className="step">
                <span className="k">2</span>
                <h3>Diagnóstico</h3>
                <p>Analisamos como sua empresa recebe e responde pedidos de projeto hoje e onde as vendas escapam.</p>
              </div>
              <div className="step">
                <span className="k">3</span>
                <h3>Implantação</h3>
                <p>Campanhas, CRM e automações configurados para a sua operação, com acompanhamento dos números.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta" id="contato">
          <div className="wrap">
            <div>
              <span className="lbl">Demonstração sem compromisso</span>
              <h2>Veja um pedido de projeto virar contrato sem depender da memória de ninguém.</h2>
              <p>
                Em uma conversa rápida mostramos o sistema funcionando com o fluxo de uma empresa do
                seu segmento.
              </p>
              <WhatsAppLink origem={ORIGEM} cta="cta-final" className="btn btn-dark">
                Agendar pelo WhatsApp <Arrow />
              </WhatsAppLink>
              <p style={{ marginTop: 20, marginBottom: 0, fontSize: 15 }}>
                <a
                  href="/acelerador-de-vendas-moveis-planejados-apresentacao.pdf"
                  download
                  style={{ fontWeight: 600, textDecoration: "underline", textUnderlineOffset: 4 }}
                >
                  Baixar apresentação em PDF
                </a>
              </p>
              <p style={{ marginTop: 16, marginBottom: 0, fontSize: 15 }}>
                <Link href="/acelerador" className="hub-link">
                  Conheça o Acelerador de Vendas <Arrow />
                </Link>
              </p>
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
