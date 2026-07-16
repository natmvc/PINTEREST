"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Box, Users, Target, KeyRound, Sparkles, Library, Settings, Pin, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const items = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/produtos", label: "Produtos", icon: Box },
  { href: "/publicos", label: "Públicos", icon: Users },
  { href: "/angulos", label: "Ângulos", icon: Target },
  { href: "/palavras-chave", label: "Palavras-chave", icon: KeyRound },
  { href: "/gerador", label: "Gerador", icon: Sparkles },
  { href: "/biblioteca", label: "Biblioteca", icon: Library },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  async function logout() {
    await createClient().auth.signOut();
    window.location.href = "/login";
  }
  return (
    <div className="flex h-full flex-col p-4">
      <div className="flex h-14 items-center gap-3 px-3">
        <span className="grid size-9 place-items-center rounded-xl bg-rose-600 text-white"><Pin size={19} fill="currentColor" /></span>
        <div><p className="font-semibold leading-none">PinFlow</p><p className="mt-1 text-xs text-stone-500">Content studio</p></div>
      </div>
      <nav className="mt-7 space-y-1">
        {items.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return <Link onClick={onNavigate} key={item.href} href={item.href} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${active ? "bg-rose-50 text-rose-700" : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"}`}><item.icon size={18} />{item.label}</Link>;
        })}
      </nav>
      <div className="mt-auto space-y-3">
      <div className="rounded-xl bg-stone-950 p-4 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Etapa atual</p>
        <p className="mt-2 text-sm font-medium">Base de conteúdo</p>
        <p className="mt-1 text-xs leading-5 text-stone-400">Cadastros e relacionamentos antes da integração com IA.</p>
      </div>
      <button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-950"><LogOut size={18} />Sair</button>
      </div>
    </div>
  );
}
