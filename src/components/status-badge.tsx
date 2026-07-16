import type { Status } from "@/lib/types";

export function StatusBadge({ status }: { status: Status }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${status === "ativo" ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-600"}`}>{status === "ativo" ? "Ativo" : "Inativo"}</span>;
}
