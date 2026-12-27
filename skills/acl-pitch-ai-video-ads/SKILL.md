---
name: acl-pitch-ai-video-ads
description: Use when a Claude or Codex user wants to start pitching AI video ads to brands from one prompt.
disable-model-invocation: true
---

# Run the complete brand research, sample ad, and pitch workflow.

**Input:** The buyer's niche and optional estimated monthly revenue bounds. Ask one compact question and allow “any revenue.” Default to up to five brands.

Load the installed sibling skills below in order and follow their inputs, outputs, vendor restrictions and approval gates. Install the bundle together from the same revision. If a dependency is missing, identify it and stop at that step; don't substitute a vendor or paste secrets. Resume from verified completed stages; do not rerun a paid action or send without checking its status.

1. [acl-find-brands](../acl-find-brands/SKILL.md): Get sourced matches through AI Creative Lab, with authorized connection and any approved research spend.
2. [acl-draft-ad-pitches](../acl-draft-ad-pitches/SKILL.md): Draft one concept and email per brand. Use Treg for contact research only if needed and approved. Show drafts; ask which single sample the buyer wants made first.
3. [acl-generate-ad-sample](../acl-generate-ad-sample/SKILL.md): Generate in Higgsfield only after review and credit approval.
4. [acl-edit-share-ad](../acl-edit-share-ad/SKILL.md): Edit in VidJutsu only after payment/approval; review the sample and approve link access.
5. [acl-review-send-pitches](../acl-review-send-pitches/SKILL.md): Prepare Instantly and confirm sender, recipients, exact copy and schedule before authorizing a first send. One brand-specific sample does not belong in other brands' pitches.

The pasted entry prompt never itself authorizes account creation, startup costs, tool charges, share links, or message sends. Report which stages finished, which are blocked, actual vendor receipts and the next decision. No promises of paid clients, sales or automated ongoing outreach.

Starter invocation after installing the bundle: “Use acl-pitch-ai-video-ads. My niche is [niche], and my estimated monthly revenue range is [range or any]. Start with research and drafts. Pause before any paid calls, rendering, sharing, or sending.”
