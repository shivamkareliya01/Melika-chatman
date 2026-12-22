import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { clientIp } from "./client-ip.server";
import { serverEnv } from "./env.server";
import { readLeads } from "./leads.server";
import { passwordMatches } from "./password";
import { createRateLimiter } from "./rate-limit";

const failures = createRateLimiter(5, 15 * 60_000);

/** Private: returns enquiries only to someone who knows ADMIN_PASSWORD. */
export const listLeads = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ password: z.string().max(200) }).parse(data))
  .handler(async ({ data }) => {
    const expected = await serverEnv("ADMIN_PASSWORD");
    if (!expected || expected.length < 10) {
      return {
        ok: false as const,
        error: "Set an ADMIN_PASSWORD of at least 10 characters on the server first.",
      };
    }
    const ip = clientIp();
    if (failures.blocked(ip)) {
      return { ok: false as const, error: "Too many attempts. Try again in 15 minutes." };
    }
    if (!(await passwordMatches(data.password, expected))) {
      failures.record(ip);
      return { ok: false as const, error: "That password is not right." };
    }
    return { ok: true as const, leads: await readLeads() };
  });
