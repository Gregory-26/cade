import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Tracker } from "@/components/cade/tracker";

const title = "Cadê — onde está o seu pacote";
const description =
  "Projeto fictício de portfólio: rastreamento de encomendas com linha do tempo, previsão de entrega e dados simulados.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/projetos/cade", locale: "pt_BR", type: "website" },
};

export default function CadePage() {
  return (
    <div className="theme-cade min-h-dvh overflow-x-clip">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 sm:px-8">
          <p className="text-sm">Demonstração com dados simulados</p>
        </div>
      </header>
      <main id="conteudo">
        <Suspense fallback={<div className="min-h-dvh bg-primary" />}>
          <Tracker />
        </Suspense>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8">
          <p className="max-w-[56ch] text-muted-foreground">
            Cadê, transportadoras, códigos e entregas são fictícios. Nenhuma consulta real é feita.
          </p>
        </div>
      </footer>
    </div>
  );
}
