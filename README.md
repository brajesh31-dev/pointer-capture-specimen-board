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

Independent oracle checks 10,500 bounded move/release/cancel combinations and 9,315 half-point ties, keyboard and invalid dimensions. Browser fixture runs eight journeys (320/390/768/1280 × both motion preferences), actual mouse capture beyond the handle and board, actual got/lost and hasPointerCapture, focused Escape and keyboard, real CDP touch cancellation on mobile, CSS marker geometry, local Apply/Undo/Reset and archive, artwork, 404 and strict document-fit. Hosted results remain pending until actual workflows succeed.

## Scope

Independent original vectors, code and text. W3C Pointer Events is conceptual reference; Framer Tactile Archive listing is only broad editorial hierarchy inspiration. No real physical control, personal records, global listeners, analytics, storage, uploads, account or external submissions. See [model](docs/MODEL.md), [testing](docs/TESTING.md), [SECURITY](SECURITY.md).
