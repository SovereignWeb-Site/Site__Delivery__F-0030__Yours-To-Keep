# Brief for every scene-smith of the film "Yours to fork" (v0.1)

You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly.

## Where
- Studio clone (read-only except your folder): `ST=/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/ext/studio`.
- Write ONLY inside `$ST/site/productions/lab/<your id>/` (scene.js plus small helpers) and your frames folder `/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/frames/<your id>/`. Edit no other file. Do not commit or push. Do not start any server: one already serves `$ST/site` on port 8770. Call no external API, use no token.
- Read first: `$ST/site/productions/lab/harness.js` (the contract), `$ST/site/productions/lab/critic.md` (the rubric), and one finished scene for the craft, for example `$ST/site/productions/lab/cells-intro/scene.js` or `/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/ext/ssc/film2/scenes/mk-open/scene.js` (it draws text onto a canvas texture under an orthographic camera, with one layout per orientation; a good pattern).
- The film's real data: `import { DATA } from '../sc-data/data.js';` (look at it). Every name, id, fingerprint, time and count on screen comes from DATA, never typed by hand, unless this brief quotes the exact words.
- The film's treatment (for context): `/home/user/AgileCell__Video__Sovereign-Creation/film/treatment.md`; look rules: `/home/user/AgileCell__Video__Sovereign-Creation/film/design.md` (sizes, safe margins; its colours are replaced by the palette below).

## Contract
`export const meta = { id, title, beat, seconds, sources: [{ title, url }] }` and `export async function create({ canvas, THREE, reduced }) -> { render(t, w, h), dispose() }`. render is a pure function of t: no Math.random, Date or fetch inside render; seed randomness once with a fixed-seed PRNG. THREE is passed in; no other libraries, no network (local images may be loaded once inside create, before the first frame). Compose for 720x1280 (the master) AND 1280x720, one layout each. If `reduced`, draw one complete still.

## Look (binding: the studio's creative direction, approved by Dinis Cruz)
- Ground navy `#0f1e3d` (may deepen slightly at the edges, never purple or black). Panel `#16294f`, lines `#2a4170`.
- Text white `#ffffff`; secondary `#b8c4d9`. Mint `#86c9a6` means "real and signed" (keys, signed commits, the folder's outline). Amber `#ffc857` is the ONE accent: one word or one light at a time.
- Agent colours, one per agent and always with its name beside it: `#8ab4ff`, `#d2a8ff`, `#ffa657`, `#f7a0c8`, `#7fdbd0`, `#e3c46b`.
- Type: `system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif` (bold for headlines); monospace `ui-monospace, Menlo, Consolas, monospace` only for real file names, repository names and ids. No web fonts.
- Sizes on a 720-wide frame: nothing under 26 px; labels and agent ids 28 px or more; file names 30 px or more when they are the subject; headlines 64 to 88 px. Same pixel sizes in landscape.
- Safe margin 56 px all round (vertical), 64 px left and right and 40 px top and bottom (landscape).
- Keep the bottom 30% of the frame free of anything that matters (the player draws the spoken words there, the "Voice made by AI" pill just above them and the SWS mark at the bottom right). Background and soft light may cross it.
- The recurring motif: the cell's folder, drawn as a clean rounded folder outline in mint with a soft inner glow. It is the hero of every scene. Agents are abstract lights with names, never characters, faces or mascots. No people, no photos, no logos except the SWS mark where the brief says.
- Plain British English, no em dashes, sentence case.
- No scene is static for more than 4 s. Motion means something (cause, growth, copy), never decoration. Under about 100k points or instances.
- Never show a private key, token or vault key. Fingerprints only, cut to `sha256:` plus 16 hex characters (as DATA has them).

## Test, repeatedly
`cd $ST && node site/productions/_build/shoot.js <id> <frames folder> t1,t2,... portrait` and again without `portrait` for landscape. Fix every console error. LOOK at the PNGs (open them) and criticise them against critic.md, points 4 and 6 above all, and against this brief's sizes. At least three rounds. Final frames: one every 2 s in portrait, plus three in landscape, in your frames folder.

## Report (under 400 words)
What it shows by time; what changed between rounds; weaknesses that remain; a 0 to 2 score per rubric point with evidence; the final frame paths. Be honest if it still looks like a slide.
