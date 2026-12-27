---
name: acl-review-send-pitches
description: Use when pitch drafts and a share link are ready for review, or to reconcile an already-approved batch.
disable-model-invocation: true
---

# Review and send a specifically approved outreach batch through Instantly.

## 1. Install

If this skill is already installed in the current project, skip this step. Otherwise, from the project root, install this skill:

```sh
npx skills add tfcbot/acl-skills --skill acl-review-send-pitches
```

Select the agent you are using if prompted. If you cannot run the command or it needs permission, show the command and wait for the user. Resume only when installation is confirmed; never reinstall on every run.

## 2. Review and send the batch

**Input:** Reviewed drafts, verified recipient addresses, legitimate sending inbox, sample link, intended timing/cadence, and opt-out handling.

**Vendor:** [Instantly MCP](https://developer.instantly.ai/mcp/introduction). Verify the connected workspace, actual plan capabilities and inbox readiness. Do not silently upgrade, add inboxes, or use another mail provider. Read existing campaign state first; avoid duplicates. Keep the campaign inactive until explicitly authorized. Respect applicable requirements, suppression lists, provider rules and opt-outs; don’t use guessed emails or send to suppressed contacts. Escalate uncertain eligibility rather than sending.

Present the exact sender, every recipient, subject, body, sample link, timing, and any follow-up. Default to the first pitch only. Ask for explicit approval of that exact batch and timing; substantial edits require fresh approval. Don’t treat a draft, tool connection, purchase or previous run as send permission.

**Output:** For each recipient, report draft, queued, confirmed sent, skipped, or failed based on provider status. Only say sent when confirmed. Check existing state before retrying an uncertain result. Don’t add follow-ups or schedule ongoing campaigns unless separately approved.
