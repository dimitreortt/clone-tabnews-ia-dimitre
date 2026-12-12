import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com data atual e informações do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);
    expect(Date.now() - Date.parse(body.updated_at)).toBeLessThan(60000);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });

  test("responde sem verificar nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
