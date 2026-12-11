# Replicate: Yours to keep v0.12

You need: git, Python 3, Node 22, ffmpeg, Playwright's Chromium, and (to re-voice) a Mistral API key. Everything else is in two public repositories.

## 1. Get the sources
- `git clone https://github.com/SovereignWebsite/AgileCell__Video__Sovereign-Creation cell` (branch dev)
- `git clone https://github.com/SovereignWebsite/Site__Agent__Studio studio` (branch dev): the Studio's player (player2.js), build and render tools

## 2. Put the film into the Studio
- copy `cell/film/scenes/*` into `studio/site/productions/lab/` and `cell/film/data.js` into `studio/site/productions/lab/sc-data/data.js`
- copy `cell/film/v0.12/scenes.json` and `cell/film/v0.12/audio/` into `studio/site/productions/sovereign-creation/v0.12/`
- register the film with the Studio's build, which reads `studio/site/productions/productions.json` and `<id>/production.json`:
  - copy `cell/film/production.json` to `studio/site/productions/sovereign-creation/production.json`, then in that copy: keep only the v0.12 entry in `versions`, set every version's `status` to `review` (the Studio has no "approved" status; the approval is the signed record, step 6), and remove `owner_feedback` (the cell's entries have a different shape from the Studio's)
  - set `productions` in `studio/site/productions/productions.json` to `["sovereign-creation"]`. This builds only the film. On Studio dev f1a1ca2 (11 Dec 2026) a full build stops on another production's review (`agile-history/v0.1/reviews/c.productions.json has a signature that does not verify`), which has nothing to do with this film

## 3. The voice (optional; the MP3s are already in film/v0.12/audio)
- `MISTRAL_API_KEY=<your key> python3 studio/site/productions/_build/voice.py <version folder> <work folder>`
- it voices each scene's "say" or "narration" with voxtral-mini-tts-3, voice_3150, at scenes.json voice.speed (1.1), and sets each scene's audio, lead 0.25, tail 0.7 and seconds. The narration it reads is `prompts/voice-narration-v0.12.txt` in this repository. In the released film the fork clip plays at x1.0 (scenes.json voice.note).
- the word timings: Mistral voxtral-mini-latest transcription with word timestamps on each clip; the result for these clips is `cell/film/v0.10/word-timings.json` (v0.12's clips are v0.10's, byte for byte)

## 4. Build and look
- `cd studio && python3 site/productions/_build/build.py && node .github/ci/build.mjs`
- serve `_site` (`python3 -m http.server 8765 -d _site`) and open `/productions/sovereign-creation/v0.12/`

## 5. Render the file
- `node site/productions/_build/render.js sovereign-creation v0.12 out.mp4 8765`
- about 7 minutes on a cloud container. On 11 Dec 2026 a re-render from clean clones was byte-identical to the released file (checks.md, section 6). Encoder and browser builds can differ elsewhere, so if the sha256 differs, compare frames and length (76.6 s, 2,299 frames)

## 6. Check
- compare with yours-to-keep-v0.12.mp4 by frames and length. The released files are in the public release vault 0b6mvape: `sgit clone <read_key>:0b6mvape`, with the read key from `cell/releases/video-v1.json`; then `sha256sum *.mp4` against the sha256 in that file (see checks.md)
- the files that make the picture and the sound are checked by the version digest in the cell's watch page manifest (3a2ccfab...), which is what Dinis Cruz signed. That digest is the manifest of the watch page's build `site/v/v0.12-4057650d/` as it stood at commit dc36714's parent (`git archive dc36714^ site/v/v0.12-4057650d | tar -x -C <dir>`; a clone needs enough history, e.g. `git fetch --depth 200 origin dev`). The build now on dev gives 125527fb... because its scenes.json names the wordmark by a different path (fixed for later versions in cell ee6b312; see checks.md). To check the signature: `node tools/check-approval.mjs film/v0.12/reviews/dinis-cruz.json --production sovereign-creation --version v0.12 --domain sovereign-creation.video.cells.sovereignweb.site --manifest <dir>/site/v/v0.12-4057650d/live/manifest.json`
- the Studio build's own manifest for this version gives a different digest (0f0a9e48...), because it lists the Studio's paths, not the watch page's: it is not the one signed

Notes: the requester, Mondweep Chakravorty, agreed to be named (confirmed by Dinis Cruz, 7 Dec 2026). Licence: code Apache-2.0, text CC BY 4.0.
