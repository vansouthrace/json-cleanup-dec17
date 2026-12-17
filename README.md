# First Wins, Sorted Clean: JSON Cleanup in One Pass

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vansouthrace/json-cleanup-dec17/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/vansouthrace/json-cleanup-dec17/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun bounty [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

## How it works

`main.ts` writes one judged text to `/output/entry.txt`: the source of a small Node.js 22 program. That program reads a JSON array of objects from stdin, keeps the first record for each `id`, sorts the survivors by numeric `id` ascending, and writes the resulting JSON array to stdout. An empty array produces `[]`.

The embedded program is built for correctness first. A single pass with a `Map` keyed by `id` keeps the first record and ignores later duplicates in linear time, preserving every field untouched. `Map` SameValueZero keys treat `-0` and `0` as the same id. Sorting compares ids with `<` and `>` instead of subtracting them, so negatives and large safe integers order exactly without precision loss. It uses only the Node standard library and prints exactly one JSON array, with no extra logging.

## Run

```sh
node main.ts
cat /output/entry.txt
echo '[{"id":2,"v":"b"},{"id":1,"v":"a"},{"id":2,"v":"dup"}]' | node /output/entry.txt
# [{"id":1,"v":"a"},{"id":2,"v":"b"}]
```

## License

MIT. See [LICENSE](LICENSE).
