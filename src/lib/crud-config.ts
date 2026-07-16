export type FieldType = "text" | "textarea" | "number" | "url";

export interface CrudField {
  key: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
}

export interface CrudColumn {
  key: string;
  label: string;
}

export interface CrudConfig {
  table: "produtos" | "publicos" | "angulos" | "palavras_chave";
  singular: string;
  plural: string;
  titleKey: string;
  searchKeys: string[];
  fields: CrudField[];
  columns: CrudColumn[];
}

export const produtosConfig: CrudConfig = {
  table: "produtos", singular: "produto", plural: "produtos", titleKey: "nome",
  searchKeys: ["nome", "categoria", "formato"],
  columns: [{ key: "nome", label: "Produto" }, { key: "categoria", label: "Categoria" }, { key: "formato", label: "Formato" }, { key: "quantidade_paginas", label: "Páginas" }],
  fields: [
    { key: "nome", label: "Nome", required: true, placeholder: "Ex.: Planner Financeiro" },
    { key: "categoria", label: "Categoria", required: true, placeholder: "Ex.: Finanças" },
    { key: "descricao", label: "Descrição", type: "textarea", required: true },
    { key: "formato", label: "Formato", required: true, placeholder: "PDF, Canva, Notion..." },
    { key: "quantidade_paginas", label: "Quantidade de páginas", type: "number", min: 0 },
    { key: "conteudo_incluido", label: "Conteúdo incluído", type: "textarea" },
    { key: "versoes", label: "Versões", type: "textarea" },
    { key: "informacoes_obrigatorias", label: "Informações obrigatórias", type: "textarea" },
    { key: "informacoes_proibidas", label: "Informações proibidas", type: "textarea" },
    { key: "link_produto", label: "Link do produto", type: "url", placeholder: "https://..." },
  ],
};

export const publicosConfig: CrudConfig = {
  table: "publicos", singular: "público", plural: "públicos", titleKey: "nome",
  searchKeys: ["nome", "descricao", "necessidade_principal"],
  columns: [{ key: "nome", label: "Público" }, { key: "necessidade_principal", label: "Necessidade principal" }, { key: "linguagem_recomendada", label: "Linguagem" }],
  fields: [
    { key: "nome", label: "Nome", required: true },
    { key: "descricao", label: "Descrição", type: "textarea", required: true },
    { key: "necessidade_principal", label: "Necessidade principal", type: "textarea", required: true },
    { key: "contexto_de_uso", label: "Contexto de uso", type: "textarea" },
    { key: "linguagem_recomendada", label: "Linguagem recomendada", type: "textarea" },
    { key: "argumentos_relevantes", label: "Argumentos relevantes", type: "textarea" },
    { key: "termos_evitar", label: "Termos a evitar", type: "textarea" },
  ],
};

export const angulosConfig: CrudConfig = {
  table: "angulos", singular: "ângulo", plural: "ângulos", titleKey: "nome",
  searchKeys: ["nome", "descricao", "beneficio_central"],
  columns: [{ key: "nome", label: "Ângulo" }, { key: "beneficio_central", label: "Benefício central" }, { key: "descricao", label: "Descrição" }],
  fields: [
    { key: "nome", label: "Nome", required: true },
    { key: "descricao", label: "Descrição", type: "textarea", required: true },
    { key: "beneficio_central", label: "Benefício central", type: "textarea", required: true },
    { key: "exemplos_abordagem", label: "Exemplos de abordagem", type: "textarea" },
  ],
};

export const palavrasConfig: CrudConfig = {
  table: "palavras_chave", singular: "palavra-chave", plural: "palavras-chave", titleKey: "palavra",
  searchKeys: ["palavra", "categoria", "intencao_busca"],
  columns: [{ key: "palavra", label: "Palavra-chave" }, { key: "categoria", label: "Categoria" }, { key: "intencao_busca", label: "Intenção" }, { key: "prioridade", label: "Prioridade" }, { key: "quantidade_utilizacoes", label: "Utilizações" }],
  fields: [
    { key: "palavra", label: "Palavra-chave", required: true },
    { key: "categoria", label: "Categoria" },
    { key: "intencao_busca", label: "Intenção de busca", type: "textarea" },
    { key: "prioridade", label: "Prioridade (1 a 5)", type: "number", required: true, min: 1, max: 5 },
    { key: "quantidade_utilizacoes", label: "Quantidade de utilizações", type: "number", min: 0 },
  ],
};
