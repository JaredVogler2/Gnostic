# 24 · Challenge the finished build from a fresh checkout

After [23 · Interrogate the prettiest shot and the weakest one](23-second-look.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [REVIEW](../design/REVIEW.md) · [DEVICE](../design/DEVICE.md) · [CAMPAIGN](../design/CAMPAIGN.md) · [TOUCH](../design/TOUCH.md). Inspect existing work and verify any current proof before editing.

## Implement

Rebuild from the lockfile in a clean temporary checkout including the candidate changes, without deleting the active workspace. Use a new browser profile. Run the game tests, oracle comparison, legal route checks, browser journey and offline installation. Verify public-safe credits and size, local decoders, no private data, runtime network policy, previous-save migration and branch integrity. Ensure development skips, diagnostic overlays, benchmark assets and the oracle stay out of shipped code.

Give the same candidate to a final reviewer or start a fresh skeptical session. Attempt to disprove the claims in the evidence. Repair failures and rerun affected tests on the precise shipped bundle. Write a concise player-facing README with local start, controls, browser support and save safety. Keep the prompt index discoverable. Include a review handoff without deploying.

## Try to break it

Reconcile all six evidence records to a single actual build ID. Check node --test tools/*.test.mjs, node tools/program.mjs --check and the game's production suite. Mark this phase done only once actual independent gates pass, then run node tools/program.mjs --release. If a dependency remains unavailable, leave a waiting entry, provide the runnable candidate and list the exact missing proof.

## Evidence to keep

evidence/release.md, final issue disposition, links to current evidence, build identifier, launch and recovery instructions, truthful test results and exact next action.

Return the result with the build, verification and any outstanding limitations. Do not conflate a completed prompt series with a tested release.
