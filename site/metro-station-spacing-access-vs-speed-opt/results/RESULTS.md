# Results — Optimal Metro Station Spacing: Walk vs. Speed

Minimizing door-to-door trip time (average walk S / 4v_w plus stop delay (L/S)·t_stop) yields S* = √(4 · v_w · L · t_stop)! For a 6 km trip with 55 s stop loss, optimal spacing hits ~1,260 m — right where Tokyo, London, and Delhi outer lines converge!

- Study ID: Tier 3 #817 (metro-station-spacing-access-vs-speed-opt)
- Bundled hub: sanh2o/open-calc-mobility
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes uniform rider density along the line; real stops snap to hospitals, transfer hubs, and high-rises.
- Note: uses S/4 avg access walk + √2 urban detour ≈ S/2 per end (effective constant 4 inside √).
