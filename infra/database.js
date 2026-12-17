import { Client } from "pg";

// Com DATABASE_URL (Vercel/Neon), conecta por ela e com SSL, validando o
// certificado; um `sslmode` na própria URL tem precedência sobre o `ssl` daqui.
// Sem ela, usa as credenciais separadas do banco local, que não tem SSL.
function configuracao() {
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

// Abre uma conexão por consulta e a fecha em seguida, mesmo se der erro.
async function query(consulta) {
  const client = new Client(configuracao());

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
