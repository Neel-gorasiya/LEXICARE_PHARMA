import { row } from "@/lib/db";

// Product pictures uploaded in the admin. An id never changes its picture (replacing uploads a new one), so it caches for good.
export async function GET(_: Request, { params }: RouteContext<"/media/[id]">) {
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) return new Response("Not found", { status: 404 });
  const m = await row<{ mime: string; bytes: ArrayBuffer }>("SELECT mime, bytes FROM media WHERE id = ?", [id]);
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(m.bytes, {
    headers: {
      "Content-Type": m.mime,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
