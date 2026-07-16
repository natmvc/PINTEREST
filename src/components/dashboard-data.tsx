"use client";

import { useEffect, useState } from "react";
import { Package, Users, Target, KeyRound, RefreshCw } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { createClient } from "@/lib/supabase/client";

const definitions = [
  { table: "produtos", label: "Produtos", icon: Package, href: "/produtos" },
  { table: "publicos", label: "Públicos", icon: Users, href: "/publicos" },
  { table: "angulos", label: "Ângulos", icon: Target, href: "/angulos" },
  { table: "palavras_chave", label: "Palavras-chave", icon: KeyRound, href: "/palavras-chave" },
] as const;

export function DashboardData() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const results = await Promise.all(definitions.map(async ({ table }) => {
        const { count, error: countError } = await supabase.from(table).select("*", { count: "exact", head: true });
        if (countError) throw countError;
        return [table, count ?? 0] as const;
      }));
      setCounts(Object.fromEntries(results));
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Não foi possível carregar os indicadores.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = window.setTimeout(() => void load(), 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (loading) return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{definitions.map(({ table }) => <div className="h-40 animate-pulse rounded-2xl bg-stone-200" key={table} />)}</div>;
  if (error) return <section className="panel text-center"><p className="font-semibold">Indicadores indisponíveis</p><p className="mt-2 text-sm text-red-600">{error}</p><button className="button-secondary mt-5" onClick={() => void load()}><RefreshCw size={16} /> Tentar novamente</button></section>;

  return (
    <>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{definitions.map(({ table, ...metric }) => <MetricCard key={table} {...metric} value={counts[table] ?? 0} />)}</section>
      <section className="panel grid min-h-64 place-items-center text-center"><div><h2 className="section-title">Sua base está conectada</h2><p className="mt-2 max-w-lg text-sm leading-6 text-muted">Os indicadores acima usam registros reais do Supabase. Métricas de conteúdos e combinações serão adicionadas quando a Biblioteca for conectada.</p></div></section>
    </>
  );
}
