"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Edit3, Loader2, Plus, Power, RefreshCw, Search, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import type { CrudConfig, CrudField } from "@/lib/crud-config";
import { StatusBadge } from "@/components/status-badge";
import type { Status } from "@/lib/types";

type Row = Record<string, string | number | boolean | null>;
type FormValues = Record<string, string | number | null>;

export function CrudManager({ config }: { config: CrudConfig }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"todos" | Status>("todos");
  const [editing, setEditing] = useState<Row | "novo" | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data, error: loadError } = await createClient().from(config.table).select("*").order("created_at", { ascending: false });
      if (loadError) throw loadError;
      setRows((data ?? []) as Row[]);
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : "Não foi possível carregar os registros.";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [config.table]);

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  const filtered = useMemo(() => rows.filter((row) => {
    const text = config.searchKeys.map((key) => String(row[key] ?? "")).join(" ").toLowerCase();
    return text.includes(query.trim().toLowerCase()) && (status === "todos" || row.status === status);
  }), [config.searchKeys, query, rows, status]);

  async function save(values: FormValues) {
    try {
      const supabase = createClient();
      if (editing === "novo") {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) throw new Error("Sua sessão expirou. Entre novamente.");
        const { error: saveError } = await supabase.from(config.table).insert({ ...values, user_id: user.id, status: "ativo" });
        if (saveError) throw saveError;
        toast.success(`${capitalize(config.singular)} criado com sucesso.`);
      } else if (editing) {
        const { error: saveError } = await supabase.from(config.table).update(values).eq("id", editing.id);
        if (saveError) throw saveError;
        toast.success(`${capitalize(config.singular)} atualizado com sucesso.`);
      }
      setEditing(null);
      await load();
    } catch (saveError) {
      toast.error(saveError instanceof Error ? saveError.message : "Não foi possível salvar.");
    }
  }

  async function toggle(row: Row) {
    const next = row.status === "ativo" ? "inativo" : "ativo";
    const { error: toggleError } = await createClient().from(config.table).update({ status: next }).eq("id", row.id);
    if (toggleError) return toast.error(toggleError.message);
    toast.success(`${capitalize(config.singular)} ${next === "ativo" ? "ativado" : "desativado"}.`);
    await load();
  }

  async function remove() {
    if (!deleting) return;
    const { error: deleteError } = await createClient().from(config.table).delete().eq("id", deleting.id);
    if (deleteError) return toast.error(deleteError.message);
    toast.success(`${capitalize(config.singular)} excluído.`);
    setDeleting(null);
    await load();
  }

  return (
    <>
      <section className="panel">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="relative max-w-md flex-1"><span className="sr-only">Pesquisar</span><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={17} /><input className="field pl-10" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Pesquisar ${config.plural}`} /></label>
            <select className="field sm:w-40" value={status} onChange={(e) => setStatus(e.target.value as "todos" | Status)} aria-label="Filtrar por status"><option value="todos">Todos os status</option><option value="ativo">Ativos</option><option value="inativo">Inativos</option></select>
          </div>
          <button className="button-primary" onClick={() => setEditing("novo")}><Plus size={17} /> Novo {config.singular}</button>
        </div>

        {loading ? <LoadingRows /> : error ? (
          <div className="grid min-h-72 place-items-center text-center"><div><p className="font-semibold">Não foi possível carregar</p><p className="mt-2 max-w-md text-sm text-red-600">{error}</p><button className="button-secondary mt-5" onClick={load}><RefreshCw size={16} /> Tentar novamente</button></div></div>
        ) : filtered.length === 0 ? (
          <div className="grid min-h-72 place-items-center text-center"><div><div className="mx-auto grid size-12 place-items-center rounded-full bg-stone-100"><Search size={20} className="text-stone-500" /></div><h2 className="mt-4 font-semibold">Nenhum {config.singular} encontrado</h2><p className="mt-1 text-sm text-muted">{rows.length ? "Ajuste a pesquisa ou os filtros." : `Cadastre seu primeiro ${config.singular}.`}</p></div></div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead><tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-400">{config.columns.map((column) => <th className="px-3 py-3 font-medium" key={column.key}>{column.label}</th>)}<th className="px-3 py-3 font-medium">Status</th><th className="px-3 py-3 font-medium">Atualizado</th><th className="px-3 py-3 text-right font-medium">Ações</th></tr></thead>
              <tbody>{filtered.map((row) => <tr className="border-b border-stone-100 last:border-0 hover:bg-stone-50/70" key={String(row.id)}>
                {config.columns.map((column, index) => <td className={`max-w-xs px-3 py-4 ${index === 0 ? "font-medium text-stone-900" : "text-stone-600"}`} key={column.key}><span className="line-clamp-2">{formatValue(row[column.key])}</span></td>)}
                <td className="px-3 py-4"><StatusBadge status={row.status as Status} /></td>
                <td className="px-3 py-4 text-stone-500">{formatDate(row.updated_at)}</td>
                <td className="px-3 py-4"><div className="flex justify-end gap-1"><button className="rounded-lg p-2 hover:bg-stone-100" onClick={() => setEditing(row)} title="Editar"><Edit3 size={17} /></button><button className="rounded-lg p-2 hover:bg-stone-100" onClick={() => void toggle(row)} title={row.status === "ativo" ? "Desativar" : "Ativar"}><Power size={17} /></button><button className="rounded-lg p-2 text-red-500 hover:bg-red-50" onClick={() => setDeleting(row)} title="Excluir"><Trash2 size={17} /></button></div></td>
              </tr>)}</tbody>
            </table>
          </div>
        )}
        {!loading && !error && <p className="mt-4 border-t border-stone-100 pt-4 text-xs text-muted">{filtered.length} de {rows.length} {config.plural}</p>}
      </section>
      {editing && <Modal title={editing === "novo" ? `Novo ${config.singular}` : `Editar ${config.singular}`} onClose={() => setEditing(null)}><DynamicForm config={config} row={editing === "novo" ? undefined : editing} onCancel={() => setEditing(null)} onSave={save} /></Modal>}
      {deleting && <Modal title={`Excluir ${config.singular}`} onClose={() => setDeleting(null)} narrow><p className="text-sm leading-6 text-stone-600">Tem certeza que deseja excluir <strong className="text-stone-900">{String(deleting[config.titleKey])}</strong>? Esta ação não poderá ser desfeita.</p><div className="mt-6 flex justify-end gap-2"><button className="button-secondary" onClick={() => setDeleting(null)}>Cancelar</button><button className="inline-flex h-10 items-center rounded-xl bg-red-600 px-4 text-sm font-medium text-white" onClick={() => void remove()}>Excluir</button></div></Modal>}
    </>
  );
}

function DynamicForm({ config, row, onCancel, onSave }: { config: CrudConfig; row?: Row; onCancel: () => void; onSave: (values: FormValues) => Promise<void> }) {
  const initial = Object.fromEntries(config.fields.map((field) => [field.key, row?.[field.key] ?? (field.type === "number" ? field.min ?? 0 : "")])) as FormValues;
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    config.fields.forEach((field) => {
      const value = values[field.key];
      if (field.required && String(value ?? "").trim() === "") next[field.key] = "Campo obrigatório.";
      if (field.type === "url" && value && !/^https?:\/\//i.test(String(value))) next[field.key] = "Use um link iniciado por http:// ou https://.";
      if (field.type === "number" && value !== null && ((field.min !== undefined && Number(value) < field.min) || (field.max !== undefined && Number(value) > field.max))) next[field.key] = `Use um valor entre ${field.min ?? 0} e ${field.max ?? "o limite permitido"}.`;
    });
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    await onSave(values);
    setSaving(false);
  }
  return <form onSubmit={submit}><div className="grid gap-5 md:grid-cols-2">{config.fields.map((field) => <FormField key={field.key} field={field} value={values[field.key]} error={errors[field.key]} onChange={(value) => { setValues((current) => ({ ...current, [field.key]: value })); setErrors((current) => ({ ...current, [field.key]: "" })); }} />)}</div><div className="mt-7 flex justify-end gap-2 border-t border-stone-100 pt-5"><button type="button" className="button-secondary" onClick={onCancel}>Cancelar</button><button className="button-primary" disabled={saving}>{saving && <Loader2 className="animate-spin" size={16} />}Salvar</button></div></form>;
}

function FormField({ field, value, error, onChange }: { field: CrudField; value: string | number | null; error?: string; onChange: (value: string | number | null) => void }) {
  const common = { className: field.type === "textarea" ? "field-area" : "field", value: value ?? "", placeholder: field.placeholder };
  return <label className={field.type === "textarea" ? "md:col-span-2" : ""}><span className="field-label">{field.label}{field.required ? " *" : ""}</span>{field.type === "textarea" ? <textarea {...common} onChange={(e) => onChange(e.target.value)} /> : <input {...common} type={field.type ?? "text"} min={field.min} max={field.max} onChange={(e) => onChange(field.type === "number" ? (e.target.value === "" ? null : Number(e.target.value)) : e.target.value)} />}{error && <span className="mt-1 block text-xs text-red-600">{error}</span>}</label>;
}

function Modal({ title, onClose, children, narrow }: { title: string; onClose: () => void; children: React.ReactNode; narrow?: boolean }) {
  return <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-stone-950/40 p-4" role="dialog" aria-modal="true"><div className={`my-8 w-full rounded-2xl bg-white shadow-2xl ${narrow ? "max-w-md" : "max-w-3xl"}`}><div className="flex items-center justify-between border-b border-stone-200 px-5 py-4"><h2 className="text-lg font-semibold">{title}</h2><button onClick={onClose} className="rounded-lg p-2 hover:bg-stone-100" aria-label="Fechar"><X size={19} /></button></div><div className="p-5 md:p-6">{children}</div></div></div>;
}

function LoadingRows() { return <div className="mt-6 space-y-3">{[1, 2, 3].map((item) => <div className="h-16 animate-pulse rounded-xl bg-stone-100" key={item} />)}</div>; }
function formatValue(value: Row[string]) { return value === null || value === "" ? "—" : String(value); }
function formatDate(value: Row[string]) { return value ? new Intl.DateTimeFormat("pt-BR").format(new Date(String(value))) : "—"; }
function capitalize(value: string) { return value.charAt(0).toUpperCase() + value.slice(1); }
