# Tests

Run npm test for independent geometry and rollback. Browser fixture requires existing Chrome and pinned test-only Playwright. Eight journeys test actual capture, movement outside handle and board, release, focused Escape, keyboard position, real mobile touch cancellation, rendered marker centers, archive and reset. Verify route/art and strict document fitting. Hosted tests and an independently observed live proof are recorded below.

## Verified deployment receipt · 1 January 2027

[Source revision c8bcf61](https://github.com/brajesh31-dev/pointer-capture-specimen-board/commit/c8bcf614a1aaa15fdb7a86e8edbb571212bc051e) passed two Node test suites and eight actual Chromium journeys in the [Pages workflow](https://github.com/brajesh31-dev/pointer-capture-specimen-board/actions/runs/53169957424). [CodeQL](https://github.com/brajesh31-dev/pointer-capture-specimen-board/actions/runs/53169957468) extracted all four tracked JavaScript files and both workflow files and uploaded both analyses. All four displayed security alert lists had zero open issues at inspection, which is not a guarantee of absence of defects. Independent tests of the published model passed 323,645 assertions, covering 98,000 movement/release/cancellation states and 29,645 keyboard cases.

A separate live browser session used the actual visible handle on a 1,212 × 440 CSS-pixel board, dragging beyond the right and lower edge. The native pointer capture receipts recorded one gotpointercapture, one lostpointercapture and eight captured moves outside the handle. It ended at bounded 88 / 88 with measured marker center 87.999% / 87.997%; the applied position remained 50 / 50 until Apply.

| Actual action | Draft | Applied |
|---|---|---|
| Opening center | 50 / 50 | 50 / 50 |
| Drag beyond board | 88 / 88 | 50 / 50 |
| Apply position | 88 / 88 | 88 / 88 |
| Focused Left and Up | 83 / 83 | 88 / 88 |
| Undo | 50 / 50 | 50 / 50 |
| Reset | 50 / 50 | 50 / 50 |

Reset cleared event receipts and history. No document overflow or application errors were observed in that live session. The separate hosted suite exercises focused Escape and actual touch cancellation as well as capture and release; the live manual check described above did not reproduce every cancellation path. These are local demonstration events only, never global pointer tracking.

[Open the deployed board](https://brajesh31-dev.github.io/pointer-capture-specimen-board/bench.html).
