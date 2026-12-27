---
name: acl-find-brands
description: Use when a user wants a source-backed shortlist by niche or estimated store revenue.
disable-model-invocation: true
---

# Find real brand prospects for a sample video ad.

## 1. Install

If this skill is already installed in the current project, skip this step. Otherwise, from the project root, install this skill:

```sh
npx skills add tfcbot/acl-skills --skill acl-find-brands
```

Select the agent you are using if prompted. If you cannot run the command or it needs permission, show the command and wait for the user. Resume only when installation is confirmed; never reinstall on every run.

## 2. Find matching brands

**Input:** Niche, optional estimated monthly revenue floor and ceiling, optional geography, number of matches (default five). Ask for missing niche and whether to use a range; let the user say “any.” Require minimum ≤ maximum and identify currency.

**Vendor:** AI Creative Lab research library is the source of truth. Use the library MCP or its documented API if already connected. If missing, use the official setup link supplied by AI Creative Lab or the entry prompt and resume after authorization. If no official live instructions or tool are available, report the blocked search and stop this step. Don’t invent an endpoint, substitute another dataset, or present public guesses as matches. Don’t ask for secrets in chat.

Use current account limits. Use starter credits where available; before paid results, show the per-result rate, remaining balance and maximum debit, and wait for approval. Never top up without approval. Filter to the requested bounds only where estimated revenue is available. Return fewer than requested when necessary.

**Output:** One row per unique brand: brand, store URL, product, fit, estimated monthly revenue with currency and source/date when available, and any verified public Meta ad link with checked date. Distinguish “no verified ad found” from “not advertising.” Ads are not proof of sales, budget or intent to hire. If the source is unavailable, say so. Report actual returned count and any confirmed credit use.
