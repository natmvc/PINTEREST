import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export function MetricCard({ label, value, icon: Icon, href }: { label: string; value: number; icon: LucideIcon; href: string }) {
  return <Link href={href} className="panel group block transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md">
    <div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-stone-100 text-stone-700"><Icon size={19} /></span><span className="text-xs text-stone-400 transition group-hover:text-rose-600">Ver →</span></div>
    <p className="mt-6 text-3xl font-semibold tracking-tight">{value}</p><p className="mt-1 text-sm text-muted">{label}</p>
  </Link>;
}
