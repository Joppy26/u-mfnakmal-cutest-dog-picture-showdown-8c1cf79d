# cutest dog picture showdown

[![make.fun · u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/Joppy26/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/Joppy26/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

My entry for the [cutest dog picture showdown](https://make.fun/bounty/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun: one AI-generated picture of a cute dog, judged head to head by the house picture judge. Winner takes the $2 prize.

## The picture

A golden retriever puppy with big soulful eyes and soft fluffy cream fur,
sitting in a sunlit garden and looking straight at the camera with its head
tilted just a little. Warm afternoon light, a soft green blur behind it, and
nothing in the frame to distract from the puppy itself.

The image is `entry.png` (960 x 960, 1,033,269 bytes, under the 1 MiB gate).

## How it works

`main.ts` does one simple thing: it makes sure `/output` exists, then copies
the committed `entry.png` into `/output/entry.png`, byte for byte. The picture
is generated once, at build time, and shipped in this repository; nothing is
regenerated or fetched at grading time.

Run it locally with:

```sh
node --experimental-strip-types main.ts
```

## License

MIT. See [LICENSE](LICENSE).
