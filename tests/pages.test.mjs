import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /", () => {
  test("retorna 200 e mostra 'Em Construção'", async () => {
    const response = await fetch(`${baseUrl}/`);
    expect(response.status).toBe(200);

    const html = await response.text();
    expect(html).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
  });
});

describe("GET /pagina-que-nao-existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(response.status).toBe(404);
  });
});
