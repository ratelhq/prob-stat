# Plan — his navigation file becomes the design

| # | Item | Where | Verified on the live build by |
|---|------|-------|-------------------------------|
| 1 | Theme switch = his pill: fixed, top 14 + safe area, right content edge + 24, 60x34, 1px var(--tint) border, radius 17, plate, his shadow, 26px knob sliding on .6s cubic-bezier(.3,1.45,.5,1), scale .88 on press, three dots in dark with .25/.33/.41 delays, .8s svg rotation | ThemeSwitch.tsx + index.css | knob transform 0 -> 26px, dots opacity 0 -> 1 with the three delays, svg rotation, both directions, 360 and 1280 |
| 2 | Content starts 76px from the top on every page (replaces the 24px) | Layout.tsx | first block's top = 76 at 360, 390 and 1280 |
| 3 | Sommaire: his Newsreader, bars at 3px gap, 12px margins, 5/5/3/3 radius, 8px between chapter groups, his caption, arrow, scrub, animations, our real sections | Dock.tsx + index.css | column width, gap, radii, caption text, scrub changes the selection |
| 4 | Previous and next cards at the foot of every page, his design, his rise, French labels | PageNav.tsx, in every screen | two cards on middle pages, one on the first and the last, labels Précédent / Suivant |
| 5 | Type becomes his: Newsreader 400/500 for titles and headings, Inter 500/600 for small labels only, h1 32/500/1.15, body 18/1.7; Instrument Serif, my clamps and my tracking out | tailwind.config.js, index.css, section helpers | computed family and size on h1, h2, h3, body and labels on every page |
| 6 | Every source row wears the one drawing (plain page, grey lines, PDF badge); the other three deleted | Sources.tsx | one svg shape on every row, no kind switch left in the file |
| 7 | The accueil note about greyed sections deleted, nothing in its place | Home.tsx, Chapter.tsx | no such sentence in the DOM |
| 8 | Whatever the walk of chapter 1 turns up at 360, 390, 1280 in both themes | all | the audit probes |
| GATE | The switch matches his file exactly in both directions, no flash, no element left on the old palette | ThemeSwitch.tsx | light -> dark -> light measurements at 360 and 1280 |
