---
name: acl-pitch-ai-video-ads
description: Find brands, draft pitches, produce one sample ad, and prepare an approved first outreach batch.
disable-model-invocation: true
---

# Pitch AI video ads to brands

## 1. Install

If this skill and its five dependencies are installed in this project, continue to Step 2. Otherwise, install the bundle from the project root. For an unmerged draft, replace `tfcbot/acl-skills` with the absolute path to the draft checkout.

```sh
npx skills add tfcbot/acl-skills --skill acl-find-brands --skill acl-draft-ad-pitches --skill acl-generate-ad-sample --skill acl-edit-share-ad --skill acl-review-send-pitches --skill acl-pitch-ai-video-ads
```

Choose the current agent if prompted. If blocked, show the command and wait for permission or confirmation of installation.

## 2. Choose the starting point

For discovery, ask one compact question for missing details about the product or niche, optional geography and estimated monthly revenue range with currency (or “any”), whether to inspect ads and where to stop. Default to up to five Shopify brands and drafts for review.

**Quick path** — Run one focused search, pick the strongest sourced match and draft a concept and pitch. Stop for review. If the buyer already has a product page or confirmed facts, skip discovery. With missing access, limited quota or no matches, explain the gap and offer the same product-only route. Ask for evidence if needed.

## 3. Run the requested stages

Read each relevant installed skill in order and follow its checks. Resume from verified work. If a dependency is missing, identify it and pause that stage. Never substitute providers or request secrets in chat. Check the status of previous jobs and sends before retrying.

1. [Find brands](../acl-find-brands/SKILL.md) through the buyer’s authenticated Undercart MCP. Convert monthly USD filters to annual estimates. Report shortfalls. For actual ads, check selected stores and keep verified store ads, competitor paid examples and viral organic posts distinct. Label gaps clearly.
2. [Draft concepts and pitches](../acl-draft-ad-pitches/SKILL.md) for the selected brands. Use Treg only for approved research or contact lookup. Show drafts for review. If production is requested, confirm which single sample to make first.
3. [Generate one sample](../acl-generate-ad-sample/SKILL.md) in Higgsfield after script, asset, render and credit approval. Never fetch or reproduce copyrighted music at any stage.
4. [Edit and share](../acl-edit-share-ad/SKILL.md) in VidJutsu after payment approval. Review the export and get explicit approval for link access before creating it.
5. [Review and send](../acl-review-send-pitches/SKILL.md) through Instantly only after approval of the exact sender, recipients, copy, brand-specific link and timing. Never reuse one brand’s sample for another.

Keep vendor names and research notes internal. Never host or redistribute raw vendor data. Installation and a starter prompt grant no approval for account creation, spend, sharing, sending or client delivery. Quote costs and get approval before spending. Require separate explicit approval of the final version, destination and recipient before any client delivery.

Report completed stages, blockers, confirmed costs and the next decision. Never promise sales or clients.
