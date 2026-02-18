/**
 * Tipos dos artefatos de contexto do solopreneur.
 * Usados por Brand Kit, ICP, Voice Guide, Sales Playbook e Service Catalog.
 */

// --- Brand Kit ---
export interface BrandKit {
  logo?: {
    url?: string
    usage?: string // onde e como usar
    donts?: string[] // ex: não esticar, não mudar cores
  }
  cores: {
    primaria?: string // hex ou nome
    secundaria?: string
    neutras?: string[]
    uso?: string
  }
  tipografia: {
    titulos?: string // ex: "Inter Bold"
    corpo?: string
    uso?: string
  }
  uso?: string // regras gerais de uso da marca
}

// --- ICP One-Pager ---
export interface ICPOnePager {
  persona: {
    nome?: string // ex: "Líder de área"
    cargo?: string
    empresa?: string // tamanho, setor
    caracteristicas?: string[]
  }
  dor: {
    principal?: string
    secundarias?: string[]
  }
  prova: {
    testimonials?: string[]
    cases?: string[]
    numeros?: string[] // ex: "90% redução de tempo"
  }
  cta: {
    texto?: string // ex: "Agendar call de 30 min"
    canal?: string // ex: "Calendly", "WhatsApp"
    link?: string
  }
}

// --- Voice Guide ---
export interface VoiceGuide {
  tom: string // ex: "Direto, acolhedor, baseado em evidências"
  pilares: string[] // ex: ["Liderança", "Decisão", "Estratégia"]
  exemplos: {
    bom?: string[]
    evite?: string[]
  }
  regras?: string[] // ex: "Tu na 2ª pessoa", "Sem jargão desnecessário"
}

// --- Sales Playbook ---
export interface SalesPlaybook {
  funil: {
    etapas?: { nome: string; criterio?: string }[]
    metricas?: { etapa: string; meta?: string }[]
  }
  slas: {
    leadParaContato?: string // ex: "2h"
    contatoParaProposta?: string
    propostaParaFechamento?: string
  }
  cenariosDeal: {
    nome: string
    descricao?: string
    acoes?: string[]
  }[]
}

// --- Service Catalog (estende o que já existe em mock-data) ---
export interface ServiceCatalogItem {
  id: string
  name: string
  type: 'product' | 'service' | 'package'
  price: number
  billing: 'one_time' | 'recurring'
  duration_months?: number
  description?: string
  margin?: number // margem % (ex: 40)
  cost?: number // custo unitário para cálculo de margem
  status: 'active' | 'paused' | 'discontinued'
}

// Union para identificar artefato por tipo
export type ArtefatoType = 'brand_kit' | 'icp_one_pager' | 'voice_guide' | 'sales_playbook'
export type ContextNodeArtefato = BrandKit | ICPOnePager | VoiceGuide | SalesPlaybook
