import { defineConfig } from "vitest/config";

// O `next start` só lê o .env.production; os testes usam o banco local.
// Carregado aqui, chega ao servidor e aos testes, que herdam o ambiente.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    // Sobe o servidor de produção uma vez antes dos testes e o desliga no fim.
    globalSetup: ["./tests/servidor.mjs"],
  },
});
