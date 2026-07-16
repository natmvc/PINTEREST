import { CrudManager } from "@/components/crud/crud-manager";
import { palavrasConfig } from "@/lib/crud-config";
export default function Page() { return <div className="space-y-7"><header><p className="eyebrow">Descoberta</p><h1 className="page-title">Palavras-chave</h1><p className="page-description">Construa uma base de termos alinhados à intenção de busca do seu público.</p></header><CrudManager config={palavrasConfig} /></div>; }
