# v0.9: the last fixes from the v0.8 round

You are a scene-smith sub-agent for the film "Yours to keep" (the cell AgileCell__Video__Sovereign-Creation). v0.8 passed the creative director and the audience panel; these are the fixes from cl-1.design, cl-1.critic and the panel. Edit ONLY the scene files named in your task, inside `$ST/site/productions/lab/`. Do not edit kit.js (sc-kit), do not commit, push, start servers (one already serves `$ST/site` on 8770) or call any API.

`ST=/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/ext/studio`

Rules (unchanged): render is a pure function of t; no Math.random/Date/fetch; palette from `/home/user/AgileCell__Video__Sovereign-Creation/film/design.md` (navy ground, mint for signed things only, teal for account B only, one amber per frame); all text the viewer reads is 24 px or more; everything that matters inside the 56 px side margin and above y 815 in portrait; x, y are centres for the kit's objects. Read the kit's API in `$ST/site/productions/lab/sc-kit/kit.js` (header) before changing calls.

Test: `cd $ST && node site/productions/_build/shoot.js <scene-id> <frames folder> <times> portrait` (and `landscape`: it must not break). Put frames in `/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/frames/v09/<scene-id>/`. Look at the frames at full size; measure positions with PIL if needed. At least two rounds. Report in under 250 words: what changed (with line numbers), measured positions, frame paths, anything you could not do.
