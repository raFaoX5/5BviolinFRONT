import Link from "next/link";
import { Button } from "./ui/button";

export function TopbarMenu() {
  return (
    <header className="flex items-center justify-center gap-6">
      <Link href="/">
        <h1 className="text-5xl font-extrabold">Craque ou Bagre</h1>
      </Link>

      <nav className="flex justify-between items-center w-full">
        <div className="flex gap-6 text-sm">
          <Link href="/informacoes">Informações</Link>
          <Link href="/categorias">Estatísticas</Link>
        </div>

        <div className="flex gap-7.5">
          <Link href="login">
            <Button variant="outline">Login</Button>
          </Link>

          <Link href="cadastro">
            <Button>Cadastre-se</Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}