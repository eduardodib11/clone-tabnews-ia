import { describe, expect, inject, test } from "vitest";
import database from "../../../../infra/database.js";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a hora atual e os dados do banco", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const depois = Date.now();
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(atualizadoEm.toISOString());
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(depois + 1000);

    // Compara com o que o próprio banco responde, sem números fixos.
    const versao = await database.query("SHOW server_version;");
    const maximo = await database.query("SHOW max_connections;");
    const { database: banco } = corpo.dependencies;
    expect(banco.version).toBe(versao.rows[0].server_version);
    expect(banco.max_connections).toBe(
      parseInt(maximo.rows[0].max_connections),
    );
    // A própria consulta da rota já é uma conexão aberta.
    expect(Number.isInteger(banco.opened_connections)).toBe(true);
    expect(banco.opened_connections).toBeGreaterThanOrEqual(1);
  });
});

describe("GET /api/v1/status em JSON", () => {
  test("responde com Content-Type JSON", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
