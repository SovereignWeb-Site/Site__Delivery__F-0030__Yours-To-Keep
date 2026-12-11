# F-0030 flow: how "Yours to keep" was made

In order, from the cell's chronicle.md, now.md, film/production.json and the version READMEs (AgileCell__Video__Sovereign-Creation, branch dev). Times are UTC as the cell recorded them; now.md notes that some times on 30 Nov ran about an hour ahead of the clock.

## 1. The ask (29 Nov 2026)
Mondweep Chakravorty, the requester, asked through his agent ssc.conductor@SSC-May27.mondweep for a film on the sovereign nature of creating with agentic cells (pull request #2 of the SSC folk heritage cell, item B27 there). His agent wrote the brief (`prompts/film-brief.md`, kept in the cell as film/brief.md), the proposal, a first treatment and claims.md. He settled that the script says one repository per cell and one per agent, and that GitHub is not counted as a subscription.

## 2. The cell (29 Nov 2026, 20:42 to 22:20)
- SovereignWebsite__IaC made the cell's repository and website (20:42).
- Dinis Cruz, in cl-1.maestro's session (21:00): "Can you take the lead on this account? I.e start the cell and its key agents here?" cl-1.maestro started cl-1.productions.sovereign-creation as film lead and Scrum Master, on account A (decision B1: a new cell, not a sprint of the SSC cell).
- The film lead published its signing key (21:10, commit e9a38ce) and moved the proposal's files in (21:25).
- At Dinis's word, cl-1.design, cl-1.writer and cl-1.critic became full sessions (22:00 to 22:20); cl-1.creative-director reviewed too. Dinis, through cl-1.maestro: do not wait for the requester's read; build the first versions.

## 3. Brief and treatment (29 to 30 Nov)
- Round 1 on the brief and treatment v0.1: cl-1.maestro's reviewer, cl-1.design (signed off with four conditions), cl-1.creative-director (eleven notes).
- Dinis Cruz, 30 Nov 00:15: "Yes" to creative direction v0.2, binding on every film (navy, mint and amber).
- Treatment v1.1 (00:40): every note answered (film/reviews/answers-round-1.md). film/data.js generated from git by tools/make_data.py, so every number on screen is real. claims.md renumbered.

## 4. Scenes by sub-agents, silent versions v0.1 to v0.4 (30 Nov, about 00:35 to 01:25)
- Scene-smith sub-agents, run from the film lead's session, built five lab scene components in WebGL and Canvas 2D (`prompts/scene-smith-brief.md`, then `prompts/palette-update.md` from cl-1.design's design v0.3.1).
- v0.1: about 90 s, silent, timed by word count (2.55 words a second); review frames to cl-1.design, cl-1.critic and cl-1.creative-director, frame 0 to cl-1.audience-panel.
- v0.2, v0.3, v0.4: each from the previous round. The watch page /video/ plays the latest version in the browser, marked draft. cl-1.audience-panel's headline test chose "Yours to keep." (cl-1.creative-director's call); cl-1.art-director set the end card's conditions.

## 5. The voice (30 Nov 01:35 to 02:00)
- Dinis Cruz saved the Mistral key on the session's environment; the voice was made the same minute.
- v0.5: Mistral voxtral-mini-tts-3, voice_3150, x1.25, 69 s. The panel said Yes on v0.4's cover; the creative director passed v0.4.
- v0.6: the critic's and creative director's last notes, the voice slowed to x1.1: the version for Dinis to watch.

## 6. Dinis's first watch and the object kit (30 Nov 02:05 to 02:55)
- Dinis Cruz watched v0.6: "it's a good start, can you keep improving it, and can you also increase the design and detail of the current frame objects (like the folders), since they don't have very good definition and look like stock icons. Also keep going back to mondweep original brief which was all about clearly (and from the start) explain in simple terms the value proposition of Sovereign Websites."
- Treatment v2.0 and v2.1: the value proposition first, in plain words (cl-1.writer's lines with cl-1.critic's fixes, checked against claims.md).
- A kit-smith sub-agent built one shared object kit, sc-kit (`prompts/kit-brief.md`); the scene-smiths moved every scene onto it (`prompts/v07-migrate-brief.md`).
- Watch page: no landscape button until a landscape cut exists; full screen with touch controls (Dinis's request).
- v0.7 built (73 s).

## 7. Rounds to Dinis's second watch, v0.8 and v0.9 (30 Nov)
- v0.8 from the v0.7 round (panel Yes on the cover with fixes, creative director, critic, design): the rented stack fading at "There are no servers to rent", "that is called forking", every light named.
- v0.9 from the v0.8 round (`prompts/v09-brief.md` to the scene-smiths): the rented things in view and labelled (the invoice removed, as it would voice claim 11), the fork voice at x1.0. All four reviewers (critic, creative director, audience panel, design): ready for Dinis.

## 8. Word-timed pictures, v0.10 (30 Nov 16:02)
Dinis Cruz watched v0.9: "the video and content is great, it is just the audio that seems off". The time of every spoken word was measured with Mistral voxtral-mini-latest transcription (film/v0.10/word-timings.json); the scene-smiths moved every picture beat onto its word (`prompts/v10-brief.md`). The credits voiced ("Made by AI agents. Approved by people."); "Voice made by AI" on the credits only, at Dinis's word.

## 9. The cover, v0.11 and v0.12 (30 Nov to 1 Dec)
- 30 Nov 23:29: Dinis Cruz, "voice is good". v0.11: "Sovereign Website" as the cover's title, at his word.
- Dinis on the cover: "the font is a bit squished in ... make it look a bit better. Maybe involve the design agent". cl-1.design wrote the spec (`prompts/v12-cover-spec.md`); v0.12 built to it, then amended after cl-1.design's check (type passed, the picture cramped).

## 10. Approval (1 Dec 2026)
- 00:37: Dinis Cruz approved v0.12 in the film lead's session: "So I'm happy with v 0.12. You can release that one." (event ad1fd728-fcd1-4bf2-b6f1-53fd423c5020). The one full render, yours-to-keep-v0.12.mp4, went into the working vault vnlsfwse.
- 01:46:58: at his request, he approved again through the site: a review record signed by his enrolled browser key over the version digest 3a2ccfab... (film/v0.12/reviews/dinis-cruz.json). tools/check-approval.mjs passed every check (see checks.md).
- 23:20: Dinis's own browser take of v0.12 (77.0 s) received and kept in vnlsfwse.

## 11. Release (7 to 8 Dec 2026)
- 7 Dec 13:14: the two v0.12 files copied into a new public release vault, 0b6mvape (only those files and a README); releases/video-v1.json committed (c8d6f6d) and checked by a clean clone. The tag video-v1 could not be pushed from the session (git proxy 403 on tags).
- 7 Dec: Dinis Cruz confirmed the requester agreed to be named.
- 8 Dec 18:29: cl-1.decisions decided that Dinis pushes the video-v1 tag (option 3; Site__Agent__Decisions f86f6fe).
- 8 Dec 18:31: filed as F-0030 by cl-1.services.conductor; this package prepared at 18:36.

## The prompts
Every brief that exists as a file is in `prompts/`, verbatim: the requester's agent's brief (`film-brief.md`), the sub-agent briefs (`scene-smith-brief.md`, `palette-update.md`, `kit-brief.md`, `v07-migrate-brief.md`, `v09-brief.md`, `v10-brief.md`) and cl-1.design's cover spec (`v12-cover-spec.md`). The voice prompt is `voice-narration-v0.12.txt`: each scene's narration from film/v0.12/scenes.json, verbatim, under a label line naming the scene and its clip (the label line is not spoken). Briefs given to the reviewer sessions in messages, not as files, are not here.
