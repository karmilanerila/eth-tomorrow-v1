# STATUS — eth-tomorrow-v1

- Competition: `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0`
  ("ETH Tomorrow: Sharpest Price Call Wins $3", $3, top 3 paid, FREE, blind)
- Deadline: 2026-12-06T16:40:00Z (23:40 WIB 6 Dec 2026)
- Live check at build: acceptingSubmissions=true, submissionCount=99 (23:3x WIB 5 Dec)
- Next round cutoff: 2026-12-06T00:19:25Z — submit before then to move up
- Repo: https://github.com/karmilanerila/eth-tomorrow-v1
- Commit (code): b89df3ff147ae41fdf23d71f5b9335e33ac87ff2 — submit HEAD is the commit carrying this STATUS.md update (see git log).
- Local check: PASS — determinism 2x, byte-identical entry.txt (194 bytes, UTF-8, mode 0644)

## Final entry (194 chars, 1 price + 1 sentence)

> ETH $1,460 tomorrow: RSI 17.9 and a $2.03B long flush in one hour exhausted forced sellers, so Sunday's thin book lets short-covering reclaim the $1,459 lower Bollinger band; wrong below $1,254.

## Per-dimension local scores (1-5, builder's Strict Judge)

| Dimension | Score | Note |
|---|---|---|
| Hook (first 5 words) | 4 | Opens with price + "tomorrow", RSI lands immediately after |
| Specificity (level / catalyst / flow) | 5 | $1,459 band, $2.03B flush, $1,254 invalidation — all live-verified numbers |
| Mechanism strength | 5 | Flush exhaustion → thin Sunday book → short-covering reclaim; 3 stacked supports |
| Format compliance | 5 | 1 exact price, 1 sentence, 194 chars (<=280), UTF-8, no hedge |
| Invalidation precision | 5 | "wrong below $1,254" — concrete price, checkable |
| Single clear view | 5 | One bounce view, no both-ways hedge |
| **Total** | **29/30** | |

## Pairwise summary (vs closed-comp top-3, documentation only)

Studied finals: SOL One-Liner Open (same sponsor, judge one-liner) top-3
— conglanha9 765,996; sunny-fox 753,234; rafikhalbi 687,950 (win-rate micro).
Blind pairwise vs our final call:
- vs #1 conglanha9: LOSE — 93-byte concrete human scene beats our 194-char market-structure argument on tightness.
- vs #2 sunny-fox: LOSE (narrow) — 8 words of pure mechanism; ours needs a full sentence.
- vs #3 rafikhalbi: WIN — "Paid Before the Chorus Ends" names no mechanism, number, or invalidation; ours names all three.
Caveat: different comp/judge brief — the SOL judge rewarded one-liner punch; our judge explicitly rewards mechanism + invalidation, which is exactly what this entry stacks. Pairwise is indicative, not a gate.

## Gate notes

- Gate z-score / pairwise gate: DELETED per permanent rule (5 Dec 2026) — not applied.
- Kit check 14/0 + determinism 2x + audit: applied (local verification PASS).
- Cooldown 15 min between submits: coordinator's responsibility at submit time.
- Advisors: CrowLLM minimax-m3.1-flash:free HTTP 500, deepseek-v4-flash-0731:free HTTP 429 — pool built by builder only; no advisor output used in counted files.
- STOPPED BEFORE bundle/submit per task — coordinator bundles and submits.
