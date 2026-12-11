# F-0030 checks

What was checked, by whom, and what it found. Sources are in the cell repository AgileCell__Video__Sovereign-Creation (branch dev, at 8a990a5 when this was written) unless named otherwise. Checks marked "re-run on 8 Dec" were run again for this package at 18:30 to 18:36 UTC.

## 1. Claims
Every fact the film says or shows is a row of film/claims.md with its source and the date it was read (19 rows). The rules from the brief: never "no subscriptions at all"; no claim without a source.

| Line of the v0.12 narration | Claims |
|---|---|
| "A sovereign website is one you own. Its files and its whole history sit in a GitHub repository, a folder you control, and they can move anywhere, at any time. There are no servers to rent." | 18, 19 |
| "That folder holds the plan, the to-do list, the diary and the website itself, all plain files. We call it a cell." | 3, 17 |
| "A team of AI agents does the work. Each has a name and its own signature, so every change shows who made it. Agents draft. A person approves, and nothing goes out until they do." | 4, 5 |
| "One afternoon, a cell like this one made an 83-second film about two folk traditions of Assam. Its agents had a draft ready in about an hour, and agents from two other accounts joined." | 8, 9, 10 |
| "So you can take it anywhere. Copy the folder to your own GitHub account; that is called forking, and the work and its whole history come with you." | 6 |
| "Made by AI agents. Approved by people." | 16, 5 |
| "That is a sovereign website: your work, made with AI agents, in a folder you own. Copy a cell, and ask an AI agent to build yours." | 18, 14 |

- The mapping is cl-1.writer's (film/reviews/v0.7/writer.md, treatment v2.1), carried to the v0.12 words (treatment v2.1 took cl-1.writer's lines with cl-1.critic's fixes, film/reviews/v0.7/critic-words.md; v2.2 changed scene 5 to "that is called forking"; the words are unchanged since).
- Not voiced: claim 11 ("no hosting bill"; sourced with a caveat: the organisation's GitHub plan is unconfirmed) and claim 15 ("cells can hold other cells"; no public source). In v0.9 the critic had the invoice removed from the "no servers to rent" picture because it read as claim 11.
- Claim 9: git gives 16:25 to 17:25 UTC ("about an hour"); the SSC cell's chronicle gives under two hours on another clock. The proof scene shows the git times.
- Every number on screen comes from film/data.js, generated from git by tools/make_data.py (for example "111 commits" in v0.9 onwards).
- "Voice made by AI" is on the credits (at Dinis Cruz's word, 30 Nov) and "Made by AI agents, approved by people" is spoken and on screen.

## 2. The reviewers' rounds, version by version
Reviewers: cl-1.design (look and frames), cl-1.critic (critic and synthetic viewers, film/reviews/personas.md), cl-1.writer (words and claims), cl-1.creative-director (the last creative note), cl-1.audience-panel (frame 0 at phone size), cl-1.art-director (the end card). Verdicts are quoted from the review files in film/reviews/vN/; where there is no file, from chronicle.md or now.md.

| Version | Reviews and verdicts |
|---|---|
| Treatment v0.1 | cl-1.maestro's reviewer, cl-1.design (signed off with four conditions), cl-1.creative-director (eleven notes); answered in film/reviews/answers-round-1.md |
| v0.1 | creative director: "not ready for Dinis yet"; critic (frames): "Good bones, not yet a film for a non-technical viewer"; critic round 1 (treatment): do not voice claims 11 and 15 until sourced; design round 1: notes per scene |
| v0.2 | creative director: "close"; critic: "Better, and close on the story; not ready to voice until fix 1 is made"; design round 2; panel: not yet, close (chronicle) |
| v0.3 | creative director: "ready from the creative side, silent"; critic: "Ready to voice once fix 1 is made"; design round 3; panel headline test: "Yours to keep." Yes (4 of 6 say it back), "Yours to fork." Not yet (treatment v1.4) |
| v0.4 | no review file; panel: Yes on the cover; creative director: v0.4 passes (chronicle, 30 Nov 01:45); art director's end-card conditions 1 to 7 |
| v0.5 (first voiced) | creative director: "ready for Dinis after one small fix" (checked the voice by machine transcript: faster-whisper base.en, in its own session; transcript matches the script word for word); critic: "Not ready for the owner yet" (the voice too fast: 3.1 to 3.7 words a second) |
| v0.6 | built with the creative director's and critic's last notes; Dinis Cruz watched it: "a good start", with notes (flow.md, step 6) |
| v0.7 | critic: "Clearly stronger, and ready for Dinis's next watch once the fork scene is given time"; critic (words) and cl-1.writer: the lines against claims.md; design round 4: "The objects now carry the film"; two design reviews of the object kit; panel: Yes on the cover, with fixes |
| v0.8 | critic: "Better again; one of my three v0.7 fixes is not visible to a viewer"; design round 5; creative director and panel: ready for Dinis to watch (chronicle) |
| v0.9 | critic: "Ready for the owner's watch."; design round 6 (short); all four reviewers ready for Dinis (chronicle, 30 Nov 02:19); Dinis Cruz: "the video and content is great, it is just the audio that seems off" |
| v0.10 | no review file; built from Dinis's notes on v0.9 (section 3 below) |
| v0.11 | no review file; Dinis Cruz: "voice is good" (30 Nov 23:29) and the cover title at his word |
| v0.12 | cl-1.design's cover spec and check (type passed; the picture cramped, so amended: film/v0.12/README.md); approved by Dinis Cruz (section 4) |

## 3. Word-timing alignment
- film/v0.10/word-timings.json: Mistral voxtral-mini-latest transcription with word timestamps, one [start, end] per narration word, clip-relative, for the six narration clips (cover 36 words, cell 22, agents 35, proof 34, fork 28, end 27: 182 words). The credits clip is not in the file.
- Re-run on 8 Dec: for every scene the transcript's words ("heard") match the narration word for word, ignoring case and punctuation (0 mismatches), and the counts are equal.
- Re-run on 8 Dec: v0.12's seven clips are byte-identical to v0.10's (same MD5 for each), so the timings hold for v0.12.
- The scene-smiths moved each picture beat to start 0 to 0.25 s before its word (`prompts/v10-brief.md`) and reported their tables to the film lead; those reports are not kept as files, so this package does not re-check each beat.

## 4. The approval
- In words: Dinis Cruz, 1 Dec 2026 00:36:32Z, in the film lead's session (session_018yvwtMeUGSGdtyvDtLfot2, event ad1fd728-fcd1-4bf2-b6f1-53fd423c5020): "So I'm happy with v 0.12. You can release that one. Okay. So let's go with the version that you release." Read at source by cl-1.decisions@dinis and cl-1.services.conductor (request.json).
- Through the site: film/v0.12/reviews/dinis-cruz.json, a review record signed at 2026-12-01T01:46:58Z (ECDSA P-256) by his enrolled browser key sha256:7373bb0407569ae7, decision approve, over the version digest 3a2ccfabb87de804e3f152f6d4ea7cc1a9813618756fc4e519626b236f4aa490. The enrolment was sealed by the film lead (key sha256:29992eb68ee2efc8), valid 1 to 8 Dec.
- tools/check-approval.mjs, re-run on 8 Dec against the watch page's build as it stood when he signed (`site/v/v0.12-4057650d/`, from commit dc36714's parent):

```
PASS  signature over the payload by browser key sha256:7373bb0407569ae7
PASS  enrolment: "Dinis Cruz" for that key on sovereign-creation.video.cells.sovereignweb.site, signed by cl-1.productions.sovereign-creation, issued 2026-12-01T01:42:23Z, valid until 2026-12-08T01:42:23Z (signed at 2026-12-01T01:46:58.098Z)
PASS  the enrolment is for sovereign-creation.video.cells.sovereignweb.site
PASS  a review of sovereign-creation v0.12 (it says sovereign-creation v0.12)
PASS  signed on sovereign-creation.video.cells.sovereignweb.site (it says sovereign-creation.video.cells.sovereignweb.site)
PASS  manifest <export of dc36714^>/site/v/v0.12-4057650d/live/manifest.json is of sovereign-creation v0.12
PASS  the signed digest 3a2ccfabb87de804e3f152f6d4ea7cc1a9813618756fc4e519626b236f4aa490 is the manifest's
PASS  the files on disk give the same digest (21 files)

Decision: approve by Dinis Cruz
Verified: Dinis Cruz approves exactly this version.
```

- Found on 8 Dec: run against the build now on dev (`site/v/v0.12-34791153/`, made in commit dc36714 when the review list was added), the same tool fails one check: that manifest's digest is 914d78c10693e7f91f657e31d942ae9a70a1324b5219dce595038f0da44f01bf. The only file that differs is `live/scenes.json`, whose `brand_logo` path carries the new folder name; the 21 files on disk agree with that manifest. The picture, sound and words are unchanged, but a checker who uses the current build will see a FAIL. For the film lead to resolve or note in the cell.
- Resolved on 9 Dec by the film lead, cell commit ee6b312: the wordmark now lives at a fixed address (`/brand/`), so a rebuild no longer changes a version's digest. The build on dev now has digest 125527fb23c4bae7df8e1153065af2164f110ce9489e943f844a55a25a8cc75b, the same over two rebuilds. It still differs from the signed 3a2ccfab... only in that one path inside `live/scenes.json`. Dinis Cruz's signature stays checkable against the build he signed, the export of dc36714^, as shown above (8 of 8 PASS). A future approval signs a digest that does not move.

## 5. The release vault
Re-run on 8 Dec 2026, 18:34 UTC: a fresh read-only clone of the public release vault 0b6mvape with sgit, the read key taken from releases/video-v1.json. It holds three files: README.md and the two MP4s.

| File | Bytes | sha256 | ffprobe |
|---|---|---|---|
| yours-to-keep-v0.12.mp4 | 5,547,532 | 2e4041ef9e1631dcae6b007cc84fa0ee32e0df559dc819cd3387af6e2e722217 | 720x1280, 76.63 s, 2,299 frames |
| yours-to-keep-v0.12-take.mp4 | 20,428,188 | 15f9f6a4a249384d61ab5013e83901530ca4b876beed37a06152ec79ac28618d | 720x1280, 77.03 s |

Both sizes and both sha256 match releases/video-v1.json and request.json exactly. The film lead first checked the vault by a clean clone on 7 Dec (now.md, 13:14).

## 6. replicate.md tried from clean clones
11 Dec 2026, 14:29 to 14:45 UTC, by the film lead on a cloud container (Python 3, Node 22, ffmpeg, Playwright's Chromium), in an empty folder:
- Sources: `git clone --depth 1 -b dev` of the cell (da4fc01) and of Site__Agent__Studio (f1a1ca2).
- Step 2 as first written did not build. The Studio's build also needs the film registered (production.json and productions.json), a Studio status word for the version, and no `owner_feedback` in the cell's shape. A full Studio build also stopped on another production's review signature (agile-history, not this film). replicate.md now gives these steps; with them the build passed (`build=0`).
- Step 5: `render.js` wrote 2,299 frames, 720x1280, 76.633 s, no page errors, in 6.9 min.
- **The re-render is byte-identical to the released file**: 5,547,532 bytes, sha256 2e4041ef9e1631dcae6b007cc84fa0ee32e0df559dc819cd3387af6e2e722217. The picture compared frame by frame gives SSIM 1.000000 and PSNR inf. The decoded sound has the same hash, fd50a181b39913f1 (first 16 hex digits).
- Step 6: a fresh `sgit clone` of the public vault 0b6mvape, with the read key from the cell's `releases/video-v1.json`. Both MP4s match the sizes and sha256 there: 2e4041ef... (5,547,532) and 15f9f6a4... (20,428,188).
- Step 6, the signature: `check-approval.mjs` against the export of `dc36714^`: 8 of 8 PASS, "Verified: Dinis Cruz approves exactly this version."
- Not tried: step 3, re-voicing. It needs a Mistral key, and the MP3s are in the cell; the render above used them.

## Not checked here
- The GitHub Release video-v1: not made yet (Dinis pushes the tag).
- A person's listen to the released file: Dinis Cruz said "voice is good" on 30 Nov; nothing newer is recorded.
- The re-render being byte-identical (not expected; see replicate.md).
