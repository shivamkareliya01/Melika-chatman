/**
 * Server-only settings. In local development, values from .env.local are read
 * too; in production they come from the host's secrets.
 */
export async function serverEnv(name: string): Promise<string | undefined> {
  if (process.env[name]) return process.env[name];
  if (import.meta.env.DEV) {
    const { readFile } = await import("node:fs/promises");
    const { parseEnv } = await import("node:util");
    const text = await readFile(".env.local", "utf8").catch(() => "");
    return parseEnv(text)[name];
  }
  return undefined;
}
