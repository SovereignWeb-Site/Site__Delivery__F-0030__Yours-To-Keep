# v0.7: move your scene onto the shared object kit

Dinis Cruz watched v0.6: the frame objects "don't have very good definition and look like stock icons", and the film must explain the value proposition of sovereign websites "clearly (and from the start)". A shared kit now draws every object with real definition. Your job: rebuild your scene's objects with it, keeping your scene's story, layout logic and timing, and fit the new narration.

## The kit
- `import * as K from '../sc-kit/kit.js';` Read `$ST/site/productions/lab/sc-kit/kit.js` (its header and each function) and its demo `sc-kit/scene.js` to see how it is called. Frames of the demo: `/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/frames/sc-kit/` (look at `sc-kit-p-4.png` and `sc-kit-p-11.png`).
- x, y are CENTRES for folder, light, key card, page, film frame, chip and gate; the folder's tab adds about 40 px above its body. Key cards need w >= 420 and show 8 hex characters. All text the viewer reads is 24 px or more.
- Replace EVERY hand-drawn folder, light, key card, page, film frame, commit row, gate and history stack in your scene with the kit's (drawFolder, drawLight, drawKeyCard, drawPage, drawFilmFrame, drawCommitChip, drawGate, drawHistory, drawTrail). Do not redraw them yourself, and do not edit kit.js; if the kit lacks something you need, say so in your report.
- The hero folder is at least 320 px wide when it is the subject. Use `signed: true` for the cell's own repository, `tone: 'copy'` for a fork, `tone: 'nohome'` for an agent with no home repository, `detail: 'low'` below about 160 px wide.
- Rules unchanged: palette and one amber per frame (the approved gate's lamp counts), mint for signed things, teal for account B only, depth and light on objects only (never on text), everything that matters above y 815 in portrait, render a pure function of t, no Math.random/Date/fetch.

## Timing
The film plays your scene slice to the voice, roughly as long as in v0.6 (about 1.2x faster than your component's own seconds for most scenes). Keep important moments on screen for at least 1 s of your component time.

## Test
`cd $ST && node site/productions/_build/shoot.js <id> <frames folder> <times> portrait` and landscape. Look at the frames at full size. At least two rounds. Then report briefly (under 300 words): what changed, what remains, frame paths.

`ST=/tmp/claude-0/-home-user-AgileCell--Video--Sovereign-Creation/ed508f36-b8df-5826-a3e6-fd2451178896/scratchpad/ext/studio`
