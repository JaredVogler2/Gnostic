# Repository instructions for coding agents

Apply the user's actual assignment. A review or prompt edit does not start a production run. For a game build, follow [START_HERE.md](START_HERE.md) and the [ordered prompts](prompts/README.md) through completion. All paths in a prompt are relative to the repository root.

## Keep these commitments

- Ship one original game called **A Kingdom of One**. The Sun Has Hinges, A Kingdom of One and Daughter of No King must each be fun on their own and causally necessary. Preserve the authored names and law keys in [the campaign](design/CAMPAIGN.md). The player inhabits one perspective at a time. Give Mara and Norea their own choices.
- Serve static files over HTTPS. The entire journey works in mobile Safari in a normal tab, portrait first and landscape equally playable. Use a tap or a single hold and release, with a timing-free alternative. Keep the second hand, keyboard, sound, fullscreen, installation and camera steering optional. Design to [TOUCH](design/TOUCH.md) from the first commit.
- Build real animated, spatial 3D. Use the [art brief](design/ART.md), [device contract](design/DEVICE.md) and [review protocol](design/REVIEW.md). Never use a screenshot, video, static backdrop with a pan, menu simulation or prototype geometry to pass a gameplay art gate. Create or license the work. Keep provenance. No copied assets, private biographical material or real employer data.
- Game logic lives locally. No LLM even as an optional fallback, no network AI, account, tracking, secret, backend, ads, payment, remote font, remote asset or CDN dependency. Fetch only first-party static files. Build tools may use normal package installation. Keep all ships, characters, sound, text, decoders and fonts in the build.
- Choose TypeScript, Vite, Three.js with WebGL2 and a fixed simulation step by default. Preserve equivalent existing tooling when proven. Keep state independent of rendering, audio, clock, device quality and storage. Reuse shared mechanisms and invest effort in individual performances. Protect built work and user changes. Never publish, push, incur costs or touch external projects without an explicit request.
- Follow [CROWNS](design/CROWNS.md) for quantities, [ASCENT](design/ASCENT.md) for spatial rules and [CAMPAIGN](design/CAMPAIGN.md) for cross-role history. If a detail conflicts, reproduce the conflict, preserve the owner's requirements, correct the narrow inconsistency and write a regression case. Technical choices and target budgets can be refined with measured evidence. Do not redefine a failed acceptance test as success.
- Execute the checks you claim. Inspect moving gameplay and stills. Fix the worst issue, capture it again, then look for a different issue. Leave evidence in or referenced by the [ledger](PROGRESS.md). Missing hardware, rights or reviewer access means that check is pending. Continue the rest of the work. Do not invent testers, physical results, assets, licenses or quotations.

## Definition of done

The clean production build, offline replay, physical Safari playthrough, seven endings, two independent visual review passes, cold-player usability evidence and final regression report all agree on one build. A green kit check alone cannot establish that. Preserve the prompt pack and its tools beside the game.
