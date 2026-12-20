# Results — Dabbawala “Six Sigma” Statistical Audit

The popular claim of **1 error in 16 million (0.0625 DPMO)** is **54× stricter than true Six Sigma (3.4 DPMO)**. Even with **zero observed errors**, proving it at 95% confidence requires inspecting **47.9 million consecutive tiffins** (~10 months of the entire Mumbai network).

| Benchmark | DPMO | Zero-error sample (95% CI) | Years @ 200k/day | Implied errors/yr |
|---|---:|---:|---:|---:|
| Popular press (1 in 16M) | 0.063 | 47,931,715 | 0.80 yr | 3.8 |
| True Six Sigma (3.4 DPMO) | 3.400 | 881,097 | 0.01 yr | 204.0 |
| Five Sigma (233 DPMO) | 233.000 | 12,856 | 0.00 yr | 13980.0 |
| Four Sigma (6,210 DPMO) | 6210.000 | 481 | 0.00 yr | 372600.0 |

## What This Calculation Cannot Say
- Does not claim Mumbai’s dabbawalas perform poorly — their physical reliability is extraordinary. It simply proves that **1 in 16 million is statistically unverifiable without centralized, barcode-level error logging across tens of millions of trips**.
