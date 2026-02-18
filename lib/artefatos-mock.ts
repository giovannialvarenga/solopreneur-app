/**
 * Dados de exemplo dos artefatos de contexto (Brand Kit, ICP, Voice Guide, Sales Playbook, Service Catalog).
 * Usados na página de Contexto e pelas ações por área (IA, propostas, etc.).
 */

import type { BrandKit, ICPOnePager, VoiceGuide, SalesPlaybook, ServiceCatalogItem } from './artefatos-types'

export const MOCK_BRAND_KIT: BrandKit = {
  logo: {
    usage: 'Usar em fundo claro ou escuro; manter área de respiro mínima (altura do "o").',
    donts: ['Não esticar ou distorcer', 'Não mudar cores', 'Não colocar sobre fotos muito carregadas'],
  },
  cores: {
    primaria: '#0F172A',
    secundaria: '#3B82F6',
    neutras: ['#64748B', '#F1F5F9'],
    uso: 'Primária em títulos e CTAs; secundária em links e destaques; neutras em corpo e fundos.',
  },
  tipografia: {
    titulos: 'Inter Bold, 24–32px',
    corpo: 'Inter Regular, 16px',
    uso: 'Manter hierarquia: um H1 por página; corpo legível em mobile.',
  },
  uso: 'Identidade para consultoria de liderança: seriedade e clareza. Evitar tom infantil ou excesso de cores.',
}

export const MOCK_ICP_ONE_PAGER: ICPOnePager = {
  persona: {
    nome: 'Líder de área ou C-level',
    cargo: 'Diretor, Head, Gerente sênior',
    empresa: 'Empresa 20–100 pessoas; setor B2B ou operações',
    caracteristicas: ['Toma decisões estratégicas', 'Tem orçamento para consultoria', 'Valoriza tempo e clareza'],
  },
  dor: {
    principal: 'Decisões estratégicas sem clareza; priorização difícil; alinhamento com board.',
    secundarias: ['Falta de tempo para parar e pensar', 'Dados dispersos', 'Medo de errar a prioridade'],
  },
  prova: {
    testimonials: ['"Em 3 sessões consegui fechar o plano do trimestre."', '"Clareza que eu não tinha sozinho."'],
    cases: ['Redução de 40% no tempo de decisão em empresa de 50 pessoas'],
    numeros: ['90% dos clientes renovam para segunda leva de sessões'],
  },
  cta: {
    texto: 'Agendar call de 30 min',
    canal: 'Calendly',
    link: 'https://calendly.com/...',
  },
}

export const MOCK_VOICE_GUIDE: VoiceGuide = {
  tom: 'Direto, acolhedor, baseado em evidências. Sem enrolação; respeito pelo tempo do outro.',
  pilares: ['Liderança', 'Decisão', 'Estratégia', 'Execução'],
  exemplos: {
    bom: [
      '"Você não precisa de mais reuniões — precisa de critérios."',
      '"A pergunta certa na hora certa economiza semanas."',
    ],
    evite: [
      'Jargões sem explicar ("OKR", "North Star" sem contexto)',
      'Tom de coach motivacional ("você é incrível")',
      'Promessas vagas ("vamos transformar seu negócio")',
    ],
  },
  regras: ['Tu ou você, manter consistência', 'Frases curtas em headlines', 'Dados quando disponíveis'],
}

export const MOCK_SALES_PLAYBOOK: SalesPlaybook = {
  funil: {
    etapas: [
      { nome: 'Lead', criterio: 'Entrou por formulário, DM ou indicação' },
      { nome: 'Qualificado', criterio: 'Fez discovery; fit com ICP' },
      { nome: 'Proposta', criterio: 'Proposta enviada' },
      { nome: 'Fechado', criterio: 'Aceite + pagamento' },
    ],
    metricas: [
      { etapa: 'Lead → Qualificado', meta: '>50% em 7 dias' },
      { etapa: 'Proposta → Fechado', meta: '30–50%' },
    ],
  },
  slas: {
    leadParaContato: '2h',
    contatoParaProposta: '5 dias úteis',
    propostaParaFechamento: '7 dias',
  },
  cenariosDeal: [
    {
      nome: 'Lead quente (indicação)',
      descricao: 'Já conhece o valor; precisa de proposta rápida.',
      acoes: ['Enviar proposta em 24h', 'Oferecer call de 15 min para dúvidas'],
    },
    {
      nome: 'Lead frio (orgânico)',
      descricao: 'Conheceu pelo conteúdo; precisa de discovery.',
      acoes: ['Discovery 30 min', 'Enviar one-pager + proposta em 48h'],
    },
    {
      nome: 'Objeção preço',
      descricao: 'Interessado mas acha caro.',
      acoes: ['Reforçar ROI e prova', 'Oferecer pacote ou parcela'],
    },
  ],
}

export const MOCK_SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    id: 's1',
    name: 'Consultoria 1:1',
    type: 'service',
    price: 3000,
    billing: 'one_time',
    description: 'Sessões de 1h para decisão estratégica e priorização.',
    margin: 75,
    cost: 750,
    status: 'active',
  },
  {
    id: 's2',
    name: 'Pacote 3 sessões',
    type: 'package',
    price: 2200,
    billing: 'one_time',
    description: '3 sessões com follow-up por escrito.',
    margin: 70,
    cost: 660,
    status: 'active',
  },
]
