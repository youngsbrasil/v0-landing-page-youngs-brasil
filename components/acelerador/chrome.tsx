import Link from "next/link"
import { WhatsAppLink } from "./whatsapp-link"

export function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M1 8h13M9 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function AceleradorHeader({
  origem,
  nav,
}: {
  origem: string
  nav: { href: string; label: string }[]
}) {
  return (
    <header className="hd">
      <div className="wrap">
        <Link href="/" aria-label="Young's Brasil">
          {/* Logo já existente no projeto */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/acelerador-logo.png" alt="Young's Brasil" width={133} height={24} />
        </Link>
        <nav>
          {nav.map((item) => (
            <a key={item.href} className="lk" href={item.href}>
              {item.label}
            </a>
          ))}
          <WhatsAppLink origem={origem} cta="header" className="btn btn-neon">
            Agendar demonstração
          </WhatsAppLink>
        </nav>
      </div>
    </header>
  )
}

export function AceleradorFooter() {
  return (
    <footer className="ft">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/acelerador-logo.png" alt="Young's Brasil" width={111} height={20} />
        <span className="lbl">Growth Marketing · Automação &amp; IA · Vendas &amp; CRM · Desde 2004</span>
      </div>
    </footer>
  )
}

export function WhatsAppFab({ origem }: { origem: string }) {
  return (
    <WhatsAppLink origem={origem} cta="fab-mobile" className="fab">
      Falar no WhatsApp <Arrow />
    </WhatsAppLink>
  )
}
