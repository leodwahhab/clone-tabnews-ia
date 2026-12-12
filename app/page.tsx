import { Suspense } from "react";
import Confetti from "./confetti";

// Lê o total a cada acesso (sem cache).
export const dynamic = "force-dynamic";

const TABNEWS_URL = "https://www.tabnews.com.br";
const FETCH_TIMEOUT_MS = 5000;

async function getTotalContents(): Promise<number | null> {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&page=1&per_page=1`,
      { cache: "no-store", signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const total = await getTotalContents();

  if (total === null) {
    return <>Não foi possível obter o total de conteúdos agora.</>;
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main className="construction">
      <Confetti />
      <h1 className="construction__title">Em Construção</h1>
      <p className="construction__phrase">
        Estamos neste exato momento construindo o TabNews, um lugar na internet
        para quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto.
      </p>
      <p className="construction__total" aria-live="polite">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalContents />
        </Suspense>
      </p>
      <a
        className="construction__link"
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visite o site oficial do TabNews
      </a>
    </main>
  );
}
