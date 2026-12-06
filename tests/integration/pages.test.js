import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("Páginas", () => {
  test("GET / retorna 200 e exibe 'Em construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em construção");
  });

  test("GET em rota inexistente retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
