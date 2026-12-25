# 04 · Remove every unnecessary gesture

After [03 · Play the wrong flag across all three roles](03-first-tide.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [TOUCH](../design/TOUCH.md) · [ASCENT](../design/ASCENT.md) · [DEVICE](../design/DEVICE.md). Inspect existing work and verify any current proof before editing.

## Implement

Implement the input state machine, accessible controls and viewport geometry from TOUCH. Route DOM and scene hits through one owner. Keep the scene touch layer separate from native choices. Make the broad lower surface usable with either hand. Implement pose-stepping assist for Polemos with real physics, switch modes at a sill, and return safely from a browser interruption. Add automated safe-rectangle and thumb-mask tests for scene anchors.

Walk through First Tide on mute. Delete every control without a demonstrated need. Make mistakes reversible before sealing. Teach each gesture once, then offer private rehearsal. Support dynamic type, reduced motion, high contrast, focus navigation and paused reading.

## Try to break it

Assert one action per touch and zero on cancellation. Exercise late capture loss after release, extra finger, leaving the surface, tap-through during scene change, browser-bar resize, safe areas, 200% reading text, all six threshold probes and rotation while engaged. Verify the destination, cue and echoed feedback do not sit beneath either thumb.

## Evidence to keep

Input and geometry tests, gesture event samples, screenshots with and without debug masks, direct and untimed equivalent states. Log unobserved Safari behavior.

Update phase 04 in the ledger, reopen any affected checks and continue to [05 · Prove the visual ceiling before multiplying scenes](05-hero-benchmark.md).
