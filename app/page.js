import ConfettiAnimation from "./confetti";
import ContentsCounter from "./contents-counter";

export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getPublishedContentsCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    return total ? Number(total) : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getPublishedContentsCount();

  return (
    <main className="container">
      <ConfettiAnimation />
      <section className="card">
        <div className="badge">🚧 Em construção</div>
        <h1 className="title">Em construção</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet pra quem trabalha com tecnologia e precisa consumir conteudos
          com valor concreto.
        </p>

        <div className="stats-box">
          <p className="stats-label">Total de conteúdos publicados no TabNews:</p>
          <div className="stats-value">
            <ContentsCounter initialTotal={totalContents} />
          </div>
          <span className="stats-note">Atualizado a cada acesso via API pública</span>
        </div>

        <div className="actions">
          <a
            href="https://www.tabnews.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Acessar o TabNews oficial
          </a>
        </div>
      </section>
    </main>
  );
}
