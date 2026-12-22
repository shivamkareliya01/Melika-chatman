# Melika Chatman Realty

Real estate website for Melika Chatman (eXp Realty, The Alma Group).

## Settings

Copy `.env.example` to `.env.local` for local work; in production add the same names in Lovable > Secrets.

- `ADMIN_PASSWORD`: opens `/admin`, where enquiries are listed and exported
- `RESEND_API_KEY`, `LEAD_NOTIFY_TO`, `LEAD_NOTIFY_FROM`: email notice for new enquiries (optional)
- `SUPABASE_SERVICE_ROLE_KEY`: provided by Lovable; without it local enquiries go to `.data/leads.jsonl`

## Launch checklist

- Fill the bracketed values in `src/lib/site.ts`
- Replace the sample data in `src/data/` and the pictures in `public/media/`
- Have the wording on `/privacy` and `/terms` approved
- Set `launched: true` in `src/lib/site.ts` so search engines index the site

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0ab47d62-04de-457e-ac16-6d13e5b4b3ed).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
