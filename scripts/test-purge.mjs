// Proof of the scheduled deletion (7 days for photos, 90 days for results), on a LOCAL Supabase.
//
//   npx supabase start
//   npm run test:purge
//
// Creates three test analyses with a real photo file in the bucket, forces their dates into the
// past, then runs exactly what pg_cron runs every hour (select public.request_purge()), and
// checks what is left:
//   A. photos 8 days old, result 8 days old  -> photo deleted, result kept
//   B. result 91 days old (with a payment)   -> everything deleted
//   C. created now (control)                 -> untouched
// Every check prints ✔ or ✘; the script exits with an error if one fails.

import { execFileSync } from "node:child_process";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);
if (!/127\.0\.0\.1|localhost/.test(env.SUPABASE_URL)) {
  console.error(
    "Refusing to run: .env.local does not point at a local Supabase.",
  );
  process.exit(1);
}
const db = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});
const sql = (query) =>
  execFileSync(
    "docker",
    ["exec", "supabase_db_matchlift", "psql", "-U", "postgres", "-Atc", query],
    {
      encoding: "utf8",
    },
  ).trim();

let failures = 0;
function check(label, ok, detail = "") {
  console.log(`${ok ? "✔" : "✘"} ${label}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures++;
}
const ago = (days) => new Date(Date.now() - days * 86400000).toISOString();
const photo = await sharp({
  create: { width: 64, height: 64, channels: 3, background: "#888" },
})
  .jpeg()
  .toBuffer();

async function makeAnalysis(label, { createdDaysAgo }) {
  const created = ago(createdDaysAgo);
  const created90 = new Date(
    new Date(created).getTime() + 90 * 86400000,
  ).toISOString();
  const created7 = new Date(
    new Date(created).getTime() + 7 * 86400000,
  ).toISOString();
  const { data: a, error } = await db
    .from("analyses")
    .insert({
      secret_hash: createHash("sha256").update(randomBytes(32)).digest("hex"),
      locale: "fr",
      consent_at: created,
      answers: { test: label },
      created_at: created,
      delete_after: created90,
    })
    .select("id")
    .single();
  if (error) throw error;
  const imageId = randomUUID();
  const path = `${a.id}/${imageId}.jpg`;
  const { error: upError } = await db.storage
    .from("photos")
    .upload(path, photo, { contentType: "image/jpeg" });
  if (upError) throw upError;
  const { error: imgError } = await db.from("images").insert({
    id: imageId,
    analysis_id: a.id,
    position: 1,
    storage_path: path,
    width: 64,
    height: 64,
    bytes: photo.length,
    created_at: created,
    delete_after: created7,
  });
  if (imgError) throw imgError;
  console.log(
    `  ${label}: created ${created.slice(0, 10)}, photo deleted after ${created7.slice(0, 10)}, result after ${created90.slice(0, 10)}`,
  );
  return { id: a.id, path };
}

async function state({ id, path }) {
  const [{ data: a }, { data: imgs }, { data: files }, { data: pays }] =
    await Promise.all([
      db
        .from("analyses")
        .select("id, photos_deleted_at")
        .eq("id", id)
        .maybeSingle(),
      db.from("images").select("id").eq("analysis_id", id),
      db.storage.from("photos").list(id),
      db.from("payments").select("id").eq("analysis_id", id),
    ]);
  return {
    analysis: Boolean(a),
    photosDeletedAt: a?.photos_deleted_at ?? null,
    imageRows: imgs?.length ?? 0,
    files: (files ?? []).filter((f) => path.endsWith(f.name)).length,
    payments: pays?.length ?? 0,
  };
}

console.log(`Today: ${new Date().toISOString()}`);
console.log(
  `Schedule: ${sql("select jobname || ' | ' || schedule || ' | ' || command from cron.job")}`,
);
console.log("Test data (dates forced into the past):");
const A = await makeAnalysis("A", { createdDaysAgo: 8 });
const B = await makeAnalysis("B", { createdDaysAgo: 91 });
const C = await makeAnalysis("C", { createdDaysAgo: 0 });
await db
  .from("payments")
  .insert({ analysis_id: B.id, provider: "demo", status: "paid" });

const beforeB = await state(B);
check(
  "before: B has its analysis, photo file and payment",
  beforeB.analysis && beforeB.files === 1 && beforeB.payments === 1,
);

// Exactly what pg_cron runs every hour.
const requestId = sql("select public.request_purge()");
let response = "";
for (let i = 0; i < 30 && !response; i++) {
  await new Promise((r) => setTimeout(r, 1000));
  response = sql(
    `select status_code || ' ' || content from net._http_response where id = ${Number(requestId)}`,
  );
}
check("purge function answered", response.startsWith("200"), response);

const a = await state(A);
check("A (8 days): photo file deleted", a.files === 0);
check("A (8 days): image row deleted", a.imageRows === 0);
check(
  "A (8 days): result kept, marked photos deleted",
  a.analysis && Boolean(a.photosDeletedAt),
);
const b = await state(B);
check("B (91 days): analysis deleted", !b.analysis);
check(
  "B (91 days): photo file and row deleted",
  b.files === 0 && b.imageRows === 0,
);
check("B (91 days): payment deleted with it", b.payments === 0);
const c = await state(C);
check(
  "C (today): untouched",
  c.analysis && c.files === 1 && c.imageRows === 1 && !c.photosDeletedAt,
);

// Clean up what is left of the test.
await db.storage.from("photos").remove([C.path]);
await db.from("analyses").delete().in("id", [A.id, C.id]);

console.log(
  failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.",
);
process.exit(failures ? 1 : 0);
