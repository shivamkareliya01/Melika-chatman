import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";
import { serverEnv } from "./env.server";
import type { LeadInput } from "./leads.schema";

export type LeadRow = Tables<"leads">;

const LOCAL_FILE = ".data/leads.jsonl";

const orNull = (value: string) => (value.trim() === "" ? null : value.trim());

export function toRow(lead: LeadInput): TablesInsert<"leads"> {
  return {
    kind: lead.kind,
    intent: lead.kind === "consultation" ? lead.intent : null,
    preferred_day: lead.preferredDay,
    preferred_time: lead.preferredTime,
    full_name: lead.fullName,
    email: lead.email.toLowerCase(),
    phone: orNull(lead.phone),
    message: orNull(lead.message),
    listing_id: lead.kind === "tour" ? lead.listingId : null,
    listing_title: lead.kind === "tour" ? lead.listingTitle : null,
  };
}

/** Without the database key, local development keeps enquiries in a file instead. */
async function localFileOnly() {
  return import.meta.env.DEV && !(await serverEnv("SUPABASE_SERVICE_ROLE_KEY"));
}

export async function saveLead(lead: LeadInput): Promise<void> {
  const row = toRow(lead);

  if (await localFileOnly()) {
    const { appendFile, mkdir } = await import("node:fs/promises");
    await mkdir(".data", { recursive: true });
    const stored = { ...row, id: crypto.randomUUID(), created_at: new Date().toISOString() };
    await appendFile(LOCAL_FILE, `${JSON.stringify(stored)}\n`, "utf8");
    return;
  }

  const { error } = await supabaseAdmin.from("leads").insert(row);
  if (error) {
    console.error("[leads] insert failed", error.message);
    throw new Error("Could not save the request");
  }
}

/** Newest first. */
export async function readLeads(): Promise<LeadRow[]> {
  if (await localFileOnly()) {
    const { readFile } = await import("node:fs/promises");
    const text = await readFile(LOCAL_FILE, "utf8").catch(() => "");
    return text
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line) as LeadRow)
      .reverse();
  }

  const { data, error } = await supabaseAdmin
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) {
    console.error("[leads] read failed", error.message);
    throw new Error("Could not load enquiries");
  }
  return data;
}
