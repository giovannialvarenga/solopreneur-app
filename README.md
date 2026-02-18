# Solopreneur Brain — Protótipo navegável

Protótipo em código (frontend only) do app Solopreneur Second Brain + Gestão com IA.

## Como rodar

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000). O app redireciona para **Login** (não logado), **Onboarding** (logado mas sem concluir) ou **Dashboard** (logado e onboarding concluído).

## Fluxo do protótipo

1. **Login**: E-mail + "Continuar" ou "Continuar com Google" (mock — qualquer clique loga).
2. **Onboarding** (5 passos): Nome do workspace → Oferta de valor → Serviços → Áreas ativas → Métricas sugeridas. Ao concluir, vai para o Dashboard.
3. **Menu** (hamburger, desktop e mobile): Início, Contexto, Anotações, Revisões (Diária, Semanal, Mensal), Serviços, Métricas, Crescimento, Histórico, Configuração.
4. Todas as telas usam **dados mock**; nenhuma chamada de API.

## Estrutura

- `app/(public)/` — Login, Onboarding (sem shell).
- `app/(auth)/` — Dashboard e demais telas (com shell e menu hamburger).
- `app/context/AuthContext.tsx` — Estado de auth/onboarding (mock, persiste em `localStorage`).
- `components/layout/` — Shell, HamburgerMenu.
- `lib/mock-data.ts` — Dados estáticos para todas as telas.
- `lib/mock-auth.ts` — Helpers de auth mock.

## Escopo

Conforme plano em `.cursor/plans/`: áreas Marketing, Vendas, Finanças, Delivery; oferta de valor na raiz do contexto; Revisão Diária (board mock + conexão), Semanal e Mensal (fluxo completo com mock); Serviços, Métricas, Crescimento, Histórico, Configuração (6 abas).

## Erro "ChunkLoadError: Loading chunk app/layout failed (timeout)"

Se aparecer esse erro no navegador:

1. **Pare o servidor** (Ctrl+C no terminal onde está `npm run dev`).
2. **Apague o cache**: apague a pasta `solopreneur_app/.next` (ou rode `Remove-Item -Recurse -Force .next` dentro de `solopreneur_app`).
3. **Suba de novo**: `npm run dev` e espere aparecer "Ready in X ms" antes de abrir http://localhost:3000.
4. **OneDrive**: se o projeto estiver numa pasta sincronizada pelo OneDrive, a pasta `.next` pode travar. Exclua `.next` da sincronização ou pause o sync enquanto desenvolve.
