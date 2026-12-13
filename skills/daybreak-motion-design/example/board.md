# DAYBREAK · Flight over the estuary

## One sentence

Make a three-second sunrise intro for Daybreak.

## Design brief

Introduce DAYBREAK with a flying heron. Its folded wings open over a river as the light rises and the name settles into place. Deliver a three-second, silent 3840 × 2160 logo reveal at 30 frames per second. Keep the heron legible at phone size throughout.

## Brand kit

The supplied logo.svg contains the original DAYBREAK outlines. The dark teal is `#092F36`, the jade is `#14766E`, the terracotta is `#DB502A` and the brass is `#EBC16F`. Preserve the long bill, S-shaped neck, layered feathers, engraved ripples and wide lettering. The example includes its own vector artwork and requires no remote assets.

## Numbered storyboard

| Panel | Time | Artwork and movement |
| --- | --- | --- |
| 01 | 0.00 s | A heron glides low over the water. Both wings are folded and a small sun follows behind. |
| 02 | 0.47 s | The rear wing opens upward. The breast rises clear of the water. |
| 03 | 0.87 s | The broad foreground wing fans outward. Both sets of feathers catch the light. |
| 04 | 1.70 s | The terracotta disc rises behind the bird and the reflections extend across the water. |
| 05 | 2.80 s | The eight letters of DAYBREAK have settled beneath the river. Hold to 3.00 seconds. |

## Approval and output

After the storyboard is approved, code the scene. The completed example is in `daybreak.html`. Open it locally and click the artwork to replay. To render the approved example, run this from the motion-design directory after checking the prerequisites in SKILL.md and confirming the output name is unused.

```sh
node render.cjs --size uhd --seconds 3 --fps 30 --out daybreak.mp4
```

The renderer expects local Chrome or Chromium, Node.js 20 or later, playwright-core, FFmpeg with libx264, and ffprobe.
