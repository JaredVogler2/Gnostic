# A Kingdom of One

*You made the sun. Someone below has learned to signal back.*

An original, single-player 3D game for the iPhone browser. Build the world as its Maker, inherit both sides of a broken treaty, then climb through seven heavens as Norea. The rules you made in one life become the physical laws you must understand in another.

**This repository begins as an implementation program for coding agents.** No playable release is claimed. Start with the [single launch prompt](START_HERE.md). Give it to a coding agent in this checkout once, or use it to resume after a handoff.

| The experience | What the player does | What survives |
| --- | --- | --- |
| The Sun Has Hinges | Conduct light experiments with Mara, a keeper who has her own questions | Four laws and the first signal |
| A Kingdom of One | Govern Reed, then take Salt's side against the habits you taught Reed | A living opponent, three laws, debts and trust |
| Daughter of No King | Borrow each ruler's Name, then release it at the right moment | Seven witnesses who can challenge the Maker |

## Start here

- [Agent instructions](AGENTS.md) and [24 implementation prompts](prompts/README.md)
- [Campaign, choices and endings](design/CAMPAIGN.md) · [Two kingdoms](design/CROWNS.md) · [Seven heavens](design/ASCENT.md)
- [One-thumb controls](design/TOUCH.md) · [Art and shot direction](design/ART.md) · [Mobile rendering and saves](design/DEVICE.md) · [Review standard](design/REVIEW.md)
- [Build ledger](PROGRESS.md) · [Reference cases](design/cases.json) · [Review of this brief](BRIEF_REVIEW.md)

Run `node tools/program.mjs --check` to validate the handoff, `node --test tools/*.test.mjs` to exercise the checker and `node tools/program.mjs --next` for the first unfinished prompt. The tools need Node 22+ and no installed packages. The game itself is built by the agent.

One thumb, in a regular Safari tab, with either orientation supported. No accounts, paid calls, language models or external runtime dependencies. Aim for the visual impact of an exceptional console close-up within a real phone's frame and memory budgets. Show the result on target hardware before making performance claims.
