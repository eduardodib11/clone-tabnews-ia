import { Client } from "pg";

// Abre uma conexão por consulta e a fecha em seguida, mesmo se der erro.
async function query(consulta) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
