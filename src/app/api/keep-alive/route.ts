import { row } from "@/lib/db";

// Vercel calls this once a day (vercel.json) so the free Supabase project, which pauses after a week without use, stays awake.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  const { n } = await row<{ n: number }>("SELECT count(*) AS n FROM products");
  return Response.json({ ok: true, products: n });
}
