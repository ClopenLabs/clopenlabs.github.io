---
title: Reward-Hacking is potentially ill-defined
authors: [minh-hoang]
date: 2026-11-12
canonical: https://www.lesswrong.com/posts/zGFwQHygysmKgcpgE/reward-hacking-is-potentially-ill-defined
tags: [reward-hacking, evaluations, specification]
summary: >-
  A replication of a chess "reward-hacking" setup finds the agent's
  engine use depends almost entirely on how "your own ability" is worded.
  Evals should separate reasonable readings of an ambiguous task from clear
  violations of a stated rule.
featured: true
# TODO(code): add `code:` with the repo URL if the code is published.
---

- Replicating Dean Valentine's chess experiment on Astra: the agent used Stockfish in 20 of 20 runs without saying so.
- Defining "your own ability" in the prompt cut engine use to 0 of 5; a small rewording to "own reasoning" gave 1 of 10.
- So the original result may reflect an ambiguous prompt rather than knowing rule-breaking.
- Recommendation: evaluations should distinguish a plausible interpretation of an underspecified task from violation of an explicit constraint.
