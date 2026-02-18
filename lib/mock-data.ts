export const MOCK_USER_NAME = 'Solopreneur'

export const MOCK_NEXT_SESSION = {
  type: 'Revisão Semanal',
  when: 'Sexta 17h',
}

export const MOCK_QUICK_STATS = {
  contextNodes: 12,
  notesThisWeek: 3,
  historyChanges: 5,
}

export const MOCK_BUSINESS_SUMMARY = {
  revenue: 'R$ 8.200',
  clients: 2,
  cacStatus: 'CAC OK',
}

export const MOCK_IA_SUGGESTIONS = [
  '2 briefs pendentes para esta semana',
  'Última atualização do ICP foi há 3 semanas',
  'Para 3 clientes/mês: ~8 propostas e ~40 leads',
]

export const MOCK_CONTEXT_AREAS = [
  { id: 'raiz', name: 'Oferta de valor', area: 'raiz', content: 'Ajudar líderes a tomarem decisões estratégicas com clareza.' },
  { id: 'm1', name: 'Pilares de conteúdo', area: 'marketing', content: 'Liderança, decisão, estratégia, execução.' },
  { id: 'm2', name: 'Tom de voz', area: 'marketing', content: 'Direto, acolhedor, baseado em evidências.' },
  { id: 'v1', name: 'ICP', area: 'vendas', content: 'Líderes de área ou C-level, empresa 20–100 pessoas.' },
  { id: 'v2', name: 'Objeções comuns', area: 'vendas', content: 'Tempo, priorização, alinhamento com board.' },
  { id: 'v3', name: 'CTA preferido', area: 'vendas', content: 'Agendar call de 30 min.' },
  { id: 'f1', name: 'Preços', area: 'financas', content: 'Vinculados aos serviços no catálogo.' },
  { id: 'f2', name: 'Margem alvo', area: 'financas', content: '40% margem líquida.' },
  { id: 'd1', name: 'Processo de entrega', area: 'delivery', content: 'Discovery → Proposta → Kickoff → Sessões → Follow-up.' },
  { id: 'd2', name: 'Templates', area: 'delivery', content: 'Proposta, ata, follow-up.' },
]

export const MOCK_NOTES = [
  { id: 'n1', type: 'insight' as const, content: 'LinkedIn orgânico gerou 2 MQLs esta semana; manter consistência.', area: 'marketing', createdAt: '2026-02-16' },
  { id: 'n2', type: 'decision' as const, content: 'Decidi focar em LinkedIn esta semana.', area: 'marketing', createdAt: '2026-02-15' },
  { id: 'n3', type: 'action' as const, content: 'Publicar 3 posts até sexta.', area: 'marketing', createdAt: '2026-02-14' },
]

export const MOCK_VERSIONS = [
  { id: 'ver1', entityType: 'Contexto', entityName: 'Pilares de conteúdo (Marketing)', trigger: 'Revisão Semanal', summary: 'Adicionado pilar "Cases e evidências"', date: '17 fev, 14:32' },
  { id: 'ver2', entityType: 'Anotação', entityName: 'Insight', trigger: 'Manual', summary: 'LinkedIn orgânico gerou 2 MQLs esta semana; manter...', date: '16 fev, 09:15' },
  { id: 'ver3', entityType: 'Contexto', entityName: 'ICP (Vendas)', trigger: 'Revisão Semanal', summary: 'Atualizado "Tamanho da empresa" de 50-200 para 20-100', date: '14 fev, 17:00' },
]

export const MOCK_SERVICES = [
  { id: 's1', name: 'Consultoria 1:1', type: 'service', price: 3000, billing: 'one_time' as const, status: 'active' as const, description: 'Sessões de 1h para decisão estratégica e priorização.', margin: 75, cost: 750 },
  { id: 's2', name: 'Pacote 3 sessões', type: 'package', price: 2200, billing: 'one_time' as const, status: 'active' as const, description: '3 sessões com follow-up por escrito.', margin: 70, cost: 660 },
]

export const MOCK_METRICS = [
  { key: 'revenue', name: 'Receita do mês', value: 8200, unit: 'R$', change: 12, vsMeta: true },
  { key: 'clients', name: 'Clientes', value: 2, unit: '#', change: 0, vsMeta: true },
  { key: 'ticket', name: 'Ticket médio', value: 4100, unit: 'R$', change: 5, vsMeta: false },
  { key: 'cac', name: 'CAC', value: 980, unit: 'R$', change: -10, vsMeta: true },
]

export const MOCK_TOP_SERVICES = [
  { name: 'Consultoria 1:1', sales: 2, revenue: 6000 },
  { name: 'Pacote 3 sessões', sales: 1, revenue: 2200 },
]

export const MOCK_GROWTH_INSIGHTS = [
  'Seu CAC está em R$ 980 e o ticket é R$ 3.000. LTV/CAC em 4.2x — saudável.',
  'Para 3 clientes/mês você precisa de ~8 propostas e ~40 leads.',
]

export const MOCK_BOARD_COLUMNS = [
  { id: 'todo', title: 'A fazer', cards: [{ id: 'c1', title: 'Rascunho post LinkedIn', class: 'Standard' }, { id: 'c2', title: 'Preparar proposta Cliente X', class: 'Fixed Date' }] },
  { id: 'progress', title: 'Em progresso', cards: [{ id: 'c3', title: 'Sessão 1:1 com Cliente Y', class: 'Expedite' }] },
  { id: 'done', title: 'Pronto', cards: [{ id: 'c4', title: 'Call discovery Z', class: 'Standard' }] },
]

export const MOCK_CADENCES = {
  daily: { hour: 9, active: true },
  weekly: { day: 'sexta', hour: 17, active: true },
  monthly: { dayOfMonth: 'primeira segunda', hour: 9, active: true },
}

export const MOCK_METRIC_DEFINITIONS = [
  { key: 'revenue', name: 'Receita do mês', category: 'receita', active: true },
  { key: 'ticket', name: 'Ticket médio', category: 'receita', active: true },
  { key: 'clients', name: 'Clientes', category: 'funil', active: true },
  { key: 'leads', name: 'Leads', category: 'funil', active: true },
  { key: 'cac', name: 'CAC', category: 'eficiencia', active: true },
]

export const MOCK_GOALS = [
  { metricKey: 'clients', targetValue: 3, targetDate: '2026-03-31', current: 2 },
  { metricKey: 'revenue', targetValue: 15000, targetDate: '2026-03-31', current: 8200 },
]

/** Áreas ativas no workspace (config em Configuração > Áreas). O menu exibe apenas áreas ativas. */
export const MOCK_AREAS_ACTIVE = ['marketing', 'vendas', 'financas', 'delivery'] as const

/** Ações por área conforme secção 4.3 do APP_DESIGN. Agente especializado por área. */
export const MOCK_AREA_ACTIONS: Record<
  string,
  { label: string; href: string; agent: string }[]
> = {
  marketing: [
    { label: 'Gerar post', href: '/areas/marketing/gerar-post', agent: 'marketing_content' },
    { label: 'Criar brief', href: '/areas/marketing/criar-brief', agent: 'marketing_content' },
    { label: 'Atualizar pilares', href: '/areas/marketing/atualizar-pilares', agent: 'marketing_content' },
    { label: 'Calendário editorial', href: '/areas/marketing/calendario-editorial', agent: 'marketing_content' },
  ],
  vendas: [
    { label: 'Hunting', href: '/areas/vendas/hunting', agent: 'sales_proposal' },
    { label: 'Preparar proposta', href: '/areas/vendas/preparar-proposta', agent: 'sales_proposal' },
    { label: 'Treinar objeções', href: '/areas/vendas/treinar-objecoes', agent: 'sales_proposal' },
    { label: 'Qualificar lead', href: '/areas/vendas/qualificar-lead', agent: 'sales_proposal' },
    { label: 'CTA sugerido', href: '/areas/vendas/cta-sugerido', agent: 'sales_proposal' },
  ],
  financas: [
    { label: 'Calcular margens', href: '/areas/financas/calcular-margens', agent: 'finance_pricing' },
    { label: 'Atualizar preços', href: '/areas/financas/atualizar-precos', agent: 'finance_pricing' },
    { label: 'Simular cenários', href: '/areas/financas/simular-cenarios', agent: 'finance_pricing' },
  ],
  delivery: [
    { label: 'Documentar processo', href: '/areas/delivery/documentar-processo', agent: 'delivery_process' },
    { label: 'Criar template', href: '/areas/delivery/criar-template', agent: 'delivery_process' },
    { label: 'Checklist de entrega', href: '/areas/delivery/checklist-entrega', agent: 'delivery_process' },
  ],
}

export const MOCK_WORKFLOWS = [
  {
    id: 'content-production',
    name: 'Content Production',
    agent: 'marketing_content',
    docs: [
      { name: 'backlog', location: 'path', value: 'workflows/marketing/backlog.md' },
      { name: 'pilares', location: 'context_node', value: 'pilares-marketing' },
      { name: 'voice_guide', location: 'path', value: 'ops/marketing/voice_guide.md' },
    ],
  },
  {
    id: 'lead-to-client',
    name: 'Lead to Client',
    agent: 'sales_proposal',
    docs: [
      { name: 'ICP', location: 'context_node', value: 'icp-vendas' },
      { name: 'serviços', location: 'context_node', value: 'servicos' },
    ],
  },
]
