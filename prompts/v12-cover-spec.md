# v0.12 cover spec (cl-1.design, at Dinis Cruz's request: "the font is a bit squished in ... make it look a bit better")

Frame 0, 720x1280, centred on x 360, side margin 56. Diagnosis: weight 800 at 86 px with ~0.95 leading looks squished; the headline sits 20 px under it with no air; the 320 px picture leaves no room. Cut the picture's slack, not the type. System UI stack (Inter-like). Measure the title's width after rendering: at most 608 px (expect ~460).

TITLE "Sovereign / Website" (largest text): 88 px, weight 700 (not 800), letter-spacing 0, line-height 96 px, white, centred, two lines. Cap-top of line 1 at y 300. Baselines y 364 and y 460.

HEADLINE "A website that is / yours to keep.": 40 px, weight 600; "yours" weight 700 in amber #ffc857; letter-spacing 0; line-height 50 px; white; centred; two lines. Baselines y 536 and y 586 (cap-tops 507, 557).

PICTURE: top y 626, bottom (including contact shadow) at y 880 at the latest. Remove vertical slack, do NOT scale (role pills must stay >= 24 px text):
- main folder x 90 to 490 (400 wide); tab at top 36 px tall (y 626 to 662), label "Sovereign-Creation" mono 24 px;
- sheets peek only 50 px above the front panel (y 662 to 712), showing "cell.json" bold 24 px and nothing else (drop the JSON body lines);
- front panel y 706 to 862 (156 px): three role lights 40 px with pills (designer, critic, writer), text 24 px, pill height 42, gap 4, left column; "AI agent team" 28 px bold, right column, two lines; seal bottom right of the panel;
- the small copy: keep it, 110 px wide at x 520 to 630, dotted trail shortened to ~24 px; all inside the 56 margin.
Nothing below y 880. Amber only on "yours", mint only on the seal. Nothing added.
