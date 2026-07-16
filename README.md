# PinFlow

Aplicação privada, em português do Brasil, para organizar produtos digitais e planejar conteúdos de Pinterest. Produtos, Públicos, Ângulos e Palavras-chave possuem persistência real no Supabase e isolamento por usuário.

## Arquitetura proposta

```text
src/
  app/                  # Rotas, layouts e estados do App Router
  components/
    produtos/           # Interface e formulário do domínio
    ui/                 # Primitivos reutilizáveis (evolução prevista)
  lib/
    supabase/            # Clientes de navegador e servidor
    types.ts            # Contratos TypeScript dos domínios
supabase/
  schema.sql            # Tabelas, relacionamentos, índices e RLS
  seed.sql              # Massa fictícia para teste
```

Princípios: Server Components por padrão; componentes de cliente apenas onde há interação; domínios isolados; banco relacional com tabelas de compatibilidade; Supabase inicializado de forma segura; estados de loading, erro e vazio por rota.

## Etapas de implementação

1. **Fundação e catálogos (implementada):** Next.js, autenticação Supabase, RLS, layout responsivo e CRUD real de Produtos, Públicos, Ângulos e Palavras-chave.
2. **Relacionamentos:** compatibilidades entre os quatro catálogos.
3. **Relacionamentos e Biblioteca:** editores de compatibilidade, CRUD de Conteúdos, filtros avançados, favorito e publicado.
4. **Privacidade e produção:** Supabase Auth, políticas RLS por usuário, auditoria e preparação para Vercel.
5. **Inteligência futura:** camada de provedor, templates de prompt, fila de geração e histórico — sem acoplar a UI a uma API específica.

## O que funciona nesta etapa

- Dashboard responsivo com indicadores e oportunidades.
- Navegação para as oito áreas solicitadas.
- Produtos, Públicos, Ângulos e Palavras-chave: listar, pesquisar, filtrar, criar, editar, excluir com confirmação e ativar/desativar.
- Validação de campos obrigatórios e URL.
- Mensagens de sucesso e erro.
- Persistência real no Supabase, protegida por login e RLS.
- Interface completa do Gerador, com botão desativado.
- Tabela inicial da Biblioteca.
- Loading, erro, página não encontrada e estados vazios.
- Migração SQL dos quatro catálogos desta etapa.

## Executar localmente

Requisitos: Node.js 20+ e pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abra `http://localhost:3000`. É necessário configurar um projeto Supabase para entrar e utilizar os cadastros.

## Configurar o Supabase

1. Crie um projeto no Supabase.
2. No SQL Editor, execute `supabase/migrations/20260716190000_core_catalogs.sql`.
3. Copie `.env.example` para `.env.local`.
4. Preencha a URL do projeto e a chave pública anônima/publishable.
5. Em Authentication, habilite Email e defina se a confirmação por e-mail será obrigatória.

O esquema habilita RLS e cria políticas para que cada usuário acesse apenas os próprios registros. Nunca exponha a `service_role` no navegador ou na Vercel como `NEXT_PUBLIC_`.

## Verificações

```bash
pnpm lint
pnpm build
```

## Preparação para IA

O Gerador é apenas visual. A futura integração deve entrar atrás de uma interface de serviço no servidor, com prompts montados a partir de produto, público, ângulo e palavras-chave. Nenhuma chave de IA deve usar o prefixo `NEXT_PUBLIC_`.
