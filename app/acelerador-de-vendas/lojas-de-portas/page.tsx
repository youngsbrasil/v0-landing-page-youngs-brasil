import type { Metadata } from "next"
import Link from "next/link"
import "@/components/acelerador/acelerador.css"
import { AceleradorFooter, AceleradorHeader, Arrow, WhatsAppFab } from "@/components/acelerador/chrome"
import { WhatsAppLink } from "@/components/acelerador/whatsapp-link"

const ORIGEM = "acelerador-de-vendas/lojas-de-portas"

export const metadata: Metadata = {
  title: "Acelerador de Vendas para portas, pisos e ferragens | Young's Brasil",
  description:
    "Tráfego pago, CRM com IA e gestão comercial em um único sistema para fabricantes e lojas de portas, pisos e ferragens. Agende uma demonstração do CRM ao vivo.",
  alternates: {
    canonical: "https://www.youngsbrasil.com.br/acelerador-de-vendas/lojas-de-portas",
  },
  openGraph: {
    title: "Acelerador de Vendas | Young's Brasil",
    description:
      "Quem responde primeiro, fecha a venda. Sistema de vendas para o setor de portas, pisos e ferragens.",
    url: "https://www.youngsbrasil.com.br/acelerador-de-vendas/lojas-de-portas",
    siteName: "Young's Brasil",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/images/acelerador-hero.jpg", alt: "Acelerador de Vendas Young's Brasil para portas, pisos e ferragens" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acelerador de Vendas para portas, pisos e ferragens | Young's Brasil",
    description:
      "Tráfego pago, CRM com IA e gestão comercial em um único sistema para fabricantes e lojas de portas, pisos e ferragens.",
    images: ["/images/acelerador-hero.jpg"],
  },
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Acelerador de Vendas para portas, pisos e ferragens",
  serviceType: "Tráfego pago, CRM com automação e IA, marketing estratégico para vendas e agentes de IA",
  provider: {
    "@type": "Organization",
    name: "Young's Brasil",
    url: "https://www.youngsbrasil.com.br",
  },
  areaServed: "BR",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Fabricantes e lojas de portas, pisos e ferragens",
  },
  url: "https://www.youngsbrasil.com.br/acelerador-de-vendas/lojas-de-portas",
}

export default function LojasDePortasPage() {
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
                  <Arrow /> Para fabricantes e lojas de portas, pisos e ferragens
                </span>
                <h1>Quem responde primeiro, fecha a venda.</h1>
              </div>
              <div>
                <p>
                  O Acelerador de Vendas junta <b>tráfego pago, CRM com IA e gestão comercial</b> em
                  um único sistema: o pedido de orçamento chega, é respondido na hora e acompanhado
                  até virar venda.
                </p>
                <div className="hero-ctas">
                  <WhatsAppLink origem={ORIGEM} cta="hero" className="btn btn-dark">
                    Ver o CRM funcionando <Arrow />
                  </WhatsAppLink>
                  <a className="sec" href="#sistema">
                    Como funciona
                  </a>
                  <a className="sec" href="/acelerador-de-vendas-apresentacao.pdf" download>
                    Baixar apresentação em PDF
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-img">
              {/* Imagem do material aprovado, em public/images/acelerador-hero.jpg */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/acelerador-hero.jpg" alt="Ambiente com portas, painéis de madeira e piso porcelanato" />
              <span className="cap lbl">Portas · Pisos · Ferragens</span>
            </div>
          </div>
        </section>

        <section className="proof" aria-label="Resultados">
          <div className="wrap">
            <div className="proof-top">
              <div className="big">
                <small>R$</small>4,5 milhões
              </div>
              <p>
                em vendas anuais geradas junto com empresas do seu segmento.
                <span>Resultado somado dos clientes do setor atendidos pela Young&apos;s Brasil.</span>
              </p>
            </div>
            <div className="clients-h">
              <p className="lbl">Algumas das empresas do setor que já atendemos</p>
              <span>Portas · Pisos · Madeiras · Ferragens</span>
            </div>
            <ul className="clients">
              <li>Ideal Madeiras</li>
              <li>ByHouse</li>
              <li>Portart</li>
              <li>A Eterna Portas Sob Medida</li>
              <li className="more">+ outras empresas do mesmo segmento</li>
            </ul>
          </div>
        </section>

        <section className="pain">
          <div className="wrap">
            <h2>Loja de rua com a porta aberta já não vende como antigamente.</h2>
            <div>
              <p>
                Hoje o cliente pesquisa no Google e no Instagram, compara orçamentos pelo WhatsApp
                e só vai à loja quando já decidiu de quem vai comprar.
              </p>
              <p>
                <b>
                  Sem estratégia digital, o vendedor fica esperando o cliente entrar. Com ela, o CRM
                  da sua equipe recebe todos os dias leads bons e prontos para comprar de você.
                </b>
              </p>
            </div>
          </div>
        </section>

        <section className="blk" id="problema">
          <div className="wrap">
            <div className="sec-h">
              <h2>Onde a venda se perde</h2>
              <span className="lbl">O diagnóstico</span>
            </div>
            <div className="cols">
              <div className="col">
                <span className="n">01</span>
                <h3>O lead espera. O concorrente não.</h3>
                <p>
                  O pedido chega à noite ou no fim de semana. Quando alguém responde, o cliente já
                  recebeu dois ou três orçamentos.
                </p>
              </div>
              <div className="col">
                <span className="n">02</span>
                <h3>A proposta sai e ninguém retorna.</h3>
                <p>
                  Em venda de ticket alto o cliente compara, pensa e consulta o arquiteto. Fecha com
                  quem acompanhou de perto.
                </p>
              </div>
              <div className="col">
                <span className="n">03</span>
                <h3>O dono decide sem números.</h3>
                <p>
                  Sem saber quantos orçamentos saíram e quantos fecharam, não dá para saber se o
                  problema é o anúncio, o preço ou o atendimento.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="blk sys" id="sistema">
          <div className="wrap">
            <div className="intro">
              <h2>
                Quatro frentes trabalhando para um único número: <em>orçamento virando venda.</em>
              </h2>
              <p>
                Cada parte alimenta a seguinte. O anúncio traz o cliente certo, o CRM garante a
                resposta e o acompanhamento, e a gestão mostra onde investir mais.
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>Tráfego pago que gera orçamento</h3>
              <p>
                Campanhas no Google e no Meta para quem está{" "}
                <b>construindo, reformando ou especificando um projeto</b>, com destino direto ao
                pedido de orçamento.
              </p>
            </div>
            <div className="row">
              <Arrow />
              <h3>CRM próprio com automação e IA</h3>
              <p>
                Todo lead entra organizado, recebe resposta imediata, é qualificado e segue uma
                cadência de follow-up. <b>Nenhum orçamento depende da memória do vendedor.</b>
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
                Atendimento inicial, lembretes e relatórios automáticos. A equipe vende em vez de
                digitar, e <b>você acompanha o funil inteiro em um painel.</b>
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
                <p>Analisamos como sua empresa recebe e responde orçamentos hoje e onde as vendas escapam.</p>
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
              <h2>Veja um pedido de orçamento virar venda sem depender da memória de ninguém.</h2>
              <p>
                Em uma conversa rápida mostramos o sistema funcionando com o fluxo de uma empresa do
                seu segmento.
              </p>
              <WhatsAppLink origem={ORIGEM} cta="cta-final" className="btn btn-dark">
                Agendar pelo WhatsApp <Arrow />
              </WhatsAppLink>
              <p style={{ marginTop: 20, marginBottom: 0, fontSize: 15 }}>
                <a
                  href="/acelerador-de-vendas-apresentacao.pdf"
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
