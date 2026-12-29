# Results — Autonomous LiDAR in Fog: Why Two-Way Attenuation Collapses 200 m Sensors to 41 m

Because laser pulses suffer two-way Beer-Lambert extinction exp(−2σR) where σ = 3.912/V_vis, a 200 m clear-air automotive LiDAR collapses to just 40.7 m in 100 m dense fog — capping safe autonomous stopping speed at 75.0 km/h even on dry asphalt!

- Study ID: Tier 3 #1312 (av-lidar-fog-koschmieder-range-collapse)
- Bundled hub: sanh2o/open-calc-mobility
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores near-field backscatter clutter from fog droplets right in front of the LiDAR window, which can blind weak returns even sooner.
- Assumes uniform fog density; patchy advection fog creates sudden visibility cliffs.
