"use client"

import type { ReactNode } from "react"

export const WHATSAPP_URL =
  "https://wa.me/5511950234464?text=Ol%C3%A1%2C%20Anderson!%20Quero%20agendar%20a%20demonstra%C3%A7%C3%A3o%20do%20CRM%20do%20Acelerador%20de%20Vendas."

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * CTA de WhatsApp das páginas do Acelerador de Vendas.
 * Dispara o evento `clique_whatsapp` no GA4 já instalado no layout raiz,
 * identificando a página de origem. Sem analytics novo.
 */
export function WhatsAppLink({
  origem,
  className,
  children,
}: {
  origem: string
  className?: string
  children: ReactNode
}) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener"
      data-event="clique_whatsapp"
      data-origem={origem}
      onClick={() => {
        window.gtag?.("event", "clique_whatsapp", {
          origem,
          link_url: WHATSAPP_URL,
        })
      }}
    >
      {children}
    </a>
  )
}
