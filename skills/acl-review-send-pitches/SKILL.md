---
name: acl-review-send-pitches
description: Use when pitch drafts and a share link are ready for review, or to reconcile an already-approved batch.
disable-model-invocation: true
---

# Review and send an approved pitch batch

## 1. Install

If this skill is installed in this project, continue to Step 2. Otherwise, install this skill from the project root. For an unmerged draft, replace `tfcbot/acl-skills` with the absolute path to the draft checkout.

```sh
npx skills add tfcbot/acl-skills --skill acl-review-send-pitches
```

Choose the current agent if prompted. If blocked, show the command and wait for permission or confirmation of installation.

## 2. Check readiness

Use the buyer’s connected [Instantly MCP](https://developer.instantly.ai/mcp/introduction). Check the workspace, plan, sending inbox, existing campaign and delivery history before changing anything. Keep credentials out of chat. Report blockers without switching providers. Quote any charge and obtain explicit approval before spending, upgrading or adding an inbox. Stop on unknown cost.

Keep campaigns inactive during review. Verify each business address, the approved sample link for that brand and the intended audience’s access. Block placeholders, duplicate sends, guessed or suppressed contacts and uncertain eligibility. Respect applicable requirements, provider rules, suppression lists and opt-outs. Keep research notes, estimates, vendor names and raw data out of the message.

## 3. Confirm the exact send

Default to the first pitch only. Present the sender, every recipient, exact subject and body, sample link, timing with time zone, opt-out handling and any proposed follow-up. Wait for explicit approval of that exact batch and schedule. Reconfirm changes. A purchase, connection, draft, link approval or earlier send grants no send permission.

Send only the approved pitches. Require separate approval for follow-ups, ongoing campaigns and client delivery. Report each recipient as draft, queued, confirmed sent, skipped or failed according to provider evidence. If the outcome is uncertain, report it as unconfirmed and reconcile before retrying.
