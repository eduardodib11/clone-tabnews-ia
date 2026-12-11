import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const resposta = await fetch(`${urlBase}/`);
    expect(resposta.status).toBe(200);
    // Confere o <h1> e não o HTML inteiro: o <title> do layout também diz
    // "Em Construção" e faria o teste passar mesmo com a home quebrada.
    expect(await resposta.text()).toMatch(/<h1[^>]*>🚧 Em Construção 🚧<\/h1>/);
  });
});

describe("GET em endereço inexistente", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
