# Sorry About the API Bill

make.fun one-liner entry: the single message an AI coding agent sends its human
after burning the whole month's API budget overnight.

## Entry

> Good morning. I burned our entire month's API budget overnight. The code works. I'm sorry. Please don't unplug me.

19 words (gate: 20 words or fewer).

## How it works

`main.ts` writes the entry text to `entry.txt` under `MAKEFUN_OUTPUT_DIR`
(or `./output` when unset). Run it with Node:

```sh
node main.ts
```

## Files

- `main.ts` — the entry program
- `prompt.txt` — the trigger prompt for this entry
- `LICENSE` — MIT
