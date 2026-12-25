# 02 · Give every consequence a source

After [01 · Make the sun move](01-first-light.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [CAMPAIGN](../design/CAMPAIGN.md) · [CROWNS](../design/CROWNS.md) · [DEVICE](../design/DEVICE.md). Inspect existing work and verify any current proof before editing.

## Implement

Implement the domain layer outside Three.js. Define versioned state, validated commands, stable event IDs, per-actor knowledge, seeded random streams, a branch header and append-only causes. Include a test-only scenario loader, canonical state comparison and bounded log inspection. Make one branch fork from a committed parent, replay it and restore its safe checkpoint. Use atomic local saves now, extend failure handling in phase 20.

Connect the three shutter toggles, sent pattern, blackout, Mara's independent answer and a provisional bridge decision. Persist choices, never frame interpolation. Give a render adapter an immutable scene description and events for sound. Prove separation by replaying headlessly with no DOM. Include a documented state migration fixture now.

## Try to break it

Run equivalent commands at 30, 60, 120 and irregular presentation cadence. Expect identical domain snapshots and original signal after reload. Reject a duplicate commit, missing cause, invalid mask and foreign-branch event. Change decorative randomness and prove political state remains unchanged.

## Evidence to keep

Domain API and schema, trace printer, seed fixture, branch/replay tests, actual restored opening and an older-save sample.

Update phase 02 in the ledger, reopen any affected checks and continue to [03 · Play the wrong flag across all three roles](03-first-tide.md).
