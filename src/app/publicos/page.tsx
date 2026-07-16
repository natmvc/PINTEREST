import { CrudManager } from "@/components/crud/crud-manager";
import { publicosConfig } from "@/lib/crud-config";
export default function Page() { return <div className="space-y-7"><header><p className="eyebrow">Segmentação</p><h1 className="page-title">Públicos</h1><p className="page-description">Defina as pessoas, necessidades e linguagens mais relevantes para cada oferta.</p></header><CrudManager config={publicosConfig} /></div>; }
