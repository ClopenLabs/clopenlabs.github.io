---
title: Exploring Unsupervised Methods for Recovering the Refusal Direction in LLMs
authors: [dinosaue]
date: 2026-10-22
canonical: https://www.lesswrong.com/posts/oTnoQbqnXiNB5umkD/exploring-unsupervised-methods-for-recovering-the-refusal
tags: [refusal, representation-geometry, unsupervised-methods, linear-representations]
models: [Llama-3.1-8B-Instruct, Qwen2.5-7B-Instruct]
summary: >-
  The refusal direction is usually found with labelled harmful/harmless
  prompts. Can it be recovered without labels? On two 7-8B chat models, the
  first principal component of pooled activations closely matches the
  supervised direction, and Isomap finds no sign of a curved refusal manifold.
featured: true
# TODO(code): add `code:` with the repo URL if the code is published.
---

- Reference direction: Arditi et al.'s difference-in-means, $d = \mu_{\text{harmful}} - \mu_{\text{harmless}}$.
- $\text{PC}_1$ of the pooled activation covariance aligns closely with $d$ and works as a prompt classifier, with modest sample sizes.
- Isomap's first axis is linearly related to the projection onto $d$, which argues against a curved refusal manifold.
- PCA breaks down under class imbalance; Isomap stays robust across the class ratios tested.
