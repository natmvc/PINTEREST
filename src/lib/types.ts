export type Status = "ativo" | "inativo";

export interface Produto {
  id: string;
  user_id: string;
  nome: string;
  categoria: string;
  descricao: string;
  conteudo_incluido: string;
  formato: string;
  quantidade_paginas: number | null;
  versoes: string;
  informacoes_obrigatorias: string;
  informacoes_proibidas: string;
  link_produto: string;
  status: Status;
  created_at: string;
  updated_at: string;
}

export type ProdutoFormData = Omit<Produto, "id" | "user_id" | "created_at" | "updated_at">;

export interface Publico { id: string; user_id: string; nome: string; descricao: string; necessidade_principal: string; contexto_de_uso: string; linguagem_recomendada: string; argumentos_relevantes: string; termos_evitar: string; status: Status; created_at: string; updated_at: string; }
export interface Angulo { id: string; user_id: string; nome: string; descricao: string; beneficio_central: string; exemplos_abordagem: string; status: Status; created_at: string; updated_at: string; }
export interface PalavraChave { id: string; user_id: string; palavra: string; categoria: string; intencao_busca: string; prioridade: number; quantidade_utilizacoes: number; status: Status; created_at: string; updated_at: string; }
export interface Conteudo { id: string; user_id: string; titulo: string; descricao: string; produto_id: string; publico_id: string; angulo_id: string; palavra_chave_principal_id: string; palavras_chave_secundarias: string[]; status: string; nota: number | null; favorito: boolean; publicado: boolean; observacoes: string; created_at: string; updated_at: string; }

export type CadastroRecord = Produto | Publico | Angulo | PalavraChave;
