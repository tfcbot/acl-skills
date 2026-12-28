# AI Creative Lab skills

Original, self-contained skills from AI Creative Lab. Each skill has its own directory. Only install the skill you want, after reviewing its instructions and any optional dependencies.

| Skill | What it does |
|---|---|
| [Logo Motion Design](skills/daybreak-motion-design/SKILL.md) | Turn an idea into a brief and an approved storyboard, then build a local motion graphic. Includes the original DAYBREAK example and optional local renderer. |
| [Last Time](skills/last-time/SKILL.md) | Rewrite a hypothetical customer interview question as a neutral question about a specific past action. |

## Install one skill for a Claude Code project

Copy the selected folder to your trusted project's `.claude/skills/` directory. Name the installed Logo Motion Design folder `motion-design` to invoke it as `/motion-design`; use `last-time` for `/last-time`. Keep all skill files together, which references its sibling renderer and examples. Read the [Claude Code skills guide](https://code.claude.com/docs/en/skills) if the commands do not appear.

The DAYBREAK sample can be previewed by opening `example/daybreak.html` locally in a browser. MP4 rendering is optional and needs Node.js 20+, Playwright Core, Chrome or Chromium, and FFmpeg with libx264 and ffprobe. Use your own authorized brand assets for production. Last Time needs no external tools, network calls or data upload.

Source for Last Time's interview principle: [Y Combinator, How to Talk to Users, 08:16](https://www.youtube.com/watch?v=MT4Ig2uqjTc&t=496s). The skill's implementation and example are original.

## Animated storytelling

- [Manga to Video](skills/manga-to-video/SKILL.md) — Color one panel, animate it and plan a complete sequence with an installable skill.
- [45-second fantasy short](prompts/kling-45-seconds.md) — Turn your own opening image into a timed story about a reflection and a lantern.
- [Three-shot fantasy duel](prompts/duel-three-shots.md) — Carry one direction of movement across three magical cuts.
- [One-image motion prompt](prompts/blade-one-image.md) — Animate a fictional hero and take the approved draft to a final clip.

## Pitch AI video ads to brands

Follow Step 1 in the [end-to-end skill](skills/acl-pitch-ai-video-ads/SKILL.md) to install all six skills, or install just one from the list below. To review this draft before merge, replace `tfcbot/acl-skills` in the command with the absolute path to your local draft checkout. Run it from your test project.

- [Find brands](skills/acl-find-brands/SKILL.md) by product, country and estimated Shopify revenue. Check the selected store’s ads when relevant.
- [Draft ad concepts and pitches](skills/acl-draft-ad-pitches/SKILL.md) from verified observations, with optional business contact research.
- [Generate a sample](skills/acl-generate-ad-sample/SKILL.md) from one approved script.
- [Edit and share](skills/acl-edit-share-ad/SKILL.md) a reviewed version with approved access.
- [Review and send pitches](skills/acl-review-send-pitches/SKILL.md) to the exact recipients you approve.

**Quick start** — “Use `acl-pitch-ai-video-ads`. Find up to five US Shopify brands selling running socks with at least $10,000 in estimated monthly revenue. Use one search. Draft a pitch for the strongest match and stop for review.”

Use your own connected accounts for the stages you run. Search coverage and plan limits can reduce the shortlist. Revenue is estimated. You can also start with a product page and facts you supply. Installation alone never authorizes a charge, render, share link, pitch send or client delivery.
