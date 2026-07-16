import { DashboardData } from "@/components/dashboard-data";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <header><p className="eyebrow">Visão geral</p><h1 className="page-title">Dashboard</h1><p className="page-description">Acompanhe a base que alimentará sua estratégia de conteúdo.</p></header>
      <DashboardData />
    </div>
  );
}
