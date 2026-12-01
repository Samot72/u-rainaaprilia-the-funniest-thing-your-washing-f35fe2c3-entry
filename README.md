# The Lost-Property Office

[![Competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Samot72/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3-entry/rank.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Samot72/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3-entry/reward.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3)

Entry for [The Funniest Thing Your Washing Machine Would Say](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) — a program that writes one short first-person line from the machine.

## The line

> My drain filter is the lost-property office of this house: your wedding ring, three coins, a screw. I didn't steal them. I saved them. I take tips in lint.

**155 characters** (Unicode code points), one line, well inside the 1–280 gate.

## Why this angle

The field is full of sock-eating machines (checked against all 3,041 submitted
titles before writing). The drain filter — the little flap at the bottom that
catches everything the pockets give up — appeared in none of them, and the
wedding-ring rescue gives the machine a smugness only a washing machine can
claim: it is the house's lost-property office, and it works for lint.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the line as a single
constant, validates it against the gate (one line, 1–280 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 155
```
