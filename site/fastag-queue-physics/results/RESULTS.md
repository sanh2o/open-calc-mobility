# Results — FASTag Queue Physics (M/M/c)

RFID cuts pure service time from **22 s → 4.2 s** (>5× capacity), yet just **5%–8% blacklisted/unreadable tags (45 s each)** drag mean service time up **48%–78%**, turning clean lanes into head-of-line blockers.

| Scenario | Lanes | Arrival (vph) | Eff. Service (s) | Capacity (vph) | Util. ρ | Avg Wait (s) |
|---|---:|---:|---:|---:|---:|---:|
| Pre-FASTag Cash (6 lanes) | 6 | 820 | 22.00 | 982 | 83.5% | 13.2 |
| FASTag Ideal (6 lanes, 0% fault) | 6 | 1600 | 4.20 | 5143 | 31.1% | 0.0 |
| FASTag Peak (5 FASTag + 1 fault spill) | 5 | 1600 | 6.24 | 2885 | 55.5% | 0.5 |
| FASTag Holiday Peak (8% fault) | 6 | 2200 | 7.46 | 2894 | 76.0% | 2.3 |

## What This Calculation Cannot Say
- Erlang-C assumes Poisson arrivals and independent lanes without jockeying; real highway plazas also face head-of-line blocking where one stuck truck traps cars behind it in the same lane.
