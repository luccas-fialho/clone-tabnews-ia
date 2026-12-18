import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import database from "../infra/database.js";

const require = createRequire(import.meta.url);

const PORT = Number(process.env.TEST_PORT) || 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor Next.js encerrou com código ${server.exitCode} antes de ficar pronto.`,
      );
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O servidor Next.js não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`,
  );
}

function stopServer(server) {
  if (server.exitCode !== null) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const forceKill = setTimeout(() => server.kill("SIGKILL"), 5_000);

    server.once("exit", () => {
      clearTimeout(forceKill);
      resolve();
    });

    server.kill("SIGTERM");
  });
}

async function checkDatabase() {
  try {
    await database.query("SELECT 1;");
  } catch (error) {
    throw new Error(
      `Não foi possível conectar ao banco de dados (${error.message}). Suba o Postgres com "npm run services:up".`,
    );
  }
}

export default async function setup({ provide }) {
  await checkDatabase();

  const nextBin = require.resolve("next/dist/bin/next");

  const server = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(PORT)],
    {
      stdio: ["ignore", "ignore", "inherit"],
    },
  );

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => stopServer(server);
}
