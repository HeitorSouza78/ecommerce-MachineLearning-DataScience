# Overview
Estruturar a aplicação "Ecommerce-ML-DS" utilizando as 5 telas recém-importadas do Stitch. O objetivo é transformar o código monolítico em uma arquitetura limpa Next.js com componentes de UI reutilizáveis, roteamento adequado, gerenciamento de estado e preparar o terreno para a integração com Firebase.

## Project Type
WEB

## Success Criteria
- [x] Telas renderizadas via roteamento real do Next.js App Router (ex: `/dashboard`, `/traffic`, etc).
- [x] Componentes globais extraídos e reutilizados (Sidebar, Header).
- [ ] Componentes de UI granulares criados (DataGrid, Cards, Inputs).
- [ ] Formulários gerenciados com React Hook Form.
- [ ] Estrutura pronta para Firebase (Auth e Firestore).

## Tech Stack
- Framework: Next.js (App Router)
- UI: React, Tailwind v4
- Estado/Formulários: React Hook Form
- Backend/BaaS (Futuro): Firebase

## File Structure
```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (Dashboard)
│   ├── traffic-performance/
│   ├── analytics-flow/
│   ├── what-if/
│   └── xai-panel/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── ui/
│   │   ├── DataGrid.tsx
│   │   ├── AlertBadge.tsx
│   │   └── MetricCard.tsx
│   └── forms/
├── lib/
│   └── firebase/
│       └── config.ts
```

## User Review Required
1. **Integração com Firebase:** O Firebase será usado primeiramente para Autenticação (Authentication) e/ou Banco de Dados (Firestore), ou apenas um deles nesta fase inicial?
2. **Bibliotecas adicionais:** Para os gráficos contidos nas páginas de performance (ex: Traffic Performance), devemos adotar alguma biblioteca de gráficos como Recharts ou Chart.js?

## Task Breakdown

### Phase 1: Extração de Layout Base
- **Task ID:** UI-01
- **Name:** Extrair Sidebar e Header
- **Agent:** `@frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **Priority:** P0
- **Dependencies:** Nenhuma
- **Input → Output → Verify:**
  - Input: `page.tsx` monolítico atual.
  - Output: `<Sidebar />` e `<Header />` em `src/components/layout/` e integrados no `layout.tsx` principal.
  - Verify: Todas as páginas herdam a sidebar e header sem duplicar código.

### Phase 2: Roteamento
- **Task ID:** ROUTE-01
- **Name:** Configurar Navegação da Sidebar
- **Agent:** `@frontend-specialist`
- **Skills:** `nextjs-react-expert`
- **Priority:** P1
- **Dependencies:** UI-01
- **Input → Output → Verify:**
  - Input: Componente `<Sidebar />` estático.
  - Output: Links da sidebar atualizados usando `<Link>` do Next.js para as páginas correspondentes (`/`, `/traffic-performance`, etc) e indicando a rota ativa.
  - Verify: Clique nos itens de menu altera a página sem recarregar (SPA).

### Phase 3: Extração de Componentes de UI
- **Task ID:** UI-02
- **Name:** Extrair Componentes Granulares
- **Agent:** `@frontend-specialist`
- **Skills:** `clean-code`, `frontend-design`
- **Priority:** P2
- **Dependencies:** Nenhuma
- **Input → Output → Verify:**
  - Input: Tabelas, badges e cards hardcoded nas páginas importadas.
  - Output: Componentes em `src/components/ui/` (ex: `DataGrid`, `AlertBadge`, `MetricCard`).
  - Verify: Páginas renderizam corretamente os dados passados por props em vez de usar markup fixo.

### Phase 4: Estado e Formulários
- **Task ID:** STATE-01
- **Name:** Implementar Filtros e Buscas
- **Agent:** `@frontend-specialist`
- **Skills:** `nextjs-react-expert`
- **Priority:** P2
- **Dependencies:** UI-02
- **Input → Output → Verify:**
  - Input: Header e componentes com inputs estáticos.
  - Output: Gerenciamento de estado (useState/Zustand ou query params) para controlar pesquisa e filtros, utilizando React Hook Form onde aplicável.
  - Verify: Digitar na busca ou alterar filtro reflete no estado e UI da aplicação.

### Phase 5: Fundação Firebase
- **Task ID:** BACKEND-01
- **Name:** Setup Inicial do Firebase
- **Agent:** `@backend-specialist`
- **Skills:** `api-patterns`
- **Priority:** P3
- **Dependencies:** Nenhuma
- **Input → Output → Verify:**
  - Input: Credenciais e variáveis de ambiente fornecidas pelo usuário.
  - Output: Arquivo `src/lib/firebase/config.ts` com inicialização do app Firebase e estrutura base para auth/db.
  - Verify: O app compila sem erros de importação do Firebase e a conexão é validada localmente.

## Phase X: Verificação Final
```bash
# Executar quando as tarefas terminarem
npm run lint
python .agents/scripts/verify_all.py . --url http://localhost:3000
```

## ✅ PHASE X COMPLETE
- [ ] Lint: Pass
- [ ] Security: No critical issues
- [ ] Build: Success
- [ ] Date: TBD
