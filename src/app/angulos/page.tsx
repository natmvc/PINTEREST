import { CrudManager } from "@/components/crud/crud-manager";
import { angulosConfig } from "@/lib/crud-config";
export default function Page() { return <div className="space-y-7"><header><p className="eyebrow">Estratégia</p><h1 className="page-title">Ângulos</h1><p className="page-description">Organize os benefícios e abordagens que transformam produtos em ideias de conteúdo.</p></header><CrudManager config={angulosConfig} /></div>; }
