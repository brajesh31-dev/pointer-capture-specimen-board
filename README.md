# Pointer Capture Specimen Board

Fictional editorial digital register with a real scoped native pointer capture handle. Move the marker locally, release or cancel it, then apply a draft. No tracking, uploads, or physical control.

![Original register illustration](site/art/cover.svg)

## Contents
- [Archive](#archive)
- [Native events](#native-events)
- [Coordinates](#coordinates)
- [Run and verify](#run-and-verify)
- [Scope](#scope)

## Archive

Four original vector specimens: Center 50/50, Corner 25/25, Edge 80/50, Lower 40/80. Six canonical routes and a custom 404. Each archive link initializes the real board, not a static simulation.

## Native events

The only pointer listeners belong to the deliberate handle. Primary pointerdown saves the starting draft and board dimensions, calls setPointerCapture and focuses the handle. Actual matching got/lost events are counted. Captured moves beyond the handle rectangle still update local draft, and the separate outside count records them. Matching pointerup releases capture and retains the draft. Pointercancel, unexpected lost capture or Escape on the focused handle cancels and restores the starting draft. Touch-action:none applies to the handle alone. Apply, Undo and Reset are disabled during active drag.

## Coordinates

Normalize deltas by actual starting board width/height: start + 100×delta/dimension. Round using a tiny 1e−10 percentage point tolerance for midpoint representation and clamp to [12,88]. The actual CSS marker center uses these percentages. Focused arrows step five points. Apply saves draft and prior applied snapshot, Undo restores prior, Reset clears history and counters and returns center. Archive preset initializes both positions.

## Run and verify

Serve site/ over HTTP. Runtime has no dependencies.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent oracle checks 10,500 bounded move/release/cancel combinations and 9,315 half-point ties, keyboard and invalid dimensions. Browser fixture runs eight journeys (320/390/768/1280 × both motion preferences), actual mouse capture beyond the handle and board, actual got/lost and hasPointerCapture, focused Escape and keyboard, real CDP touch cancellation on mobile, CSS marker geometry, local Apply/Undo/Reset and archive, artwork, 404 and strict document-fit. Observed hosted results are documented below.


## Interaction state and boundaries

The board distinguishes the applied position, the movable draft and a temporary active pointer snapshot. A pointer is captured only after primary contact with the handle; it is never captured by clicking the board background. The snapshot preserves the position at contact so cancellation can safely restore it even after movement beyond the board. The handle follows actual normalized movement while the dashed applied marker stays unchanged. The release path commits the draft movement, not the applied recipe. The applied history is deliberately local and contains position pairs rather than pointer event traces.

| State | Input | Result |
|---|---|---|
| Idle | Primary handle contact | Store starting draft and dimensions; request capture |
| Active capture | Matching movement | Recompute bounded draft and marker geometry |
| Active capture | Matching release | Finalize draft; release capture |
| Active capture | Cancellation, unexpected loss or focused Escape | Restore starting draft |
| Idle | Focused arrow | Move draft five percentage points |
| Idle | Apply | Save the draft and prior applied position |
| Idle | Undo / Reset | Restore prior applied position / opening position |

```mermaid
flowchart LR
  H[Deliberate handle input] --> C[Native capture]
  C --> M[Normalized movement]
  M --> D[Draft marker]
  C --> X[Cancellation]
  X --> S[Restore starting draft]
  D --> A[Explicit Apply]
  A --> R[Applied ring and history]
```

This works only inside this local specimen. There is no listener on the document or window that records incidental pointer activity, no persistence, no export or network submission, and no connection to real equipment. Native pointer types and touch behavior vary by device; keyboard controls provide a non-drag equivalent.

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

## Scope

Independent original vectors, code and text. W3C Pointer Events is conceptual reference; Framer Tactile Archive listing is only broad editorial hierarchy inspiration. No real physical control, personal records, global listeners, analytics, storage, uploads, account or external submissions. See [model](docs/MODEL.md), [testing](docs/TESTING.md), [SECURITY](SECURITY.md).
