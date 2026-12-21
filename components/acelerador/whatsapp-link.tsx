"use client"

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

const DESAFIOS = [
  "Poucos leads qualificados",
  "Lead demora para ser atendido",
  "Orçamento não fecha",
] as const

function formatPhone(value: string) {
  const numbers = value.replace(/\D/g, "").slice(0, 11)
  if (numbers.length <= 2) return numbers
  if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
  return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`
}

/**
 * CTA das páginas do Acelerador de Vendas.
 * Antes de ir ao WhatsApp, abre o formulário curto de captura (mesma linguagem
 * visual do formulário da home, /falandocomigo: fundo neon, texto preto).
 * Ao enviar, posta o lead para /api/leads-acelerador (Trello/webhook no
 * servidor) e só então redireciona para o WhatsApp do Anderson.
 * Mantém o evento `clique_whatsapp` no GA4 e adiciona `gerar_lead`.
 */
export function WhatsAppLink({
  origem,
  cta,
  className,
  children,
}: {
  origem: string
  cta?: string
  className?: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [sending, setSending] = useState(false)
  const [erro, setErro] = useState("")
  const [nome, setNome] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [cidade, setCidade] = useState("")
  const [desafio, setDesafio] = useState<string>("")
  const [website, setWebsite] = useState("") // honeypot anti-spam
  const firstInputRef = useRef<HTMLInputElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    firstInputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  function abrir() {
    window.gtag?.("event", "clique_whatsapp", { origem, cta: cta || "cta" })
    setErro("")
    setOpen(true)
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    const digits = whatsapp.replace(/\D/g, "")
    if (!nome.trim() || !empresa.trim() || !cidade.trim() || digits.length < 10) {
      setErro("Preencha nome, empresa, WhatsApp com DDD e cidade para continuar.")
      return
    }
    setSending(true)
    setErro("")

    const params = new URLSearchParams(window.location.search)
    const payload = {
      nome: nome.trim(),
      empresa: empresa.trim(),
      whatsapp,
      cidade: cidade.trim(),
      desafio: desafio || undefined,
      origem,
      cta: cta || "cta",
      pagina: window.location.pathname,
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_term: params.get("utm_term") || undefined,
      utm_content: params.get("utm_content") || undefined,
      website, // honeypot: humano deixa vazio
    }

    try {
      await fetch("/api/leads-acelerador", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      })
    } catch {
      // Não trava a conversão: mesmo se a captura falhar, segue ao WhatsApp.
    }

    window.gtag?.("event", "gerar_lead", { origem, cta: cta || "cta" })

    const texto =
      `Olá, Anderson! Sou ${payload.nome}, da ${payload.empresa} (${payload.cidade}). ` +
      `Quero agendar a demonstração do CRM do Acelerador de Vendas.` +
      (desafio ? ` Meu maior desafio hoje: ${desafio.toLowerCase()}.` : "")
    window.location.href = `https://wa.me/5511950234464?text=${encodeURIComponent(texto)}`
  }

  return (
    <>
      <button
        type="button"
        className={className}
        data-event="clique_whatsapp"
        data-origem={origem}
        onClick={abrir}
      >
        {children}
      </button>

      {open && (
        <div
          className="lead-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-titulo"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="lead-modal">
            <button
              ref={closeRef}
              type="button"
              className="lead-close"
              aria-label="Fechar formulário"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            <p className="lbl">Acelerador de Vendas</p>
            <h2 id="lead-titulo">Falta só isso para falar com o Anderson</h2>
            <p className="lead-sub">
              30 segundos e você cai direto no WhatsApp dele, já com a demonstração do CRM pedida.
            </p>

            <form onSubmit={enviar} noValidate>
              <label>
                Seu nome
                <input
                  ref={firstInputRef}
                  type="text"
                  autoComplete="name"
                  placeholder="Digite seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </label>
              <label>
                Empresa
                <input
                  type="text"
                  autoComplete="organization"
                  placeholder="Nome da sua empresa"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  required
                />
              </label>
              <div className="lead-row">
                <label>
                  WhatsApp (com DDD)
                  <input
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    maxLength={15}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(formatPhone(e.target.value))}
                    required
                  />
                </label>
                <label>
                  Cidade/UF
                  <input
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Ex.: São Bernardo/SP"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    required
                  />
                </label>
              </div>

              <fieldset className="lead-chips">
                <legend>Hoje, seu maior desafio? <span>(opcional, 1 toque)</span></legend>
                <div>
                  {DESAFIOS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={desafio === d ? "chip on" : "chip"}
                      aria-pressed={desafio === d}
                      onClick={() => setDesafio(desafio === d ? "" : d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Honeypot anti-spam: invisível para humanos */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="lead-hp"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />

              {erro && (
                <p className="lead-erro" role="alert">
                  {erro}
                </p>
              )}

              <button type="submit" className="lead-submit" disabled={sending}>
                {sending ? "Enviando..." : "Continuar para o WhatsApp →"}
              </button>
              <p className="lead-note">
                Sem spam: seus dados vão só para o Anderson preparar a demonstração.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
