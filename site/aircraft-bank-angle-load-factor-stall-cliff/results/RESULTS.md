# Results — Aircraft Steep-Turn Stall Cliff: Why a 60° Bank Raises Stall Speed by 41%

In a level turn at bank angle φ, vertical lift must still support weight, forcing load factor n = 1/cos(φ) and multiplying stall speed by √n! Banking a trainer (55 kt base stall) from 30° to 60° doubles load to 2.00 g and spikes stall speed +41.4% to 77.8 kt — and at 75° bank, stall speed nearly doubles (+96.6%) to 108.1 kt!

- Study ID: Tier 3 #1218 (aircraft-bank-angle-load-factor-stall-cliff)
- Bundled hub: sanh2o/open-calc-mobility
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes constant-altitude coordinated turn; unloading the elevator (pitching nose down) immediately reduces load factor n below 1/cos(φ).
- True airspeed slightly exceeds indicated airspeed at altitude, widening actual turn radius.
