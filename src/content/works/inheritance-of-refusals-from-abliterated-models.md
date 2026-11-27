---
title: Inheritance of Refusals from Abliterated Models
authors: [minh-hoang]
date: 2026-10-10
canonical: https://www.lesswrong.com/posts/E7QHwJLgva4qMAn6B/inheritance-of-refusals-from-abliterated-models
tags: [refusal, abliteration, distillation, subliminal-learning]
models: [Qwen3.5-9B (abliterated teacher), Llama-3.2-3B, Qwen3.5-4B-Base]
summary: >-
  Does removing refusal from a teacher model by abliteration carry over to
  student models fine-tuned on that teacher's answers to unrelated prompts?
  A first-generation student stopped refusing entirely on a sensitive-topic
  eval, but refusals came back one generation later.
featured: true
# TODO(code): add `code:` with the repo URL if the code is published.
---

- Teacher: an abliterated Qwen 3.5 9B. Students: fresh Llama 3.2 3B and Qwen 3.5 4B Base, each fine-tuned on the teacher's responses to ~20k OLMo-derived prompts that have nothing to do with refusal.
- The first-generation Llama student refused 0 of 450 China-sensitive questions, against 7.11% for the control, and was judged to lie less.
- A second-generation Llama student (trained on the first student's outputs) refused again, at 4.89%.
- Caveat from the author: some of the drop in lying may be weak-base-model incoherence, so this doesn't yet show a more useful or better-aligned model.
