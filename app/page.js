import { Suspense } from "react";
import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        method: "HEAD",
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return (
    <p className="total">
      {totalContents === null
        ? "Não foi possível carregar o total de conteúdos publicados."
        : `${totalContents.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense
        fallback={<p className="total">Carregando total de conteúdos...</p>}
      >
        <TotalContents />
      </Suspense>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
