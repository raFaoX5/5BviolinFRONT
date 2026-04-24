"use client";

import { TopbarMenu } from "@/components/topbar-menu";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Categorias() {
  const router = useRouter();

  return (
    <>
  <TopbarMenu />

  <h1 className="text-2xl font-bold p-6">Categorias</h1>

  <div className="flex gap-4 px-6">
  <Button onClick={() => router.push("/categoria/rapido")}>
    Mais Rápidos
  </Button>
  <Button onClick={() => router.push("/categoria/finalizacao")}>
    Finalizadores
  </Button>
  <Button onClick={() => router.push("/categoria/fortes")}>
    Mais fortes
  </Button>
  <Button onClick={() => router.push("/categoria/drible")}>
      Mais dribladores
  </Button>
</div>
  </>
  );
}