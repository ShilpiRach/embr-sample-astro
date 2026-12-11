import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// Test fixture store: survives reloads on one replica, not restarts or other replicas.
const storePath = process.env.SIGNUP_STORE_PATH ?? path.join(os.tmpdir(), "builder-signups.json");
let queue: Promise<unknown> = Promise.resolve();

type Signup = { id: string; key: string; name: string };

async function load(): Promise<{ signups: Signup[] }> {
  try {
    return JSON.parse(await readFile(storePath, "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { signups: [] };
    throw error;
  }
}

export async function listSignups() {
  await queue;
  return (await load()).signups;
}

export function saveSignup({ name, key }: { name: string; key: string }) {
  const run = queue.then(async () => {
    const data = await load();
    const existing = data.signups.find((signup) => signup.key === key);
    if (existing) return { id: existing.id, replayed: true };
    const signup = { id: `sig_${data.signups.length + 1}`, key, name };
    data.signups.push(signup);
    await mkdir(path.dirname(storePath), { recursive: true });
    await writeFile(storePath, JSON.stringify(data));
    return { id: signup.id, replayed: false };
  });
  queue = run.catch(() => {});
  return run;
}