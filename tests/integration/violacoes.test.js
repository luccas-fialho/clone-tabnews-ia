import { describe, expect, test, vi } from "vitest";

// Arquivo temporário: viola as regras de propósito para validar o CI.
describe("Violações propositais", () => {
  test("usa uma variável não utilizada e um mock", () => {
    const naoUsada = 1;
    const mock = vi.fn(() => 42);

    expect(mock()).toBe(42);
  });

  test("tem um expect que nunca é executado", () => {
    const itens = [];

    itens.forEach((item) => {
      expect(item).toBe(1);
    });
  });
});
