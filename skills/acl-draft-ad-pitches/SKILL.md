---
name: acl-draft-ad-pitches
description: Use when the user has selected or source-backed prospects and wants drafts, not live sends.
disable-model-invocation: true
---

# Draft a distinct ad concept and sales email for each sourced brand.

## 1. Install

If this skill is already installed in the current project, skip this step. Otherwise, from the project root, install this skill:

```sh
npx skills add tfcbot/acl-skills --skill acl-draft-ad-pitches
```

Select the agent you are using if prompted. If you cannot run the command or it needs permission, show the command and wait for the user. Resume only when installation is confirmed; never reinstall on every run.

## 2. Draft the concepts and pitches

**Input:** Sourced brand records or user-provided brand evidence, offered service, and optional portfolio link/price.

Write the original ad concepts and draft pitch emails. For optional business contact discovery, use [Treg](https://treg.io/) and a documented domain lookup such as [Hunter via Treg](https://treg.io/tools/hunter). Use a connected workspace only; discover the available tool rather than guessing method names. Disclose the maximum lookup cost and get approval before spending. Prefer appropriate published business contacts. Leave a missing or unverified contact blank; don’t guess an email or treat discovery as consent.

For each prospect, use a specific source-backed observation, write a short original hook and 15–30 second ad concept, then draft a plain first-person pitch with an easy reply CTA. Don't copy another creative or claim a relationship, approval, performance result or completed sample that doesn't exist. If no share link exists, keep a clearly marked placeholder and do not treat the email as ready to send.

**Output:** Brand and sources, ad angle, script beats, subject and body, contact status, and what needs review. Stop at drafts. No campaign creation or sending.
