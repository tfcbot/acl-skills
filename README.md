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
