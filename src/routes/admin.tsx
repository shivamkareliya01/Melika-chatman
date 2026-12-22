import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { TextField } from "@/components/forms/fields";
import { PageIntro } from "@/components/site/PageIntro";
import { Button } from "@/components/ui/button";
import { listLeads } from "@/lib/admin.functions";
import { toCsv } from "@/lib/csv";
import { site } from "@/lib/site";
import type { Tables } from "@/integrations/supabase/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: `Enquiries | ${site.agentName}` },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type Lead = Tables<"leads">;

const COLUMNS = [
  "created_at",
  "kind",
  "full_name",
  "email",
  "phone",
  "intent",
  "listing_title",
  "preferred_day",
  "preferred_time",
  "message",
] as const;

const when = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

function download(leads: Lead[]) {
  const url = URL.createObjectURL(new Blob([toCsv(leads, COLUMNS)], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "enquiries.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function AdminPage() {
  const [password, setPassword] = useState("");
  const load = useServerFn(listLeads);
  const mutation = useMutation({ mutationFn: () => load({ data: { password } }) });
  const result = mutation.data;
  const leads = result?.ok ? result.leads : null;
  const error = mutation.isError
    ? "Could not load enquiries. Please try again."
    : result && !result.ok
      ? result.error
      : null;

  return (
    <>
      <PageIntro eyebrow="Private" title="Enquiries." />
      <div className="container-site section-y">
        {leads ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-semibold" role="status">
                {leads.length} {leads.length === 1 ? "enquiry" : "enquiries"}
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => mutation.mutate()}
                  disabled={mutation.isPending}
                >
                  Refresh
                </Button>
                <Button onClick={() => download(leads)} disabled={leads.length === 0}>
                  Download CSV
                </Button>
              </div>
            </div>
            <ul className="mt-8 grid gap-4">
              {leads.map((lead) => (
                <li key={lead.id} className="rounded-[20px] border border-border p-6 break-words">
                  <p className="eyebrow text-champagne-deep">
                    {lead.kind} · {when.format(new Date(lead.created_at))}
                  </p>
                  <h2 className="mt-3 text-xl">{lead.full_name}</h2>
                  <p className="mt-2">
                    <a className="underline underline-offset-4" href={`mailto:${lead.email}`}>
                      {lead.email}
                    </a>
                    {lead.phone ? ` · ${lead.phone}` : ""}
                  </p>
                  <p className="mt-2 text-muted-foreground">
                    {lead.listing_title ?? `Goal: ${lead.intent}`} · {lead.preferred_day},{" "}
                    {lead.preferred_time}
                  </p>
                  {lead.message ? <p className="mt-3 whitespace-pre-wrap">{lead.message}</p> : null}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <form
            className="max-w-sm space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              mutation.mutate();
            }}
          >
            <TextField
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {error ? (
              <p role="alert" className="text-sm font-medium text-destructive">
                {error}
              </p>
            ) : null}
            <Button type="submit" disabled={mutation.isPending || password === ""}>
              {mutation.isPending ? "Checking..." : "View enquiries"}
            </Button>
          </form>
        )}
      </div>
    </>
  );
}
