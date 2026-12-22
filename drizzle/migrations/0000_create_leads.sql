CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  kind text NOT NULL,
  intent text,
  preferred_day text,
  preferred_time text,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text,
  listing_id text,
  listing_title text
);
CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;