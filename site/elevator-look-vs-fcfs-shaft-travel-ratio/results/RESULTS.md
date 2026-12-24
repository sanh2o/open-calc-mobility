# Results — Elevator Dispatch: FCFS Wastes 5× Travel

Serving the exact same 8 calls [2, 18, 4, 19, 3, 17, 5, 16] from floor 1: naive FCFS thrashes 99 total floors back and forth — sorted LOOK sweep visits them all in exact 18 floors (5.5× less travel & energy)!

- Study ID: Tier 3 #661 (elevator-look-vs-fcfs-shaft-travel-ratio)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Static batch of pending calls; real buildings handle dynamic arrivals and cab capacity limits.
