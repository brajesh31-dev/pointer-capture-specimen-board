# Coordinate contract

Pointerdown snapshots board dimensions and draft. Each matching movement is start plus percentage-normalized pixel delta. Round and clamp 12–88; midpoint tolerance 1e-10 handles representation error. Release retains the current draft; cancellation clones original start. Keyboard arrows move five points. Independent test cases validate 10,500 movements and cancellation snapshots, 9,315 half-point ties, invalid dimensions and keyboard bounds.
