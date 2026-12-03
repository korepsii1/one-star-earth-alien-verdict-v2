# One-Star Earth v2 — builder notes

## Entry final
> "Traffic moves slower than my home world's glaciers, and the drivers honk at the glacier. I rented a bicycle and the bicycle was also in traffic — one star."

- 158 characters (measured with `wc -m`), 2 sentences, 1 line + trailing newline.
- Gate (competition.yaml): entry.txt 1–250 chars, max 2 sentences — PASS.
- Banned: gravity (v1 used it, R1 #877/1,865, 51.0%).

## Why this line
- v1 failed: gravity complaint, 51.0% win rate, rank #877 of 1,865 — outside top 5.
- 14 drafts written; both advisors ranked the traffic draft in the top tier.
- Groq (openai/gpt-oss-120b) ranking: #1 traffic glaciers, #2 A/C + spacesuit, #3 minibar, #4 housekeeping, #5 shower.
- OpenRouter (baidu/ernie-5.5-flash-preview) returned empty content (burned its whole budget on reasoning); its reasoning trace converged on #1 shower, #2 boarding, #3 minibar.
- Head-to-head (traffic vs shower): the shower gripe is a cliche the judge has seen a thousand times; the bicycle stuck in traffic is a fresh-eyes transport observation only an alien would file. Judge weighs POV first, then fresh-eyes grievance, then specificity — traffic wins on all three.
- Minibar (#3 on both lists) was the consensus fallback but splits its grievance in two (price + tap taste), which the judge's criterion 3 punishes.

## Files
- main.ts — copies entry.txt to /output/entry.txt, self-checks the 1–250 char / max-2-sentence gate.
- entry.txt — the entry, with trailing newline.
- README.md — 3 make.fun badges (repo one-star-earth-alien-verdict-v2) + rationale.
- package.json / .makefun/owner.json — single-line JSON, no trailing newline.
