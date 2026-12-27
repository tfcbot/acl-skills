---
name: acl-edit-share-ad
description: Use when approved footage is ready to edit and review for a prospect pitch.
disable-model-invocation: true
---

# Edit the approved sample in VidJutsu and prepare an authorized share link.

**Input:** Approved footage, project or new sample name, edits, format, authorized audience, and spend cap.

**Vendor:** VidJutsu via the user's connected tools or official project API. Use [VidJutsu](https://app.vidjutsu.ai/) for account setup if required. Discover the actual available capabilities; do not invent an endpoint or render with another editor when blocked. Keep the source footage intact.

Summarize the edits and price. Require explicit payment/spend approval before the first edit starts; no free editing compute, implicit top-ups, or additional spend without approval. Verify the exported sample plays, matches the requested format and version, and contains no unintended watermark, graphic, or missing audio. Get approval for intended link access before generating a share link. Check what the link exposes and verify it opens for the intended audience; don’t send it to prospects from this skill.

**Output:** Reviewed project/version, verified client view link or exact access blocker, and actual cost/status if available.
