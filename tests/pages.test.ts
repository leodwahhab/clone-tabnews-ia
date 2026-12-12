import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test('responde 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toContain("Em Construção");
  });
});

describe("GET em endereço inexistente", () => {
  test("responde 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});
