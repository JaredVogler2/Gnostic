# 21 · Meet the frame budget without losing the image

After [20 · Make progress survive a phone’s day](20-recovery.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [DEVICE](../design/DEVICE.md) · [ART](../design/ART.md) · [REVIEW](../design/REVIEW.md). Inspect existing work and verify any current proof before editing.

## Implement

Profile the production build with the worst visual states of each role. Reproduce camera moves from the art book. Instrument hot CPU work, render submissions, shader first use, transfer, estimated texture and target bytes, audio, asset peaks, input latency and pacing. Establish a baseline with raw runs. Identify the costliest cause through controlled changes before optimizing.

Tune geometry LOD, batching, compression, disposal, selective lighting, asynchronous loading and adaptive quality. Protect hero silhouettes, material character, readable timing and immediate touch response. When a change saves time compare the same shot in motion. Revert savings that break readability.

## Try to break it

Use the cold, warm, heat, Low Power, repeated transition and active sampling protocol in DEVICE. Check dynamic quality is stable, a lowered tier changes no simulation results, no accidental huge viewport buffer appears on rotation, and ten switches converge. Label automation and target hardware separately.

## Evidence to keep

Begin evidence/phone.md with measured before/after data, device details, transition peaks, matching media and any pending hardware. Report blocking load and background bytes at every chapter boundary. Verify final build again after fixes.

Update phase 21 in the ledger, reopen any affected checks and continue to [22 · Try to break the story with one finger](22-adversarial.md).
