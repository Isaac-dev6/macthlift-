/**
 * Builds preview/index.html: a single-file, clickable snapshot of every screen
 * of the running app (FR and EN), to view on a phone without running anything.
 *
 * Usage:
 *   npm run build && npm start      (in another terminal)
 *   npm run preview:build
 *
 * Needs Playwright with Chromium (preinstalled in the cloud dev environment;
 * elsewhere: npm i -D playwright && npx playwright install chromium).
 * The snapshot is made from the real rendered pages; only the clicks between
 * screens are re-wired in plain JavaScript.
 */
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");

const BASE = process.env.PREVIEW_BASE ?? "http://localhost:3000";
const LOCALES = ["fr", "en"];
const QUESTION_COUNT = 4;
const ANALYZING_STEPS = 4;
const messages = Object.fromEntries(
  LOCALES.map((l) => [l, JSON.parse(readFileSync(`messages/${l}.json`, "utf8"))]),
);

const browser = await chromium.launch();
const context = await browser.newContext({ ...devices["iPhone 13"] });
const states = [];
let css = "";
let htmlClass = "";

/** Serialises the page body, rewriting links to #state ids and tagging interactive bits. */
async function capture(page, id, kind, extra = {}) {
  const html = await page.evaluate(
    ({ id, kind, extra }) => {
      const body = document.body.cloneNode(true);
      body.querySelectorAll("script, template, next-route-announcer, [hidden]").forEach((n) => n.remove());

      body.querySelectorAll("a[href]").forEach((a) => {
        const path = a.getAttribute("href").split("?")[0];
        const m = path.match(/^\/(fr|en)(?:\/([a-z-]+))?\/?$/);
        if (m) a.setAttribute("href", `#${m[1]}-${m[2] ?? "home"}`);
      });

      if (kind === "question") {
        // Tap an answer to select it, then « Continuer » goes to the next question.
        body.querySelectorAll('[role="radio"]').forEach((b) => b.setAttribute("data-act", "answer"));
        body.querySelector("[data-next]")?.setAttribute("data-go", extra.next);
        body.querySelectorAll("main button[aria-label]").forEach((b) => b.setAttribute("data-go", extra.prev));
      }
      if (kind === "upload") {
        body.querySelector('input[type="file"]')?.setAttribute("data-act", "files");
        body.querySelector('input[type="checkbox"]')?.setAttribute("data-act", "consent");
        const submit = [...body.querySelectorAll("button")].find((b) => b.closest(".ml-bottom-bar"));
        submit?.setAttribute("data-act", "upload-submit");
        submit?.nextElementSibling?.setAttribute("data-act", "consent-hint");
        body.querySelector('[aria-live="polite"]')?.setAttribute("data-act", "count");
      }
      if (kind === "unlock") body.querySelector("form")?.setAttribute("data-act", "unlock");
      if (kind === "report") {
        body.querySelectorAll("button[data-copy]").forEach((b) => {
          b.setAttribute("data-act", "copy");
          b.setAttribute("data-text", b.getAttribute("data-copy"));
        });
      }
      if (kind === "report" || kind === "result") {
        body.querySelectorAll("button").forEach((b) => {
          if (extra.deleteLabels.includes(b.textContent)) b.setAttribute("data-act", "delete");
        });
      }
      // The photo gallery's radios (ph-*) are wired to labels and a <style> by id: give them a
      // per-screen prefix, since the FR and EN screens share one document.
      body.querySelectorAll('[id^="ph-"]').forEach((el) => (el.id = `${id}-${el.id}`));
      body.querySelectorAll('label[for^="ph-"]').forEach((el) => el.setAttribute("for", `${id}-${el.getAttribute("for")}`));
      body.querySelectorAll("style").forEach((el) => {
        el.textContent = el.textContent.replace(/(#|for=")ph-/g, `$1${id}-ph-`);
      });
      // Stable ids for the other form fields (lets the viewer restore typed values).
      body.querySelectorAll('input:not([type=hidden]):not([type=file]):not([id*="-ph-"])').forEach((input, i) => {
        input.id = `${id}-f${i}`;
      });
      // Radio groups (photo gallery, segmented controls): one group per screen.
      body.querySelectorAll("input[type=radio][name]").forEach((el) => el.setAttribute("name", `${id}-${el.getAttribute("name")}`));
      return body.innerHTML;
    },
    { id, kind, extra },
  );
  states.push({ id, html });
}

for (const locale of LOCALES) {
  const page = await context.newPage();
  const go = (path) => page.goto(`${BASE}/${locale}${path}`, { waitUntil: "networkidle" });

  await go("");
  if (!css) {
    const hrefs = await page.$$eval('link[rel="stylesheet"]', (ls) => ls.map((l) => l.href));
    for (const href of hrefs) {
      let sheet = await (await fetch(href)).text();
      // Inline the self-hosted fonts so the single file needs nothing else.
      for (const [, url] of sheet.matchAll(/url\(([^)]+\.woff2)\)/g)) {
        const bytes = Buffer.from(await (await fetch(new URL(url.replace(/["']/g, ""), href))).arrayBuffer());
        sheet = sheet.replaceAll(url, `data:font/woff2;base64,${bytes.toString("base64")}`);
      }
      css += sheet;
    }
    // Keep the font variables the layout sets on <html>.
    htmlClass = await page.evaluate(() => document.documentElement.className);
  }
  await capture(page, `${locale}-home`, "page");

  await go("/questions");
  for (let k = 1; k <= QUESTION_COUNT; k++) {
    const id = k === 1 ? `${locale}-questions` : `${locale}-questions-${k}`;
    const prev = k === 1 ? `${locale}-home` : k === 2 ? `${locale}-questions` : `${locale}-questions-${k - 1}`;
    const next = k === QUESTION_COUNT ? `${locale}-upload` : `${locale}-questions-${k + 1}`;
    await capture(page, id, "question", { prev, next });
    if (k < QUESTION_COUNT) {
      await page.getByRole("radio").first().click();
      await page.locator("[data-next]").click();
      await page.waitForTimeout(100);
    }
  }

  await go("/upload");
  await capture(page, `${locale}-upload`, "upload");

  // Analyzing: freeze the timers and capture each step.
  const analyzing = await context.newPage();
  await analyzing.clock.install();
  await analyzing.goto(`${BASE}/${locale}/analyzing`, { waitUntil: "networkidle" });
  for (let s = 0; s < ANALYZING_STEPS; s++) {
    await capture(analyzing, s === 0 ? `${locale}-analyzing` : `${locale}-analyzing-${s + 1}`, "page");
    await analyzing.clock.runFor(900);
  }
  await analyzing.close();

  for (const [path, kind] of [
    ["result", "result"],
    ["unlock", "unlock"],
    ["report", "report"],
    ["photos", "page"],
    ["parcours", "page"],
    ["mission", "page"],
    ["progres", "page"],
    ["privacy", "page"],
    ["terms", "page"],
  ]) {
    await go(`/${path}`);
    const m = messages[locale];
    await capture(page, `${locale}-${path}`, kind, {
      deleteLabels: [m.deleteData.photos, m.deleteData.all],
    });
  }
  await go("/page-introuvable");
  await capture(page, `${locale}-404`, "page");
  await page.close();
}
await browser.close();

const strings = Object.fromEntries(
  LOCALES.map((l) => {
    const m = messages[l];
    return [
      l,
      {
        submit: m.upload.submit,
        submitDemo: m.upload.submitDemo,
        errorEmail: m.unlock.errorEmail,
        errorWaiver: m.unlock.errorWaiver,
        copied: m.report.copied,
        demoDone: m.deleteData.demoDone,
        swipeDone: m.mission.swipeDone,
        maxImages: 9, // productConfig.upload.maxImages
      },
    ];
  }),
);

// Example photos (public/photos) repeat on many screens: each is embedded once, and the
// runtime sets the src of every <img data-photo>.
const photos = {};
const sections = states
  // SVG ids (the wave's mask) repeat across screens; a hidden screen's defs don't paint,
  // so each screen gets its own id suffix.
  .map((s, n) => ({ ...s, html: s.html.replace(/(id="|url\(#|href="#)(ml-wave-[\w-]+)/g, `$1$2-s${n}`) }))
  .map((s) => ({
    ...s,
    html: s.html.replace(/src="\/photos\/([\w-]+)\.webp"/g, (_, name) => {
      photos[name] ??= `data:image/webp;base64,${readFileSync(`public/photos/${name}.webp`).toString("base64")}`;
      return `data-photo="${name}"`;
    }),
  }))
  .map((s) => `<section data-state="${s.id}" class="flex min-h-dvh flex-col" hidden>${s.html}</section>`)
  .join("\n");

const runtime = `
{
  const S = ${JSON.stringify(strings)};
  const steps = ${ANALYZING_STEPS};
  let timer;
  const lang = (id) => id.slice(0, 2);
  const show = (id) => {
    let el = document.querySelector('section[data-state="' + id + '"]');
    if (!el) { id = (navigator.language || 'fr').startsWith('en') ? 'en-home' : 'fr-home'; el = document.querySelector('section[data-state="' + id + '"]'); }
    document.querySelectorAll('section[data-state]').forEach((s) => (s.hidden = s !== el));
    document.documentElement.lang = lang(id);
    scrollTo(0, 0);
    clearTimeout(timer);
    const m = id.match(/^(fr|en)-analyzing(?:-(\\d))?$/);
    if (m) {
      const n = Number(m[2] || 1);
      timer = setTimeout(() => { location.hash = n < steps ? m[1] + '-analyzing-' + (n + 1) : m[1] + '-result'; }, n < steps ? 900 : 1300);
    }
  };
  const P = ${JSON.stringify(photos)};
  document.querySelectorAll('img[data-photo]').forEach((img) => { img.src = P[img.dataset.photo]; });
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  show(location.hash.slice(1));

  const sectionOf = (el) => el.closest('section[data-state]');
  document.addEventListener('click', (e) => {
    const answer = e.target.closest('[data-act=answer]');
    if (answer) {
      const sec = sectionOf(answer);
      sec.querySelectorAll('[data-act=answer]').forEach((b) => {
        const on = b === answer;
        b.setAttribute('aria-checked', String(on));
        const dot = b.querySelector('[data-dot]');
        dot.classList.toggle('border-accent', on); dot.classList.toggle('bg-accent', on); dot.classList.toggle('text-ink', on);
        dot.classList.toggle('border-[#4b5060]', !on); dot.classList.toggle('text-transparent', !on);
      });
      sec.querySelector('[data-next]').disabled = false;
      return;
    }
    const scroll = e.target.closest('[data-scroll]');
    if (scroll) { sectionOf(scroll).querySelector(scroll.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const go = e.target.closest('[data-go]');
    if (go) { if (!go.disabled) location.hash = go.dataset.go; return; }
    const copy = e.target.closest('[data-act=copy]');
    if (copy) {
      const span = copy.querySelector('[data-label]') || copy;
      const label = span.textContent;
      navigator.clipboard?.writeText(copy.dataset.text).then(() => {
        span.textContent = S[lang(sectionOf(copy).dataset.state)].copied;
        copy.classList.add('!bg-accent', '!text-ink');
        setTimeout(() => { span.textContent = label; copy.classList.remove('!bg-accent', '!text-ink'); }, 1800);
      }).catch(() => {});
      return;
    }
    const del = e.target.closest('[data-act=delete]');
    if (del) {
      const box = del.parentElement;
      let msg = box.querySelector('[role=status]');
      if (!msg) { msg = document.createElement('p'); msg.role = 'status'; msg.className = 'text-center text-base text-muted'; box.append(msg); }
      msg.textContent = S[lang(sectionOf(del).dataset.state)].demoDone;
      return;
    }
    const up = e.target.closest('[data-act=upload-submit]');
    if (up && !up.disabled) location.hash = lang(sectionOf(up).dataset.state) + '-analyzing';
  });

  document.addEventListener('change', (e) => {
    const sec = sectionOf(e.target);
    if (!sec) return;
    const s = S[lang(sec.dataset.state)];
    if (e.target.matches('[data-act=consent]')) {
      sec.querySelector('[data-act=upload-submit]').disabled = !e.target.checked;
      const hint = sec.querySelector('[data-act=consent-hint]');
      if (hint) hint.hidden = e.target.checked;
    }
    if (e.target.matches('[data-act=files]')) {
      let grid = sec.querySelector('.preview-grid');
      if (!grid) {
        grid = document.createElement('ul');
        grid.className = 'preview-grid grid grid-cols-3 gap-2.5';
        sec.querySelector('[data-act=count]').closest('p').after(grid);
      }
      for (const f of [...e.target.files].slice(0, s.maxImages - grid.children.length)) {
        const li = document.createElement('li');
        li.className = 'relative aspect-square overflow-hidden rounded-2xl bg-surface-2';
        const img = document.createElement('img');
        img.src = URL.createObjectURL(f); img.alt = ''; img.className = 'size-full object-cover';
        li.append(img); grid.append(li);
      }
      const n = grid.children.length;
      const count = sec.querySelector('[data-act=count]');
      count.textContent = count.textContent.replace(/^\\d+/, n);
      sec.querySelector('[data-act=upload-submit] [data-label]').textContent = n ? s.submit : s.submitDemo;
      e.target.value = '';
    }
  });

  // Swipe to confirm (mission of the day): same behaviour as src/components/SwipeConfirm.tsx.
  let drag = null;
  const room = (h) => h.parentElement.clientWidth - h.offsetWidth - 8;
  const finish = (h) => {
    h.style.transform = 'translateX(' + room(h) + 'px)';
    h.closest('[data-mission]')?.setAttribute('data-done', 'true');
    const label = h.parentElement.querySelector('[data-swipe-label]');
    if (label) label.textContent = S[lang(sectionOf(h).dataset.state)].swipeDone;
    h.setAttribute('aria-pressed', 'true');
  };
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest('.ml-swipe__handle');
    if (!h || h.closest('[data-mission]')?.dataset.done === 'true') return;
    drag = { h, x: e.clientX }; h.classList.remove('is-back'); h.setPointerCapture(e.pointerId);
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.h.style.transform = 'translateX(' + Math.max(0, Math.min(room(drag.h), e.clientX - drag.x)) + 'px)';
  });
  const release = (e) => {
    if (!drag) return;
    const { h, x } = drag; drag = null;
    if (e.clientX - x >= room(h) * 0.9) finish(h);
    else { h.classList.add('is-back'); h.style.transform = 'translateX(0)'; }
  };
  document.addEventListener('pointerup', release);
  document.addEventListener('pointercancel', release);
  document.addEventListener('keydown', (e) => {
    const h = e.target.closest?.('.ml-swipe__handle');
    if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); finish(h); }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-act=unlock]');
    if (!form) return;
    e.preventDefault();
    const l = lang(sectionOf(form).dataset.state);
    const email = form.querySelector('input[type=email]');
    const waiver = form.querySelector('input[type=checkbox]');
    const hint = form.querySelector('#email-hint');
    hint.dataset.base ??= hint.textContent;
    let err = form.querySelector('.waiver-error');
    if (!err) { err = document.createElement('p'); err.className = 'waiver-error text-base text-bad'; waiver.closest('label').after(err); }
    err.textContent = '';
    hint.textContent = hint.dataset.base; hint.classList.replace('text-bad', 'text-muted');
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.value.trim())) {
      hint.textContent = S[l].errorEmail; hint.classList.replace('text-muted', 'text-bad'); email.focus(); return;
    }
    if (!waiver.checked) { err.textContent = S[l].errorWaiver; return; }
    location.hash = l + '-report';
  });
}
`;

// Restores typed values when the viewer reloads the page (published-page convention).
const hot = `<script type="module">const h=self.claude?.hot,$=i=>document.getElementById(i),v=e=>/checkbox|radio/.test(e.type)?e.checked:e.value,was={},t={},L=new Promise(r=>addEventListener('DOMContentLoaded',r)).then(()=>document.querySelectorAll('input,textarea,select').forEach(e=>{if(/^[cr]|-o/.test(e.type)||!/[^a-z](file|select-m.*|pass(wd|words?|code|phrase|port)?|pwd|[a-z]*(secret|token)|(api|private)[\\W_]*keys?|cc(n.*)?|(credit|debit)?card(n.*)?|cv[vc]|security[\\W_]*(code|num.*)|ssn|iban|pin(code)?|t?otp|(account|routing)[\\W_]*n(um(ber)?|o)|one-time)[^a-z]/i.test(['',e.type,e.id,e.name,e.autocomplete,e.ariaLabel,e.placeholder,e.labels?.[0]?.textContent,''].join().replace(/[A-Z]+/g,c=>' '+c)))was[e.id]=v(e)}));let n=0;for(const x of['keydown','pointerdown'])addEventListener(x,e=>e.isTrusted&&(n=0),true);addEventListener('input',e=>{t[e.target.id]=1;h?.snapshot(()=>({_:Object.keys(t).filter(i=>i in was&&$(i)).map(i=>[i,was[i],v($(i))]),n:n+1}))},true);h?.ready(async d=>{await L;if((n=d.n|0)<9)d._?.forEach(([i,a,b])=>{const e=$(i),c=e&&v(e);if(e&&was[i]===a&&c!==b)if(b===!!b)e.click();else if(e.value=b,e.value!==b)e.value=c;else for(const x of['input','change'])e.dispatchEvent(new Event(x,{bubbles:true}))})})</script>`;

const doc = `<!DOCTYPE html>
<html lang="fr" class="${htmlClass}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>MatchLift, aperçu de l'étape 1.13 (style Upgrade)</title>
<meta name="claude:search" content="Clickable mobile preview of MatchLift, a dating-profile review app, in French and English. You tap through the audit (home, questions, photo upload, analysis, free score, unlock screen, full report) and three level-2 concept screens (journey, mission of the day with swipe to confirm, progress). Deep black, anthracite cards, one lime accent, Inter type, an animated score ring, a lime pill button fixed at the bottom and red only for errors. All data is made up.">
<style>${css}
section[hidden]{display:none!important}
</style>
</head>
<body>
${sections}
<script>${runtime}</script>
${hot}
</body>
</html>`;

mkdirSync("preview", { recursive: true });
writeFileSync("preview/index.html", doc);
console.log(`preview/index.html: ${states.length} screens, ${(doc.length / 1024).toFixed(0)} KB`);
