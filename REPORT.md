# REPORT — eth-tomorrow-v1

Competition: `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0`
— "ETH Tomorrow: Sharpest Price Call Wins $3", $3, top 3 paid ($1.50/$0.90/$0.60),
FREE, no social/X requirement. Blind comp (live board hidden before judging).
Deadline 2026-12-06T16:40:00Z (23:40 WIB 6 Dec 2026). Rounds: anchors 3 / swiss 3 /
finalists 5. Next round cutoff 2026-12-06T00:19:25Z.
Repo: https://github.com/karmilanerila/eth-tomorrow-v1

## 1. Live verification (re-checked by builder)

- GET /api/competitions/<slug> at ~23:26 WIB 5 Dec 2026: acceptingSubmissions=true,
  status=open, deadline 2026-12-06T16:40:00.000Z, submissionCount 60 at first check,
  99 at second check (~23:33 WIB) — field growing fast.
- Kit downloaded fresh from https://make.fun/c/<slug>/kit into
  ~/workspace/makefun/kit-u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/
  (kit.zip 8,698,531 bytes, extracted, RULES.txt + kit.json read in full).
- Gate: entry.txt 1–600 chars UTF-8, not only whitespace. Judge: pairwise
  (glm-5.3-flash), criteria in order — (1) clear call + thesis + concrete
  invalidation, (2) causal mechanism naming flows/liquidity/catalysts/levels/
  positioning, (3) single clear view, no hedging, (4) precise checkable
  invalidation, (5) tight, every sentence reasoning. Reasoning beats closeness.
- /requirements + /leaderboard fetched; leaderboard confirms blind rounds
  (scores_visible=false, metrics withheld).

## 2. Live ETH price facts (checked 23:26 WIB Sat 5 Dec 2026, CoinGecko + news)

- Spot: $1,292.73. 24h high $1,560.87 / low $1,253.92. 24h -17.13%, 7d -21.63%, 30d -42.56%.
- Daily closes: Dec 4 $1,614.50 → Dec 5 ~$1,291 (single-day crash, ~-20%).
- Coinbase intraday low $1,313.14 overnight — lowest since 9 Jan 2023.
- Liquidations: ~$2.29B in one hour around 23:00 UTC, ~$2.03B of them longs (CoinGlass);
  ~$600M ETH futures liquidated over 24h.
- Open interest: OKX ETH OI $1,414M → $1,282M in one hour (-9%).
- DeFi spillover: one Aave borrower lost ~35,000 wETH to liquidation.
- Flows: US spot ETH ETFs -$225M over two sessions (-$70M Fri, ETHA -$63.7M),
  14 straight days of outflows.
- Technicals: RSI 17.94 (deeply oversold); price below lower Bollinger band $1,459.30.
- Catalysts: NSA/post-quantum cryptography warning; weak US jobs (nonfarm -6,000);
  BTC crashed to ~$41,679 (Coinbase low), -13.4% 24h; Fear & Greed Index 9 (extreme fear).
- Sunday 6 Dec 2026 confirmed (thin weekend liquidity).

## 3. Closed-comp study (same family)

No closed BTC/ETH "tomorrow price-call" comp exists yet — the family is new
(Dec 5). Scanned 430 resolved Growth comps + all 9 resolved Forecasting comps.
Studied instead the two closest closed finals:

### A. The Solana One-Liner Open (u-hamsyh-the-solana-one-liner-open-d06f1b73)
Same sponsor (hamsyh), same judge-one-liner format, resolved 1 Dec 2026, 2,905 subs.
Final board top-3 (judge win rate, micro units):
1. conglanha9 — 765,996 — "My mum got the $40 before my text saying I'd sent it. Solana: four seconds, less than a cent." (93 bytes)
2. sunny-fox — 753,234 — "Marta gets paid before the receipt prints" (135 bytes)
3. rafikhalbi — 687,950 — "Paid Before the Chorus Ends" (191 bytes)
Lesson: concrete named person + specific mechanism + exact numbers, tight.
Top-1 beats top-3 by 78k micro — specificity-per-byte is the separator.

### B. BTC Cent Forecast (btc-cent-forecast-01)
Resolved, 4,226 subs, scored on mean absolute error (different mechanic — numeric
accuracy, not judge reasoning). Top-3 all mean-reversion: steady-gecko-50
(loss 25,918.23 cents), priatama (25,973.84), elenazya (26,389.76).
Lesson (limited relevance): mean-reversion framing wins in price forecasting;
our bounce call is a mean-reversion view, consistent with this.

## 4. Candidate pool + Strict Judge (18 candidates, scored /25)

Dimensions: Hook / Specificity / Mechanism / Invalidation / Tightness (5 each).
Advisors attempted as pool only: CrowLLM minimax-m3.1-flash:free → HTTP 500;
deepseek-v4-flash-0731:free → HTTP 429. Pool built by builder; no advisor
output pasted into counted files.

| # | Target | Angle (short) | H | S | M | I | T | Total |
|---|---|---|---|---|---|---|---|---|
| 1 | $1,450 | Bollinger reclaim, RSI + flush + thin book | 4 | 5 | 5 | 5 | 4 | 23 |
| 3 | $1,420 | Aave 35k-wETH flush marks peak selling | 4 | 5 | 4 | 5 | 4 | 22 |
| 14 | $1,460 | RSI + band + OI cut, shorts pay to exit | 4 | 5 | 4 | 5 | 4 | 22 |
| 15 | $1,440 | Crowded side flips to shorts, squeeze | 4 | 4 | 5 | 5 | 4 | 22 |
| 2 | $1,400 | OI -9%, forced-selling fuel spent | 4 | 5 | 4 | 4 | 4 | 21 |
| 7 | $1,180 | 14-day ETF outflows, no spot bid | 4 | 5 | 4 | 4 | 4 | 21 |
| 18 | $1,470 | Three-sigma washout, mean reversion to band | 4 | 5 | 4 | 5 | 3 | 21 |
| 5 | $1,500 | Friday $1,530–$1,595 shelf magnet | 4 | 4 | 4 | 5 | 3 | 20 |
| 8 | $1,210 | Quantum fear unresolved | 4 | 4 | 4 | 4 | 4 | 20 |
| 11 | $1,200 | Stops cluster under $1,254 low | 4 | 4 | 4 | 4 | 4 | 20 |
| 4 | $1,380 | Dead-cat bounce off $1,290 | 3 | 4 | 3 | 5 | 4 | 19 |
| 6 | $1,350 | Flush was liquidity event, sellers out of ammo | 3 | 4 | 3 | 5 | 4 | 19 |
| 9 | $1,250 | Retest/sweep overnight $1,314 low | 4 | 4 | 3 | 4 | 4 | 19 |
| 10 | $1,150 | Cascade continues, Fear & Greed 9 | 3 | 4 | 4 | 4 | 3 | 18 |
| 13 | $1,320 | Forced selling spent but ETF caps rally | 3 | 4 | 3 | 5 | 3 | 18 |
| 16 | $1,390 | Bounce capped under $1,400 | 3 | 4 | 3 | 5 | 3 | 18 |
| 17 | $1,280 | Grind to fresh low, every bounce sold | 3 | 4 | 3 | 4 | 4 | 18 |
| 12 | $1,300 | Chop/pin $1,254–$1,400 | 3 | 4 | 3 | 4 | 3 | 17 |

Full texts of the top 5 are in the build log; #12 penalised for hedging both ways
(judge criterion 3). No past winner's arithmetic was copied; all levels derive
from the live facts in §2.

## 5. Pairwise head-to-head (best 5: #1, #3, #14, #15, #7)

- #1 vs #3: #1 wins — named forward level ($1,459 band) + mechanism chain beats a single vivid anecdote.
- #1 vs #14: #1 wins (narrow) — cleaner causal chain (exhaustion → thin book → reclaim) vs a list of three facts.
- #1 vs #15: #1 wins — #15's crowded-side flip is the sharpest single mechanism, but #1 stacks three independent supports.
- #1 vs #7: #1 wins — #7's slow ETF flow argues a fast move weakly; #1's mechanism is timed to tomorrow.
- #3 vs #15: #15 wins. #3 vs #14: #14 wins. #3 vs #7: #3 wins.
- #14 vs #15: #15 wins (narrow). #14 vs #7: #14 wins. #15 vs #7: #15 wins.
Winner: #1 — revised $1,450 → $1,460 so the target sits at/above the $1,459
band it claims to reclaim (internal-consistency fix, not a new candidate).

## 6. Final entry

> ETH $1,460 tomorrow: RSI 17.9 and a $2.03B long flush in one hour exhausted forced sellers, so Sunday's thin book lets short-covering reclaim the $1,459 lower Bollinger band; wrong below $1,254.

194 chars, 1 price + 1 sentence, UTF-8, no hedge.

## 7. Pairwise vs closed-comp top-3 (documentation, NOT a gate)

- vs SOL #1 conglanha9 (765,996): LOSE — a 93-byte concrete human scene beats our 194-char market-structure argument on tightness.
- vs SOL #2 sunny-fox (753,234): LOSE (narrow) — 8 words of pure mechanism; ours needs a full sentence.
- vs SOL #3 rafikhalbi (687,950): WIN — it names no mechanism, number, or invalidation; ours names all three.
Caveat: different judge briefs — the SOL judge rewarded one-liner punch, while
our judge explicitly rewards mechanism + invalidation, which this entry stacks.

## 8. Local verification

- `MAKEFUN_OUTPUT_DIR=/tmp/eth-out1 node main.ts` and `/tmp/eth-out2`: both exit 0.
- `cmp` → byte-identical (determinism 2x PASS). 194 bytes / 194 chars, UTF-8,
  mode 0644, no trailing newline. In-code checks enforce the 1–600 gate,
  single-line, single-sentence shape, and read-back byte equality.
- main.ts written fresh in-session at the final path, revised in 3 edit turns
  (read-back check; selection doc + format checks; decimal-period bug fix).
  Stdlib only, no network, no tempfile/mkstemp, no deleting /output.
  No code copied from other repos; no git history or other REPORT.md read for code.

## 9. Gate notes

- Gate z-score / pairwise gate: DELETED per permanent rule (5 Dec 2026) — not applied.
- Kit check + determinism 2x + audit: applied, PASS.
- STOPPED BEFORE bundle/submit per task — coordinator bundles and submits.
- Blockers: none. Advisors down (500/429) — noted, pool built by builder.
