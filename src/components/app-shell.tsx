"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  if (pathname.startsWith("/login")) return children;
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-stone-200 bg-white lg:block"><Sidebar /></aside>
      {open && <div className="fixed inset-0 z-50 bg-stone-950/30 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white transition-transform lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <button className="absolute right-4 top-4 rounded-lg p-2 hover:bg-stone-100" onClick={() => setOpen(false)} aria-label="Fechar menu"><X size={20} /></button>
        <Sidebar onNavigate={() => setOpen(false)} />
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-stone-200 bg-white/90 px-4 backdrop-blur lg:hidden">
          <button className="rounded-lg p-2 hover:bg-stone-100" onClick={() => setOpen(true)} aria-label="Abrir menu"><Menu size={21} /></button>
          <span className="ml-3 font-semibold">PinFlow</span>
        </header>
        <main className="mx-auto max-w-[1500px] p-5 md:p-8 xl:p-10">{children}</main>
      </div>
    </div>
  );
}
