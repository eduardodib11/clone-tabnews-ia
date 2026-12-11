import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

// Lê o total de conteúdos publicados a partir do header de paginação da API pública.
// O resultado fica em cache por 60 segundos: a página é servida pronta e o total
// é atualizado em segundo plano, sem o visitante esperar pela API do TabNews.
async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?strategy=new&per_page=1`,
      { next: { revalidate: 60 } },
    );
    if (!resposta.ok) return null;
    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />
      <h1>🚧 Em Construção 🚧</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        )}
      </p>
      <a
        className="botao"
        href={URL_TABNEWS}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}
