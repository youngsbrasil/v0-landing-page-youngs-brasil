import { NextResponse } from "next/server"

/**
 * Captura de leads das páginas do Acelerador de Vendas
 * (/acelerador e /acelerador-de-vendas/lojas-de-portas).
 *
 * Cria um card no Trello (quadro "Leads — Young's Brasil",
 * https://trello.com/b/nvX0TVgv/leads-youngs-brasil, lista de entrada
 * "Novos leads") usando variáveis de ambiente — nunca hardcode de segredo.
 * Obrigatórias: TRELLO_API_KEY e TRELLO_TOKEN.
 * Opcionais: TRELLO_LIST_ID (se definida, manda), TRELLO_BOARD_ID
 * (padrão "nvX0TVgv") e TRELLO_LIST_NAME (padrão "Novos leads") — sem
 * TRELLO_LIST_ID, a lista é resolvida pelo nome via API do Trello.
 * Opcionalmente posta o mesmo payload JSON em LEADS_WEBHOOK_URL
 * (preparado para o CRM próprio da Young's Brasil).
 *
 * Sem as envs do Trello, o lead não trava: responde ok com
 * trello: "not_configured" e o front segue para o WhatsApp.
 */

type LeadPayload = {
  nome?: unknown
  empresa?: unknown
  whatsapp?: unknown
  cidade?: unknown
  desafio?: unknown
  origem?: unknown
  cta?: unknown
  pagina?: unknown
  utm_source?: unknown
  utm_medium?: unknown
  utm_campaign?: unknown
  utm_term?: unknown
  utm_content?: unknown
  website?: unknown // honeypot
}

const DESAFIOS_VALIDOS = new Set([
  "Poucos leads qualificados",
  "Lead demora para ser atendido",
  "Orçamento não fecha",
])


const TRELLO_BOARD_ID_PADRAO = "nvX0TVgv" // Leads — Young's Brasil
const TRELLO_LIST_NAME_PADRAO = "Novos leads"

// Cache simples em memória do ID da lista resolvida pelo nome.
let listIdCache: { chave: string; id: string } | null = null

async function resolverListId(apiKey: string, token: string): Promise<string | null> {
  const listIdEnv = process.env.TRELLO_LIST_ID
  if (listIdEnv) return listIdEnv

  const boardId = process.env.TRELLO_BOARD_ID || TRELLO_BOARD_ID_PADRAO
  const listName = process.env.TRELLO_LIST_NAME || TRELLO_LIST_NAME_PADRAO
  const chave = `${boardId}:${listName}`
  if (listIdCache?.chave === chave) return listIdCache.id

  const url = new URL(`https://api.trello.com/1/boards/${boardId}/lists`)
  url.searchParams.set("key", apiKey)
  url.searchParams.set("token", token)
  url.searchParams.set("fields", "name")

  const res = await fetch(url)
  if (!res.ok) {
    console.error("[leads-acelerador] Trello listas respondeu", res.status)
    return null
  }
  const listas = (await res.json()) as Array<{ id?: string; name?: string }>
  const lista = listas.find(
    (l) => l.name?.trim().toLowerCase() === listName.trim().toLowerCase(),
  )
  if (!lista?.id) {
    console.error(`[leads-acelerador] Lista "${listName}" não encontrada no quadro ${boardId}`)
    return null
  }
  listIdCache = { chave, id: lista.id }
  return lista.id
}

function texto(v: unknown, max = 200): string {
  return typeof v === "string" ? v.trim().slice(0, max) : ""
}

export async function POST(request: Request) {
  let body: LeadPayload
  try {
    body = (await request.json()) as LeadPayload
  } catch {
    return NextResponse.json({ ok: false, error: "json_invalido" }, { status: 400 })
  }

  // Honeypot: bot preencheu o campo invisível — finge sucesso e descarta.
  if (texto(body.website)) {
    return NextResponse.json({ ok: true, trello: "ignored" })
  }

  const nome = texto(body.nome, 120)
  const empresa = texto(body.empresa, 160)
  const whatsapp = texto(body.whatsapp, 20)
  const cidade = texto(body.cidade, 120)
  const desafioRaw = texto(body.desafio, 80)
  const desafio = DESAFIOS_VALIDOS.has(desafioRaw) ? desafioRaw : ""
  const origem = texto(body.origem, 120)
  const cta = texto(body.cta, 80)
  const pagina = texto(body.pagina, 200)
  const digits = whatsapp.replace(/\D/g, "")

  if (!nome || !empresa || !cidade || digits.length < 10 || digits.length > 11) {
    return NextResponse.json({ ok: false, error: "dados_invalidos" }, { status: 422 })
  }

  const agora = new Date()
  const dataHora = agora.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })
  const waDigits = digits.startsWith("55") ? digits : `55${digits}`

  const lead = {
    nome,
    empresa,
    whatsapp,
    cidade,
    desafio: desafio || null,
    origem: origem || null,
    cta: cta || null,
    pagina: pagina || null,
    utm_source: texto(body.utm_source) || null,
    utm_medium: texto(body.utm_medium) || null,
    utm_campaign: texto(body.utm_campaign) || null,
    utm_term: texto(body.utm_term) || null,
    utm_content: texto(body.utm_content) || null,
    data_hora: agora.toISOString(),
    fonte: "acelerador-de-vendas",
  }

  let trello: "created" | "not_configured" | "error" = "not_configured"
  const apiKey = process.env.TRELLO_API_KEY
  const token = process.env.TRELLO_TOKEN

  if (apiKey && token) {
    const desc = [
      `**Nome:** ${nome}`,
      `**Empresa:** ${empresa}`,
      `**WhatsApp:** [${whatsapp}](https://wa.me/${waDigits})`,
      `**Cidade/UF:** ${cidade}`,
      desafio ? `**Maior desafio:** ${desafio}` : null,
      `**Origem:** ${pagina || origem || "acelerador"}`,
      cta ? `**Botão:** ${cta}` : null,
      lead.utm_source ? `**UTM source:** ${lead.utm_source}` : null,
      lead.utm_medium ? `**UTM medium:** ${lead.utm_medium}` : null,
      lead.utm_campaign ? `**UTM campaign:** ${lead.utm_campaign}` : null,
      lead.utm_term ? `**UTM term:** ${lead.utm_term}` : null,
      lead.utm_content ? `**UTM content:** ${lead.utm_content}` : null,
      `**Data/hora:** ${dataHora} (America/Sao_Paulo)`,
      "",
      "Pedido: demonstração do CRM do Acelerador de Vendas ao vivo.",
    ]
      .filter(Boolean)
      .join("\n")

    try {
      const listId = await resolverListId(apiKey, token)
      if (!listId) {
        trello = "error"
        console.error("[leads-acelerador] Não foi possível resolver a lista do Trello")
      } else {
      const url = new URL("https://api.trello.com/1/cards")
      url.searchParams.set("key", apiKey)
      url.searchParams.set("token", token)
      url.searchParams.set("idList", listId)
      url.searchParams.set("name", `Lead Acelerador — ${empresa} (${cidade})`)
      url.searchParams.set("desc", desc)
      url.searchParams.set("pos", "top")

      const res = await fetch(url, { method: "POST" })
      if (res.ok) {
        trello = "created"
      } else {
        trello = "error"
        console.error("[leads-acelerador] Trello respondeu", res.status)
      }
      }
    } catch (err) {
      trello = "error"
      console.error("[leads-acelerador] Falha ao criar card no Trello", err)
    }
  } else {
    console.warn("[leads-acelerador] Envs do Trello não configuradas; card não criado.")
  }

  // Webhook opcional para o CRM futuro — falha aqui também não trava o lead.
  let webhook: "sent" | "not_configured" | "error" = "not_configured"
  const webhookUrl = process.env.LEADS_WEBHOOK_URL
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      })
      webhook = res.ok ? "sent" : "error"
      if (!res.ok) console.error("[leads-acelerador] Webhook respondeu", res.status)
    } catch (err) {
      webhook = "error"
      console.error("[leads-acelerador] Falha no webhook de leads", err)
    }
  }

  return NextResponse.json({ ok: true, trello, webhook })
}
