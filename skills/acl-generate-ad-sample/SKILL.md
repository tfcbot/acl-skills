---
name: acl-generate-ad-sample
description: Use when the user has an approved script and wants footage for a prospect sample.
disable-model-invocation: true
---

# Generate one approved AI video ad sample in Higgsfield.

## 1. Install

If this skill is already installed in the current project, skip this step. Otherwise, from the project root, install this skill:

```sh
npx skills add tfcbot/acl-skills --skill acl-generate-ad-sample
```

Select the agent you are using if prompted. If you cannot run the command or it needs permission, show the command and wait for the user. Resume only when installation is confirmed; never reinstall on every run.

## 2. Generate the sample

**Input:** Chosen brand, approved script/shot list, authorized reference assets, requested model and settings, and budget ceiling.

**Vendor:** [Higgsfield’s official agent integration](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent). Discover the live tools, model availability, credit estimate and any signup requirement. Use rights-cleared assets. Don’t represent a spec sample as commissioned or approved by the brand.

Show shot list, model, duration, format, audio and maximum total credits including any planned retries/upscales. Wait for explicit approval before spending. A request to revise a script is not approval to render. Don’t switch models or exceed the cap. If the approved model or settings aren’t supported, report the blocker and stop.

**Output:** Job reference and state, approved shot list, actual generated assets once complete, and observed credits if available. Don’t call a queued job a clip; verify playback before handing it to editing.
