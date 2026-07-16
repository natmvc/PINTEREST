"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Option = { id: string; label: string };

export function GeneratorForm() {
  const [options, setOptions] = useState<Record<string, Option[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const configs = [["produtos", "nome"], ["publicos", "nome"], ["angulos", "nome"], ["palavras_chave", "palavra"]] as const;
      const data = await Promise.all(configs.map(async ([table, label]) => {
        const { data: rows } = await supabase.from(table).select(`id,${label}`).eq("status", "ativo").order(label);
        return [table, (rows ?? []).map((row: Record<string, unknown>) => ({ id: String(row.id), label: String(row[label]) }))] as const;
      }));
      setOptions(Object.fromEntries(data));
      setLoading(false);
    }
    void load();
  }, []);

  return <section className="panel max-w-5xl"><div className="grid gap-5 md:grid-cols-2"><Select label="Produto" options={options.produtos} loading={loading} /><Select label="Público" options={options.publicos} loading={loading} /><Select label="Ângulo" options={options.angulos} loading={loading} /><Select label="Palavra-chave principal" options={options.palavras_chave} loading={loading} /><label><span className="field-label">Palavras-chave secundárias</span><input className="field" disabled placeholder="Disponível em uma etapa futura" /></label><label><span className="field-label">Quantidade</span><input className="field" type="number" min="1" defaultValue="5" /></label><label><span className="field-label">Tipo de conteúdo</span><select className="field"><option>Pin padrão</option><option>Pin de produto</option><option>Ideia de carrossel</option></select></label><label><span className="field-label">Chamada para ação</span><input className="field" placeholder="Ex.: Acesse e conheça" /></label><label className="md:col-span-2"><span className="field-label">Regras adicionais</span><textarea className="field-area" placeholder="Inclua observações específicas para esta geração" /></label></div><div className="mt-7 border-t border-stone-100 pt-5"><button disabled className="button-primary w-full sm:w-auto"><Sparkles size={17} /> Gerar conteúdo</button><p className="mt-3 text-xs text-muted">Integração com IA será adicionada posteriormente.</p></div></section>;
}

function Select({ label, options = [], loading }: { label: string; options?: Option[]; loading: boolean }) {
  return <label><span className="field-label">{label}</span><select className="field" disabled={loading}><option value="">{loading ? "Carregando..." : options.length ? "Selecione..." : "Nenhum registro ativo"}</option>{options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select></label>;
}
