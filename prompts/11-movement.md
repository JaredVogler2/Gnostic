# 11 · Make releasing a power feel extraordinary

After [10 · Make the player’s laws become architecture](10-laws.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [ASCENT](../design/ASCENT.md) · [TOUCH](../design/TOUCH.md) · [ART](../design/ART.md). Inspect existing work and verify any current proof before editing.

## Implement

Build Norea's production controller. Use a capsule, stable collision geometry, authored 3D paths, explicit take/engage/shed/recover states, moving-platform velocity, continuous tests for narrow surfaces, foot contacts, an automated anticipatory camera and full-body recovery. Prototype the Arrow arc and the shield impulse. Tune a satisfying anticipation, a clear instant of freedom and weight on the landing. Avoid a camera that follows every bob.

Give every room a reusable timeline containing safe sill, named poses, source of force, cue onset, collision geometry and recovery. Let untimed play advance through the same timeline. Find passing intervals by sweeping release ticks through production collisions. Never turn success into an arbitrary button timer.

## Try to break it

Measure reachability for both trajectories, with and without inherited velocity. Sweep failures at both ends of the passing interval. Verify the cue precedes the valid release, a full hold fails once without repeat until a fresh press, no offscreen landing or forced blind flight, input-rate independence, fair retry after interruption and no extra political event.

## Evidence to keep

Controller, room contracts, sweep command, timing plot, paired assisted/direct runs and slow motion showing plant, release and landing.

Update phase 11 in the ledger, reopen any affected checks and continue to [12 · Climb Chronos and Moirai](12-time-and-course.md).
