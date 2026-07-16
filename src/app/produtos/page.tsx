import { CrudManager } from "@/components/crud/crud-manager";
import { produtosConfig } from "@/lib/crud-config";

export default function ProdutosPage() {
  return (
    <div className="space-y-7">
      <header>
        <p className="eyebrow">Catálogo</p>
        <h1 className="page-title">Produtos</h1>
        <p className="page-description">Centralize as informações que devem orientar todos os seus conteúdos.</p>
      </header>
      <CrudManager config={produtosConfig} />
    </div>
  );
}
