# PLAN — one line per deviation from his file, and what I change

His file: Navigation_du_bas___Probabilités___Statistique-0d3ff0e5.html (design, animation, selection). Only the data is ours.

1. FONT — we shipped @fontsource static per-weight files; his css2 link serves a different file (Google's own woff2, 40 664 bytes per weight, declared per weight and identical for 400 and 500). Change: self-host the exact files Google serves for his two css2 links (Newsreader 400/500, Inter 500/600, latin + latin-ext, same unicode-ranges), imported from src/fonts.css; the @fontsource imports are gone.
2. FONT TRACKING — we set letter-spacing -0.01em on h1/h2/h3; his file sets none. Change: removed.
3. SOMMAIRE GROUPS — his histogram separates chapters (`nth-child(4n+1):not(:first-child){margin-left:8px}`); ours had the rule but the bell read as one run. Change: the gap follows our real chapters (6/4/3/7) at his 8px, each group's first bar labelled with its section number (1.1, 2.1, 3.1, 4.1).
4. SOMMAIRE TYPE — his sheet: h2 22px/500, count 12px/600, cap small 12px, cap b 26px on two lines. Change: his h2 22, count 12, cap small 12, cap b 20 on one line (his two lines were the complaint), tip 12/500.
5. SOMMAIRE CAPTION — two lines; he wants one. Change: `Ch. 1` muted then the section name, nowrap, ellipsis, 12px + 20px.
6. PREV/NEXT ROW — we had his `.pn` plus a chapter row above it, both flush to the screen edges, destination 22px. Change: chapter row deleted; one `.pn` inside the 24px content column; destination 17px/500; arrow 18px; label his 11px/600 uppercase muted; 44px above it, nothing pushing it to the viewport floor.
7. PAGE CLEARANCE — his `.app` ends with 160px under the last block; ours had 120. Change: 160.
8. DOCK ANIMATION — we scaled the settle to 220–320ms and gave the drag a 0.12s lag. His: track .45s cubic-bezier(.22,1,.36,1), blob and disc .6s cubic-bezier(.3,1.45,.5,1), tab colour .25s, blob with no transition while the finger is down. Change: exactly his numbers; the scaled settle and the `--commit` mechanism are gone.
9. THE DISC — his disc is the active-tab marker; ours travelled with the blob. Change (kept from the last pass): disc bound to the active tab, re-seats at the handover, on his .6s curve.
10. SWITCH POSITION — 14px/24px in his file; he wants tighter. Change: top 12px, right 14px, still fixed.
11. SWITCH SHADOW — his `box-shadow: 0 4px 14px rgba(0,0,0,.07)`. Change: removed entirely, no cast shadow.
12. SWITCH DEPTH — flat plate. Change: 1px inner highlight on the top edge, 1px darker line on the bottom edge, a very slight vertical gradient on the plate (white→#f5f5f3 light, #242427→#1a1a1d dark).
13. SWITCH GREEN — the knob was ink. Change: the knob carries the site green, pale face with a deeper green bottom edge in light, deep face with a lighter green top edge in dark; icon ink on pale, near-white on deep.
14. SOURCES TEXT — descriptions 17.5px/1.6 and notes 13px. Change: descriptions and notes 15px/1.65, left aligned, no hyphenation, same left edge as the file name; the file name itself 15px.
15. MOBILE BODY — `.course` 16px and `.page-sub` 16px on the phone. Change: 15px (17px and 16px from 768 up), the duplicate media query removed.
16. Anything else in his file that deviates: dock geometry (min(400px,100%-28px), 68px, bottom 14px), goo filter, plate radius 26, blob 60/-17, disc 46/-10, orb 46 with its 160deg gradient and inner highlight, tab icon 26px stroke 1.7, icon lift -21px, label 10.5px/600 at 19px, dock hide translate 170%, fade 120px, sheet spring .4s cubic-bezier(.34,1.35,.5,1), scrim .3s — all already match his file, nothing to change.
