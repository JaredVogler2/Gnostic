# 20 · Make progress survive a phone’s day

After [19 · Give light a recognizable sound and silence](19-sound.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [DEVICE](../design/DEVICE.md) · [TOUCH](../design/TOUCH.md) · [CAMPAIGN](../design/CAMPAIGN.md). Inspect existing work and verify any current proof before editing.

## Implement

Finish persistence, branch-aware recovery, local export and safe import. Build a versioned static manifest and optional offline retention after a normal first visit. Implement atomic updates, protected prior saves, cache validation and safe cleanup. Keep game content out of the worker's code and avoid unnecessary data use. Validate the same bundle at root and under a nested path with no remote calls.

Turn every interruption into a test. Close the tab during a pledge, visit the background during a jump, reload between witness and restitution, rotate as the final key turns. Restore committed work exactly once. Add plain language guidance for device-only saves, storage failure and changing origin.

## Try to break it

Test quota errors, denial, corrupted latest entry, an older fixture, an unsupported future save, two open tabs, dropped chunks, GPU context loss, stale worker and interrupted cache install. After full caching disconnect, cold reload and finish all roles. Confirm no remote asset/service, background processing or secret.

## Evidence to keep

Save migration and fault-injection tests, recovery screen examples, bundle manifest, network log with host comparison and offline replay proof.

Update phase 20 in the ledger, reopen any affected checks and continue to [21 · Meet the frame budget without losing the image](21-performance.md).
