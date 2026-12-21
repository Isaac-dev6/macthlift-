// End-to-end test of step 2 (real storage), against a LOCAL Supabase and a running app.
//
//   npx supabase start            # local Supabase (Docker)
//   npm run build && npm start    # the app, with .env.local pointing at the local Supabase
//   npm run test:storage
//
// It walks the real journey in a phone browser (questions → photos → result via the secret
// link), then checks in the database and the bucket what was stored, the visit totals, that
// nothing is readable with the public key, and that the two delete buttons really delete.
// Every check prints ✔ or ✘; the script exits with an error if one fails.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");

const APP = process.env.APP_URL ?? "http://localhost:3000";
const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);
const local = Object.fromEntries(
  execFileSync("npx", ["supabase", "status", "-o", "env"], { encoding: "utf8" })
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => [
      l.slice(0, l.indexOf("=")),
      l.slice(l.indexOf("=") + 1).replace(/^"|"$/g, ""),
    ]),
);
if (!/127\.0\.0\.1|localhost/.test(env.SUPABASE_URL)) {
  console.error(
    "Refusing to run: .env.local does not point at a local Supabase.",
  );
  process.exit(1);
}

const admin = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});
const anon = createClient(env.SUPABASE_URL, local.PUBLISHABLE_KEY, {
  auth: { persistSession: false },
});

let failures = 0;
function check(label, ok, detail = "") {
  console.log(`${ok ? "✔" : "✘"} ${label}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures++;
}

async function totals() {
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await admin
    .from("events")
    .select("locale, step, count")
    .eq("day", today);
  return Object.fromEntries(
    (data ?? []).map((r) => [`${r.locale}/${r.step}`, Number(r.count)]),
  );
}

// 1. Two big test photos carrying EXIF and a GPS position (Paris).
const dir = mkdtempSync(join(tmpdir(), "matchlift-test-"));
const files = [];
for (const [i, color] of [
  [1, { r: 200, g: 120, b: 80 }],
  [2, { r: 60, g: 120, b: 200 }],
]) {
  const path = join(dir, `photo-${i}.jpg`);
  await sharp({
    create: { width: 3000, height: 2000, channels: 3, background: color },
  })
    .jpeg()
    .withExif({
      IFD0: {
        Make: "TestCam",
        Model: "GPS-Phone",
        Copyright: "matchlift-test",
      },
      IFD3: {
        GPSLatitudeRef: "N",
        GPSLatitude: "48/1 51/1 24/1",
        GPSLongitudeRef: "E",
        GPSLongitude: "2/1 21/1 3/1",
      },
    })
    .toFile(path);
  files.push(path);
}
const inMeta = await sharp(files[0]).metadata();
check(
  "test photo has EXIF with GPS before upload",
  Boolean(inMeta.exif) && inMeta.exif.includes(Buffer.from("GPS-Phone")),
  `${inMeta.width}×${inMeta.height}`,
);

const before = await totals();

// 2. The journey, in a phone browser.
const browser = await chromium.launch();
const page = await (
  await browser.newContext({ ...devices["iPhone 13"], locale: "fr-FR" })
).newPage();
const pageErrors = [];
page.on("pageerror", (e) => pageErrors.push(e.message));

await page.goto(`${APP}/fr`, { waitUntil: "networkidle" });
await page.locator('a[href="/fr/questions"]').first().click();
await page.waitForURL("**/fr/questions");
const picks = [];
for (let q = 0; q < 4; q++) {
  const option = page.locator('[role="radio"]').nth(1);
  picks.push(await option.textContent());
  await option.click();
  await page.locator("[data-next]").click();
}
await page.waitForURL("**/fr/upload");
await page.locator('input[type="file"]').setInputFiles(files);
await page.locator('input[type="checkbox"]').check();
await page.getByRole("button", { name: "Lancer l'analyse" }).click();
await page.waitForURL(/\/fr\/r\/[A-Za-z0-9_-]{43}\/analyzing$/, {
  timeout: 30000,
});
await page.waitForURL(/\/fr\/r\/[A-Za-z0-9_-]{43}$/, { timeout: 30000 });
await page.locator("[data-errors] li").nth(1).waitFor({ timeout: 15000 });
await page.screenshot({ path: join(dir, "result.png"), fullPage: true });
const url = new URL(page.url());
const secret = url.pathname.split("/")[3];
check(
  "result reached through the secret link in the path",
  url.search === "" && secret.length === 43,
  url.pathname.replace(secret, "<secret>"),
);
check(
  "free result shows the score and the 2 errors",
  (await page.locator("[data-errors] li").count()) === 2,
);
const thumb = page.locator("[data-errors] img").first();
const thumbSrc = (await thumb.count()) ? await thumb.getAttribute("src") : "";
check(
  "user's first photo shown through a signed URL",
  /\/storage\/v1\/object\/sign\/photos\//.test(thumbSrc ?? ""),
);
const html = await page.content();
check(
  "no paid content in the page (bios, openers)",
  !html.includes("carbonara") && !html.includes("meilleure pizza"),
);

// Same link, other language.
await page.locator('a[aria-label="Passer en anglais"]:visible').first().click();
await page.waitForURL(`**/en/r/${secret}`);
await page
  .getByText("Your profile is working against you.")
  .waitFor({ timeout: 15000 })
  .catch(() => {});
check(
  "language switch keeps the secret link",
  await page.getByText("Your profile is working against you.").isVisible(),
);

// Unlock click is counted.
await page.locator(`a[href="/en/r/${secret}/unlock"]`).click();
await page.waitForURL(`**/en/r/${secret}/unlock`);

// 3. What is stored.
const hash = createHash("sha256").update(secret).digest("hex");
const { data: analysis } = await admin
  .from("analyses")
  .select("*")
  .eq("secret_hash", hash)
  .single();
check(
  "analysis stored, secret stored only as a hash",
  Boolean(analysis) && !JSON.stringify(analysis).includes(secret),
);
check(
  "questionnaire answers stored with it",
  Object.keys(analysis?.answers ?? {}).length === 4,
  JSON.stringify(analysis?.answers),
);
check("consent time recorded", Boolean(analysis?.consent_at));
const days = (a, b) => Math.round((new Date(a) - new Date(b)) / 86400000);
check(
  "results to be deleted after 90 days",
  days(analysis.delete_after, analysis.created_at) === 90,
);

const { data: images } = await admin
  .from("images")
  .select("*")
  .eq("analysis_id", analysis.id)
  .order("position");
check("2 images stored", images?.length === 2);
check(
  "images to be deleted after 7 days",
  images?.every((i) => days(i.delete_after, i.created_at) === 7),
);
for (const img of images ?? []) {
  const { data: blob } = await admin.storage
    .from("photos")
    .download(img.storage_path);
  const buf = Buffer.from(await blob.arrayBuffer());
  const meta = await sharp(buf).metadata();
  check(
    `photo ${img.position}: 1600 px max`,
    Math.max(meta.width, meta.height) <= 1600,
    `${meta.width}×${meta.height}`,
  );
  check(
    `photo ${img.position}: no EXIF, no GPS`,
    !meta.exif &&
      !buf.includes(Buffer.from("GPS-Phone")) &&
      !buf.includes(Buffer.from("TestCam")),
  );
}

// 4. Visit totals (today, per language).
const after = await totals();
const diff = (k) => (after[k] ?? 0) - (before[k] ?? 0);
check("counted: visit", diff("fr/visit") >= 1, `+${diff("fr/visit")}`);
check("counted: analysis started", diff("fr/analysis_started") === 1);
check("counted: upload completed", diff("fr/upload_completed") === 1);
check(
  "counted: free result viewed (fr + en)",
  diff("fr/free_result_viewed") >= 1 && diff("en/free_result_viewed") >= 1,
);
check("counted: unlock clicked", diff("en/unlock_clicked") === 1);
const { data: eventCols } = await admin.from("events").select("*").limit(1);
check(
  "events hold totals only",
  Object.keys(eventCols?.[0] ?? {})
    .sort()
    .join() === "count,day,locale,step",
);

// 5. Nothing readable with the public key; signed URL works, plain URL does not.
for (const table of ["analyses", "images", "payments", "events"]) {
  const { data, error } = await anon.from(table).select("*").limit(1);
  check(
    `public key cannot read ${table}`,
    Boolean(error) || (data ?? []).length === 0,
    error?.code ?? "0 rows",
  );
}
const { error: anonInsert } = await anon
  .from("analyses")
  .insert({
    secret_hash: "0".repeat(64),
    locale: "fr",
    consent_at: new Date().toISOString(),
  });
check("public key cannot write", Boolean(anonInsert), anonInsert?.code);
const { error: anonDl } = await anon.storage
  .from("photos")
  .download(images[0].storage_path);
check("public key cannot download a photo", Boolean(anonDl));
const publicUrl = `${env.SUPABASE_URL}/storage/v1/object/public/photos/${images[0].storage_path}`;
check("no public URL for photos", (await fetch(publicUrl)).status >= 400);
check("signed URL serves the photo", (await fetch(thumbSrc)).status === 200);
// Streamed page: the "not found" screen arrives inside a 200 response (it is never indexed).
await page.goto(`${APP}/fr/r/${"A".repeat(43)}`);
await page
  .getByText("Page introuvable")
  .waitFor({ timeout: 10000 })
  .catch(() => {});
check(
  "unknown secret shows « Page introuvable »",
  await page.getByText("Page introuvable").isVisible(),
);
const noConsent = new FormData();
noConsent.set("consent", "no");
check(
  "upload refused without the 18+ consent",
  (await fetch(`${APP}/api/analyses`, { method: "POST", body: noConsent }))
    .status === 400,
);

// 6. Immediate deletion from the result page.
await page.goto(`${APP}/fr/r/${secret}`, { waitUntil: "networkidle" });
await page
  .getByRole("button", { name: "Supprimer mes photos maintenant" })
  .click();
await page.getByText("Tes photos sont supprimées.").waitFor();
const { data: left } = await admin
  .from("images")
  .select("id")
  .eq("analysis_id", analysis.id);
const { data: files2 } = await admin.storage.from("photos").list(analysis.id);
check(
  "« Supprimer mes photos » deletes rows and files",
  left?.length === 0 && files2?.length === 0,
);

page.once("dialog", (d) => d.accept());
await page.getByRole("button", { name: "Supprimer toute mon analyse" }).click();
await page.getByText("Ton analyse est supprimée.").waitFor();
const { data: gone } = await admin
  .from("analyses")
  .select("id")
  .eq("id", analysis.id);
check(
  "« Supprimer toute mon analyse » deletes the analysis",
  gone?.length === 0,
);
await page.goto(`${APP}/fr/r/${secret}`);
await page
  .getByText("Page introuvable")
  .waitFor({ timeout: 10000 })
  .catch(() => {});
check(
  "the link no longer works",
  await page.getByText("Page introuvable").isVisible(),
);

check("no browser errors", pageErrors.length === 0, pageErrors.join(" | "));
await browser.close();
writeFileSync(join(dir, "done"), "");
console.log(`Screenshot of the result: ${join(dir, "result.png")}`);

console.log(
  failures ? `\n${failures} check(s) failed.` : "\nAll checks passed.",
);
process.exit(failures ? 1 : 0);
