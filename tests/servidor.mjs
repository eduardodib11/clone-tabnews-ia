import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");
const TEMPO_LIMITE_MS = 30_000;

// Pede ao sistema uma porta livre, para não colidir com um `npm run dev` aberto.
function portaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function esperarFicarPronto(url, processo) {
  const limite = Date.now() + TEMPO_LIMITE_MS;
  while (Date.now() < limite) {
    if (processo.exitCode !== null) {
      throw new Error(`next start encerrou com código ${processo.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error(`Servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s`);
}

export default async function setup(projeto) {
  const porta = await portaLivre();
  const url = `http://localhost:${porta}`;

  const processo = spawn(process.execPath, [NEXT_BIN, "start", "-p", porta], {
    stdio: ["ignore", "ignore", "inherit"],
  });

  const desligar = () =>
    new Promise((resolve) => {
      if (processo.exitCode !== null) return resolve();
      processo.once("exit", resolve);
      processo.kill("SIGTERM");
    });

  try {
    await esperarFicarPronto(url, processo);
  } catch (erro) {
    await desligar();
    throw erro;
  }

  projeto.provide("urlBase", url);
  return desligar;
}
