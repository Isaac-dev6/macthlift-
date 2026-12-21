// MatchLift: deletes what is past its retention date. Called every hour by pg_cron
// (see supabase/migrations/20261221090100_purge_schedule.sql).
//
// 1. Photo files whose image row is past its 7 days, or whose analysis is past its 90 days,
//    are removed from the private "photos" bucket through the Storage API.
// 2. Their image rows are deleted and the analysis is marked photos_deleted_at.
// 3. Analyses past their 90 days are deleted (their payments go with them).
//
// Only a caller holding PURGE_SECRET can run it. Running it twice is harmless.
// No imports: plain fetch against the project's REST and Storage APIs.

const BUCKET = "photos";
const BATCH = 500;
const MAX_ROUNDS = 20;

type Row = { id: string; analysis_id?: string; storage_path?: string };

function api(url: string, key: string) {
  const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  async function call(method: string, path: string, body?: unknown, extra: Record<string, string> = {}) {
    const res = await fetch(`${url}${path}`, {
      method,
      headers: { ...headers, ...extra },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${method} ${path.split("?")[0]} -> ${res.status} ${await res.text()}`);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }
  return call;
}

Deno.serve(async (req) => {
  const secret = Deno.env.get("PURGE_SECRET");
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Forbidden", { status: 403 });
  }

  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SECRET_KEY") ?? Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return Response.json({ error: "missing Supabase env" }, { status: 500 });

  const call = api(url, key);
  const now = new Date().toISOString();
  const nowQ = encodeURIComponent(now);
  let imagesDeleted = 0;
  let analysesDeleted = 0;

  try {
    for (let round = 0; round < MAX_ROUNDS; round++) {
      const expired: Row[] = await call("GET", `/rest/v1/analyses?select=id&delete_after=lte.${nowQ}&limit=${BATCH}`);
      const expiredIds = expired.map((a) => a.id);

      const or = expiredIds.length
        ? `or=(delete_after.lte.${nowQ},analysis_id.in.(${expiredIds.join(",")}))`
        : `delete_after=lte.${nowQ}`;
      const images: Row[] = await call("GET", `/rest/v1/images?select=id,analysis_id,storage_path&${or}&limit=${BATCH}`);

      if (images.length) {
        // Files first: if this fails, the rows stay and the next run tries again.
        await call("DELETE", `/storage/v1/object/${BUCKET}`, { prefixes: images.map((i) => i.storage_path) });
        await call("DELETE", `/rest/v1/images?id=in.(${images.map((i) => i.id).join(",")})`);
        const touched = [...new Set(images.map((i) => i.analysis_id))];
        await call(
          "PATCH",
          `/rest/v1/analyses?id=in.(${touched.join(",")})&photos_deleted_at=is.null`,
          { photos_deleted_at: now },
          { Prefer: "return=minimal" },
        );
        imagesDeleted += images.length;
      }

      // Analyses only once none of their photos is left (a cascade would orphan the files).
      if (expiredIds.length && images.length < BATCH) {
        await call("DELETE", `/rest/v1/analyses?id=in.(${expiredIds.join(",")})`);
        analysesDeleted += expiredIds.length;
      }

      if (images.length < BATCH && expiredIds.length < BATCH) break;
    }
  } catch (error) {
    console.error("purge-expired failed", error);
    return Response.json({ error: String((error as Error)?.message ?? error), imagesDeleted, analysesDeleted }, {
      status: 500,
    });
  }

  console.log(`purge-expired: ${imagesDeleted} images, ${analysesDeleted} analyses`);
  return Response.json({ imagesDeleted, analysesDeleted });
});
