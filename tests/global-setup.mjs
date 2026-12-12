import { spawn } from "node:child_process";

const PORT = process.env.TEST_PORT || "3100";
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(server, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start saiu com código ${server.exitCode}`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${BASE_URL}`);
}

export default async function setup({ provide }) {
  // next start só carrega .env.production; o servidor de teste usa o banco local.
  process.loadEnvFile(".env.development");

  const server = spawn("npx", ["next", "start", "-p", PORT], {
    stdio: "inherit",
    detached: true,
  });

  const stop = () => {
    if (server.exitCode === null) process.kill(-server.pid, "SIGTERM");
  };

  try {
    await waitForServer(server);
  } catch (error) {
    stop();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return stop;
}
