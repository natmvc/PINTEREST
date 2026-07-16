import Link from "next/link";
export default function NotFound() { return <div className="panel grid min-h-[60vh] place-items-center text-center"><div><p className="eyebrow">Erro 404</p><h1 className="page-title">Página não encontrada</h1><Link className="button-primary mt-6" href="/">Voltar ao dashboard</Link></div></div>; }
