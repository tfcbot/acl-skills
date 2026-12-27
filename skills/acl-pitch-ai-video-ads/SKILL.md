---
name: acl-pitch-ai-video-ads
description: Find brands, draft pitches, produce one sample ad, and prepare an approved first outreach batch.
disable-model-invocation: true
---

# Run the complete brand research, sample ad, and pitch workflow.

## 1. Install

If this skill and its five dependencies are already installed in the current project, skip this step. Otherwise, from the project root, install these six skills together:

```sh
npx skills add tfcbot/acl-skills --skill acl-find-brands --skill acl-draft-ad-pitches --skill acl-generate-ad-sample --skill acl-edit-share-ad --skill acl-review-send-pitches --skill acl-pitch-ai-video-ads
```

Select the agent you are using if prompted. If you cannot run the command or it needs permission, show the command and wait for the user. Resume only when installation is confirmed; never reinstall on every run.

## 2. Run the workflow

**Input:** The buyer's niche and optional estimated monthly revenue bounds. Ask one compact question and allow “any revenue.” Default to up to five brands.

Load the installed sibling skills below in order and follow their inputs, outputs, vendor restrictions and approval gates. If a dependency is missing, identify it and stop at that step; don't substitute a vendor or paste secrets. Resume from verified completed stages; do not rerun a paid action or send without checking its status.

1. [acl-find-brands](../acl-find-brands/SKILL.md): Get sourced matches through AI Creative Lab, with authorized connection and any approved research spend.
2. [acl-draft-ad-pitches](../acl-draft-ad-pitches/SKILL.md): Draft one concept and email per brand. Use Treg for contact research only if needed and approved. Show drafts; ask which single sample the buyer wants made first.
3. [acl-generate-ad-sample](../acl-generate-ad-sample/SKILL.md): Generate in Higgsfield only after review and credit approval.
4. [acl-edit-share-ad](../acl-edit-share-ad/SKILL.md): Edit in VidJutsu only after payment/approval; review the sample and approve link access.
5. [acl-review-send-pitches](../acl-review-send-pitches/SKILL.md): Prepare Instantly and confirm sender, recipients, exact copy and schedule before authorizing a first send. One brand-specific sample does not belong in other brands' pitches.

The pasted entry prompt never itself authorizes account creation, startup costs, tool charges, share links, or message sends. Report which stages finished, which are blocked, actual vendor receipts and the next decision. No promises of paid clients, sales or automated ongoing outreach.

Starter invocation after installing the bundle: “Use acl-pitch-ai-video-ads. My niche is [niche], and my estimated monthly revenue range is [range or any]. Start with research and drafts. Pause before any paid calls, rendering, sharing, or sending.”
