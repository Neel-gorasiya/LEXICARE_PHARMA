# Lexicare Pharma website

Next.js, TypeScript and Tailwind CSS, with a SQLite database (libSQL) and an admin portal at `/admin`.

```
npm install
npm run db:setup       # creates the database and copies in the catalogue (safe to run again)
npm run admin:create   # creates an admin, or sets a new password (there is no public sign-up)
npm run dev            # http://localhost:3000, admin at http://localhost:3000/admin/login
npm run build          # production build, then: npm start
npm run lint
```

## Data

- The database is `.data/lexicare.db` locally (not committed: it holds customer enquiries). Back it up like any file.
- Products, categories, enquiries, notes, admins and sessions live there. `src/data/*.json` is the original
  catalogue the database was seeded from; `db:setup` only adds products whose web address is missing, so it never
  overwrites an admin's edits.
- Admin changes reach the public pages at once (`revalidatePath`). Products are never deleted from the admin:
  they are archived, which hides them from the website.
- Uploaded product pictures are re-encoded to JPEG (max 2000 px, camera metadata dropped) and kept in the
  database, served from `/media/<id>`.
- The website's Send Enquiry, Request a Call Back, Submit Now (requirement / quote) and contact forms save to
  the `enquiries` table and show in the admin. The resume form on Careers still opens an email.

## Hosting on Vercel

Vercel has no lasting disk, so use a hosted libSQL database ([Turso](https://turso.tech), on the Vercel
Marketplace). Same SQL, no code change. See `.env.example`:

1. Create the database, then set `DATABASE_URL` and `DATABASE_AUTH_TOKEN` in the Vercel project (Production) and
   in a local `.env.local` (never committed) for the next step.
2. Back up `.data/lexicare.db`, then run `npm run db:copy` once: it copies every product, category, enquiry, note,
   picture and admin with the same ids, refuses to run if the hosted database already has data, and prints the counts.
3. Set a new admin password against it: `node --env-file=.env.local scripts/create-admin.mts`.
4. Deploy. The build reads the catalogue from the database, so the variables must be set before the first build.
   Session cookies are `Secure` in production, so the site must be served over HTTPS (Vercel does).

Picture uploads are scaled in the browser to stay under Vercel's 4.5 MB request limit and are kept in the database,
so nothing depends on Vercel's temporary disk. On Vercel the app refuses to start without `DATABASE_URL`.

| To change | Edit |
|---|---|
| Products, pictures, categories | The admin portal, `/admin/products` |
| Phone, email, addresses, menu | `src/lib/company.ts` |
| Product ranges and dosage forms | `src/lib/catalogue.ts` |
| Colours, fonts, spacing | `src/app/globals.css` |
| Page text | `src/app/<page>/page.tsx` |
| Photographs | `src/images/` (sources in `brand/IMAGE-SOURCES.md`) |
