# A build has to survive a second look

Use the same production bundle the player will open. Every phase has a local gate. Missing a physical phone or a person for a playtest should leave the corresponding evidence open and let the rest of the build advance. Never substitute a screenshot from a different build for current evidence.

## The routine at every gate

1. Play a normal path and a path designed to break it. Use the controls a player has. Keep diagnostic views out of the release experience. Run the relevant unit, replay, input, accessibility and browser tests. Compare the world, event history and UI.
2. Capture from reproducible saves with the exact build ID, seed, branch, command sequence, quality, viewport, camera, power state and device. Save a moving sequence and representative stills for visible work. Keep a small index with the reproduction command. Get permission before recording a person or sharing media. Keep private data out of the public repository.
3. Choose the most damaging problem from the evidence. Write what the player saw, why it happened, the change and the regression test. Repair it and repeat the same capture. If a gate truly shows no defect, include the adverse condition tried and its result. No invented findings.
4. Revisit earlier dependencies. A new bloom pass can hide a lamp. A save migration can reset a witness. Any invalidated check reopens. A completed prompt means the evidence holds, not merely that code exists.

## Visual and motion review

Use the eight shots in [ART](ART.md) and add one moving clip per heaven, the starting and final gestures, the reversal and a handheld-scale full run. Keep a reproducible camera path and active UI. Check normal speed, quarter speed, frame-by-frame at contact or release, grayscale, actual handset size, and 200% crops. Review both orientations, both quality tiers and reduced motion. Include the baseline after heat soak. Record the shelf or other landing in the same frame as the critical cue.

Score each shot independently on staging/readability, original art direction, lighting/materials, acting/contact, motion stability and touch clarity. Use 1 for a missing or broken feature, 2 for distracting faults, 3 for a competent prototype, 4 for a polished shipping scene, 5 for exceptional work with a cited visible reason. Require every dimension at least 4, no obscured choice or landing, no placeholders, no camera clipping, no unsupported license. Name the precise weakness behind every score. Reject averages that hide one failed dimension.

- **First review.** Compare to the chosen real-material references and intended emotional beat. Identify the weakest elements of each sequence and rank the three most damaging defects across the game. Rework at asset, camera, light, performance or animation level. Recapture from the same inputs. Show what improved and what got slower.
- **Second review.** Start a fresh session or use an independent reviewer. Withhold explanations and the first scores. Judge motion first, include transitions, ugly lighting angles, extreme aspect ratios, interrupted play and the weakest quality setting. Recheck the prior repairs only after recording the new verdict. Repair again and recapture. Repeat a failed gate until it passes. Keep the two reports distinct even if one agent does both.

## Release evidence paths

Produce the following Markdown indexes during the build. Each must identify its build, how the evidence was obtained, clear pass/fail findings and paths to the raw proof. Store compact public-safe artifacts or exact local reproduction instructions. Use a shared release build ID computed from shipped files, independent of report edits. Set each index's first two lines exactly to `Build: <id>` and `Verdict: pass` only on real success. Use `Verdict: pending` or `Verdict: fail` otherwise. No stub entries before you have work to record.

| File under evidence/ | Minimum content |
| --- | --- |
| campaign.md | Two continuous start-to-credit routes, one direct and one untimed. All endings from legal history, all 42 room variants in both control modes, eight seasons, 128 law sets, replay equivalence and causal counterexamples. |
| phone.md | [Device contract](DEVICE.md) measurements on both physical targets, raw times, memory estimates, cold and warm load, browser interruption, long play, restoration, offline, mirror and rotation. Separate emulated results. |
| players.md | Observe at least three consenting first-time players with no coaching on a phone, including left- and right-thumb use. Record anonymous device, time, retries, missed cues and unsolicited interpretation. All should send the first signal, make one deal and complete an unaided introductory crossing or independently find assist. At least two must recognize the inherited opponent and explain a law's origin. Repair confusion, then retest with fresh eyes. No external outreach without authorization. |
| visual-a.md | Matched initial and improved shots, scores, defects, experiments and performance deltas. |
| visual-b.md | Independent second inspection, worst conditions, new findings, fixes and rechecked motion. |
| release.md | Clean build instructions, tested mobile range, package size and credits, offline network audit, prior-save migration, proof inventory, known issues, resolved and outstanding defects. |

If a change modifies the shipped bundle, recheck affected evidence on the final build. Preserve historical media and report the new run honestly. The evidence files are an index. The automated checker cannot verify a frame, a human opinion, a device identity or actual quality.

## Automatic reasons to withhold release

A broken progression path, inaccessible essential control, silent progress loss, unbounded resource growth, inability to play muted, unexplained external request, uncaptured licensing, untested physical target, false causal story, endless input lock, major art defect or unfinished encounter prevents claiming readiness. Prioritize reproducing the first real failure over polishing copy. Missing evidence does not prevent a useful review build. Keep publishing separate from implementation.
