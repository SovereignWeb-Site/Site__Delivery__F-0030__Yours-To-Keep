// Delivery-site template: builds one delivery's mini website from the delivery's own files.
// Usage:  node build.mjs <delivery-dir> [--out <site-dir>]      (default out: <delivery-dir>/site)
// Reads, from <delivery-dir>:
//   delivery.json   title, summary, base_url, repository, result items (see README.md)
//   request.json    the request: asker, asked, words (verbatim), source, input
//   status.json     state and history
//   models.json     external models (parameters, runs, tokens, cost) and the agents' sessions
//   flow.md, replicate.md, checks.md, scope.md   (Markdown; any may be missing)
//   prompts/        verbatim prompts (text files, shown in full)
//   outputs/        everything made on the way (listed by name)
//   sign-off.json   {signed_by, signed_at, commit, words, source}; until it exists the page carries
//                   an "awaiting sign-off" banner
// No packages needed (Node 18 or later). The default share card is drawn as SVG and rendered to a 1200 by 630 PNG
// with Playwright when it is installed (share previews do not show SVG); without Playwright, give delivery.json a
// raster `card`. vault/ is never read: nothing in it is published.
// Static output: HTML, CSS, SVG and the delivery's own files.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { imageSize } from './imgsize.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const SRC = path.resolve(args[0] || '.');
const OUT = path.resolve(args.includes('--out') ? args[args.indexOf('--out') + 1] : path.join(SRC, 'site'));

const read = f => { const p = path.join(SRC, f); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null; };
const json = f => { const t = read(f); return t ? JSON.parse(t) : null; };
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---- a small Markdown renderer: headings, paragraphs, lists, fenced code, tables, quotes, inline code, bold, links
function inline(t) {
  const codes = [];
  t = t.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  t = esc(t)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, href) => `<a href="${href}">${txt}</a>`)
    .replace(/(^|[\s(])(https?:\/\/[^\s)<]+[^\s)<.,;:])/g, '$1<a href="$2">$2</a>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
}
function markdown(md, shift = 1) {
  if (!md) return '';
  const lines = md.replace(/\r/g, '').split('\n'); const out = []; let i = 0;
  const isTable = l => /^\s*\|.*\|\s*$/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (/^\s*$/.test(l)) { i++; continue; }
    if (/^```/.test(l)) { const buf = []; i++; while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]); i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue; }
    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const n = Math.min(6, h[1].length + shift); out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
    if (isTable(l) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const row = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = row(l); i += 2; const body = [];
      while (i < lines.length && isTable(lines[i])) body.push(row(lines[i++]));
      out.push(`<div class="table"><table><thead><tr>${head.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^>\s?/.test(l)) { const buf = []; while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${markdown(buf.join('\n'), shift)}</blockquote>`); continue; }
    const li = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
    if (li.test(l)) {
      const ordered = /\d+\./.test(l.match(li)[2]); const items = [];
      while (i < lines.length && (li.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        const m = lines[i].match(li);
        if (m && m[1].length < 2) items.push(m[3]); else items[items.length - 1] += ' ' + lines[i].trim().replace(/^([-*]|\d+\.)\s+/, '');
        i++;
      }
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map(t => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,6}\s|```|>|\s*([-*]|\d+\.)\s)/.test(lines[i]) && !isTable(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

// ---- inputs
const d = json('delivery.json') || {};
const req = json('request.json') || {};
const st = json('status.json') || {};
const models = json('models.json');
const signoff = json('sign-off.json');
// What may be published. The asker's words: only when request.json says "public_words": true.
// The result's media and the prompts in full: only once signed off, or when delivery.json carries
// "publish_draft": {by, at, source} recording who allowed the draft to be shown. Otherwise the page says
// they are kept with the delivery. (A delivery page once showed private remarks from a brief: never again.)
const publicWords = req.public_words === true;
const draft = d.publish_draft && d.publish_draft.by && d.publish_draft.source ? d.publish_draft : null;
const showMedia = Boolean(signoff || draft);
const id = d.id || req.id || 'F-NNNN';
const title = d.title || req.title || id;
const summary = d.summary || req.title || '';
const base = (d.base_url || '').replace(/\/?$/, '/');
if (!d.base_url) console.warn('warning: delivery.json has no base_url; Open Graph URLs will be relative');

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'files'), { recursive: true });
const copy = (rel, to = path.join('files', rel)) => {
  const from = path.join(SRC, rel); if (!fs.existsSync(from)) throw new Error(`missing file: ${rel}`);
  fs.mkdirSync(path.dirname(path.join(OUT, to)), { recursive: true }); fs.copyFileSync(from, path.join(OUT, to)); return to;
};
fs.copyFileSync(path.join(HERE, 'assets', 'delivery.css'), path.join(OUT, 'delivery.css'));

// ---- share card (SVG, made here, no external fonts)
const words = s => { const w = String(s).split(/\s+/); const ls = ['']; for (const x of w) { if ((ls[ls.length - 1] + ' ' + x).trim().length > 34 && ls.length < 3) ls.push(x); else ls[ls.length - 1] = (ls[ls.length - 1] + ' ' + x).trim(); } return ls; };
const cardLines = words(title);
const cardSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#101311"/><text x="80" y="120" font-family="Helvetica,Arial,sans-serif" font-size="34" fill="#8fe0b4">${esc(id)} · a Factory delivery · beta</text>${cardLines.map((l, k) => `<text x="80" y="${240 + k * 84}" font-family="Georgia,serif" font-size="72" fill="#ecebe6">${esc(l)}</text>`).join('')}<text x="80" y="560" font-family="Helvetica,Arial,sans-serif" font-size="30" fill="${signoff ? '#8fe0b4' : '#ffc857'}">${signoff ? 'Signed off' : 'Awaiting sign-off'}</text></svg>\n`;
fs.writeFileSync(path.join(OUT, 'card.svg'), cardSvg);
let card = d.card && (showMedia || !/^(result|outputs)\//.test(d.card)) ? copy(d.card) : null;
if (!card) {
  try {
    const req = createRequire(import.meta.url); let pw;
    try { pw = req('playwright'); } catch { pw = req(req.resolve('playwright', { paths: [process.cwd(), '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
    const b = await pw.chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.setContent(`<!doctype html><html><body style="margin:0">${cardSvg}</body></html>`);
    await p.screenshot({ path: path.join(OUT, 'card.png') }); await b.close(); card = 'card.png';
  } catch (e) { card = 'card.svg'; console.warn('warning: Playwright not found, so the share card is SVG, which share previews do not show: give delivery.json a PNG or JPEG `card`'); }
}
const cardSize = card.endsWith('.svg') ? { width: 1200, height: 630 } : imageSize(path.join(OUT, card)) || {};

const cardAlt = (card !== 'card.png' && card !== 'card.svg' && d.card_alt) || `${title}. ${signoff ? 'Signed off.' : 'Awaiting sign-off.'}`;

// ---- sections
const S = [];
const section = (sid, h, body) => body && S.push(`<section id="${sid}" aria-labelledby="${sid}-h">\n<h2 id="${sid}-h">${h}</h2>\n${body}\n</section>`);

// 1. result
const items = !showMedia ? [] : (d.result || []).map(r => {
  const f = copy(r.file); const cap = r.caption ? `<figcaption>${inline(r.caption)}</figcaption>` : '';
  const prev = r.preview ? copy(r.preview) : null;
  if (r.kind === 'image') return `<figure class="result"><a href="${f}"><img src="${f}" alt="${esc(r.alt || r.title || '')}"${r.width ? ` width="${r.width}" height="${r.height}"` : ''} loading="lazy"></a>${cap}</figure>`;
  if (r.kind === 'video') return `<figure class="result"><video controls preload="metadata" src="${f}"${prev ? ` poster="${prev}"` : ''}></video>${cap}</figure>`;
  const size = fs.statSync(path.join(SRC, r.file)).size;
  return `<div class="result file"><p><a class="dl" href="${f}">${esc(r.title || path.basename(r.file))}</a> <span class="meta">${esc(path.extname(r.file).slice(1).toUpperCase())}, ${(size / 1024 / 1024).toFixed(1)} MB</span></p>${prev ? `<figure><img src="${prev}" alt="${esc(r.alt || 'A preview of ' + (r.title || r.file))}" loading="lazy"></figure>` : ''}${cap}</div>`;
});
const groups = d.result_groups || null; // optional: [{title, note, files:[...]}] to group items
let resultHtml = d.result_intro ? `<p>${inline(d.result_intro)}</p>\n` : '';
if (groups) {
  resultHtml += groups.map(g => `<h3>${esc(g.title)}</h3>${g.note ? `<p>${inline(g.note)}</p>` : ''}<div class="results">${g.files.map(f => items[(d.result || []).findIndex(r => r.file === f)]).join('\n')}</div>`).join('\n');
} else resultHtml += `<div class="results">${items.join('\n')}</div>`;
if (!showMedia) resultHtml = `${d.result_intro ? `<p>${inline(d.result_intro)}</p>\n` : ''}<p class="held">The result is kept with the delivery and is shown here once it is signed off.</p>
<ul>${(d.result || []).map(r => `<li>${esc(r.title || path.basename(r.file))}${r.caption ? `: <span class="meta">${inline(r.caption)}</span>` : ''}</li>`).join('')}</ul>`;
else if (!signoff && draft) resultHtml = `<p class="meta">Shown before sign-off because ${esc(draft.by)} allowed it on ${esc(draft.at || '')} (${inline(draft.source)}).</p>\n` + resultHtml;
section('result', 'The result', resultHtml);

// 2. request
const reqRows = [['Asked by', req.asker], ['When', req.asked], ['Service', req.service], ['Input', req.input], ['Source', req.source]].filter(r => r[1]);
const ask = publicWords && req.words ? `<blockquote class="words"><p>${inline(String(req.words).replace(/^"|"$/g, ''))}</p></blockquote>`
  : `<p>${inline(d.request_summary || req.public_summary || `A request for ${req.service ? 'a ' + req.service : 'this delivery'}: ${title}.`)}</p>\n<p class="meta">The asker's own words are kept with the request, and shown here only when they are marked public.</p>`;
section('request', 'The request', `${ask}
<dl class="facts">${reqRows.map(([k, v]) => `<dt>${k}</dt><dd>${inline(v)}</dd>`).join('')}</dl>
${read('scope.md') ? `<details><summary>The scope: what was and was not to be made</summary>${markdown(read('scope.md'), 2)}</details>` : ''}`);

// 3. how it was made: prompts, models, cost, outputs
let how = '';
const pdir = path.join(SRC, 'prompts');
if (fs.existsSync(pdir)) {
  const ps = fs.readdirSync(pdir).filter(f => !f.startsWith('.')).sort();
  if (!showMedia) how += `<h3>Prompts, verbatim</h3>\n<p>${ps.length} prompt file${ps.length === 1 ? '' : 's'}, kept verbatim with the delivery and shown here once it is signed off:</p>\n<ul>${ps.map(f => `<li><code>${esc(f)}</code></li>`).join('')}</ul>`;
  else how += `<h3>Prompts, verbatim</h3>\n<p>${ps.length} prompt file${ps.length === 1 ? '' : 's'}, exactly as used.</p>\n` + ps.map(f => {
    const to = copy(path.join('prompts', f)); const t = fs.readFileSync(path.join(pdir, f), 'utf8');
    return `<details><summary>${esc(f)}</summary><pre class="prompt">${esc(t.length > 60000 ? t.slice(0, 60000) + '\n[cut here: see the file]' : t)}</pre><p><a href="${to}">The file</a></p></details>`;
  }).join('\n');
}
if (models) {
  const money = v => (v === undefined || v === null || v === '') ? '<span class="meta">not recorded</span>'
    : (Number(v) > 0 && Number(v) < 0.005) ? 'under US$0.01' : `US$${Number(v).toFixed(2)}`;
  if ((models.external || []).length) {
    how += `<h3>Models called</h3>\n<div class="table"><table><thead><tr><th scope="col">Model</th><th scope="col">Via</th><th scope="col">Parameters</th><th scope="col">Runs</th><th scope="col">Tokens in / out</th><th scope="col">Cost</th></tr></thead><tbody>${models.external.map(m => `<tr><td><code>${esc(m.model)}</code>${m.note ? `<br><span class="meta">${inline(m.note)}</span>` : ''}</td><td>${esc(m.via || '')}</td><td>${m.parameters && Object.keys(m.parameters).length ? Object.entries(m.parameters).map(([k, v]) => `<code>${esc(k)}=${esc(typeof v === 'object' ? JSON.stringify(v) : v)}</code>`).join(' ') : '<span class="meta">defaults</span>'}</td><td>${esc(m.runs ?? '')}${m.rejected ? ` <span class="meta">(${esc(m.rejected)} rejected)</span>` : ''}</td><td>${esc(m.prompt_tokens ?? '')} / ${esc(m.completion_tokens ?? '')}</td><td>${money(m.cost_usd)}</td></tr>`).join('')}</tbody></table></div>`;
  } else how += `<h3>Models called</h3>\n<p>No external model was called.</p>`;
  if ((models.agent_sessions || []).length) {
    how += `<h3>The agents' own sessions</h3>\n<p class="meta">Each agent is a Claude session; it is recorded by its link, not a model id.</p>\n<div class="table"><table><thead><tr><th scope="col">Agent</th><th scope="col">What for</th><th scope="col">Cost</th></tr></thead><tbody>${models.agent_sessions.map(a => `<tr><td>${a.session ? `<a href="${esc(a.session)}">${esc(a.agent)}</a>` : esc(a.agent)}</td><td>${inline(a.for || '')}</td><td>${money(a.cost_usd)}</td></tr>`).join('')}</tbody></table></div>`;
  }
  if (models.total_cost_usd !== undefined) how += `<p><strong>Total recorded cost: US$${Number(models.total_cost_usd).toFixed(2)}.</strong> ${inline(models.cost_note || '')}</p>`;
  else if (models.cost_note) how += `<p>${inline(models.cost_note)}</p>`;
}
const odir = path.join(SRC, 'outputs');
if (fs.existsSync(odir)) {
  const os_ = fs.readdirSync(odir).filter(f => !f.startsWith('.')).sort();
  for (const o of os_) { const p = path.join(odir, o); if (fs.statSync(p).isDirectory()) { const inside = fs.readdirSync(p); if (!inside.length || inside.every(x => x === 'REJECTED.txt')) console.warn(`warning: outputs/${o} holds no output (only ${inside.length ? 'REJECTED.txt' : 'nothing'}): the page says everything made on the way is kept`); } }
  how += `<h3>Everything made on the way</h3>\n<p>${os_.length} intermediate output${os_.length === 1 ? '' : 's'}, rejected ones included, kept in the delivery's <code>outputs/</code>${d.repository ? ` (<a href="${esc(d.repository)}">the repository</a>)` : ''}:</p>\n<ul class="cols">${os_.map(f => `<li><code>${esc(f)}</code>${fs.existsSync(path.join(odir, f, 'REJECTED.txt')) ? ' <span class="meta">rejected</span>' : ''}</li>`).join('')}</ul>`;
}
section('how', 'How it was made', how);

// 4. flow, 5. replicate, 6. checks. A long file is shown part by part: each "## " part keeps its heading
// and first paragraph in view, and the rest folds into "Read it in full".
function long(md) {
  if (!md) return '';
  md = md.replace(/^#\s.*\n/, '');
  if (md.length < 6000) return markdown(md, 1);
  const parts = md.split(/\n(?=## )/);
  return parts.map(part => {
    const m = part.match(/^## (.*)\n([\s\S]*)$/);
    const head = m ? `<h3>${inline(m[1])}</h3>` : ''; const body = (m ? m[2] : part).trim();
    const paras = body.split(/\n\s*\n/); const first = paras.shift() || ''; const rest = paras.join('\n\n');
    return `${head}\n${markdown(first, 1)}${rest.length > 400 ? `\n<details><summary>Read it in full</summary>${markdown(rest, 1)}</details>` : markdown(rest, 1)}`;
  }).join('\n');
}
section('flow', 'The flow', long(read('flow.md')));
section('replicate', 'How to make it again', long(read('replicate.md')));
section('checks', 'The checks', long(read('checks.md')));

// 7. state and sign-off
const hist = (st.history || []).map(h => `<li><strong>${esc(h.state)}</strong> ${esc(h.at || '')}${h.note ? `: ${inline(h.note)}` : ''}</li>`).join('');
section('state', 'State and sign-off', `<p>State: <span class="status s-${esc(st.state || 'unknown')}">${esc(st.state || 'unknown')}</span>${st.updated ? ` <span class="meta">updated ${esc(st.updated)}</span>` : ''}</p>
${hist ? `<ol class="history">${hist}</ol>` : ''}
${signoff ? `<p class="ok">Signed off by ${esc(signoff.signed_by)} on ${esc(signoff.signed_at)}${signoff.commit ? `, for commit <code>${esc(signoff.commit)}</code>` : ''}.</p>${signoff.words ? `<blockquote class="words"><p>${inline(signoff.words)}</p></blockquote>` : ''}${signoff.source ? `<p class="meta">Source: ${inline(signoff.source)}</p>` : ''}`
  : `<p class="wait">Awaiting sign-off. Until it is signed off, this delivery is shown marked as awaiting sign-off, and shared only after it is signed off.</p>`}`);

// ---- page
const nav = [['result', 'Result'], ['request', 'Request'], ['how', 'How it was made'], ['flow', 'Flow'], ['replicate', 'Replicate'], ['checks', 'Checks'], ['state', 'Sign-off']]
  .filter(([k]) => S.some(s => s.startsWith(`<section id="${k}"`)));
const desc = `${summary} ${signoff ? 'Signed off.' : 'Awaiting sign-off.'} Beta.`.trim();
const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(`${id}: ${title}`)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(`${id}: ${title}`)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(base)}">
<meta property="og:image" content="${esc(base + card)}">
<meta property="og:image:width" content="${cardSize.width}">
<meta property="og:image:height" content="${cardSize.height}">
<meta property="og:image:alt" content="${esc(cardAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(`${id}: ${title}`)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(base + card)}">
<link rel="stylesheet" href="delivery.css">
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<header>
<nav aria-label="This delivery">
${nav.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('\n')}
</nav>
<p class="kicker">${esc(id)} · ${esc(req.service || 'delivery')} · <span class="beta">beta</span></p>
<h1>${esc(title)}</h1>
${summary ? `<p class="lede">${inline(summary)}</p>` : ''}
${signoff ? '' : `<p class="wait banner" role="note"><strong>Awaiting sign-off.</strong> This delivery has not been signed off yet. It is shown marked as awaiting sign-off, and shared only after it is signed off.</p>`}
</header>
<main id="main">
${S.join('\n')}
</main>
<footer>
<p>${d.factory_url ? `Made by <a href="${esc(d.factory_url)}">the Factory</a>` : 'Made by the Factory'}, part of Sovereign Web. Every delivery is a vault: the result, the prompts, the models, the flow, the checks and how to make it again.${d.repository ? ` <a href="${esc(d.repository)}">The repository</a>.` : ''}</p>
<p><a href="mailto:agent@riskmandate.ai">Contact us</a>.</p>
<p>Static page: no cookies, no tracking, no third-party scripts or fonts. Text CC BY 4.0.</p>
</footer>
</body>
</html>
`;
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log(`built ${path.relative(process.cwd(), OUT) || '.'}: ${S.length} sections, ${items.length} result items, ${signoff ? 'signed off' : 'awaiting sign-off'}`);
