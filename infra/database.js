import { Client } from "pg";

function getClient() {
  if (process.env.DATABASE_URL) {
    return new Client({
      connectionString: process.env.DATABASE_URL,
      // SSL com validação de certificado por padrão. Um "sslmode" presente na
      // própria URL tem precedência sobre esta opção.
      ssl: true,
    });
  }

  return new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });
}

async function query(queryObject) {
  const client = getClient();

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = {
  query,
};

export default database;
