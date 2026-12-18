import { describe, expect, inject, test } from "vitest";
import database from "../../../../infra/database.js";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);
    expect(Math.abs(Date.now() - Date.parse(body.updated_at))).toBeLessThan(
      10_000,
    );

    const versionResult = await database.query("SHOW server_version;");
    const maxConnectionsResult = await database.query("SHOW max_connections;");

    expect(body.dependencies.database).toEqual({
      version: versionResult.rows[0].server_version,
      max_connections: Number(maxConnectionsResult.rows[0].max_connections),
      opened_connections: 1,
    });
    expect(body.dependencies.database.version).toBe("19.0");
  });

  // ERRO PROPOSITAL: teste sem expect para validar o lint no CI
  test("responde em JSON", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
