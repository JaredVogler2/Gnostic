# 07 · Implement the eight-season economy

After [06 · Finish the workshop and Mara’s experiment](06-maker.md) · [Build ledger](../PROGRESS.md) · [All prompts](README.md)

Read [agent instructions](../AGENTS.md) and [CROWNS](../design/CROWNS.md) · [CAMPAIGN](../design/CAMPAIGN.md). Inspect existing work and verify any current proof before editing.

## Implement

Build the production turn resolver independently from the written spec. Use the oracle only in tests outside the shipped dependency graph. Store quantities with household, mill, escrow and reserve provenance. Resolve simultaneous orders in the specified sequence. Log received signals separately from truth and apply corrections by restoring pre-observation trust. Make an illegal action produce an explanation and no mutation.

Add the three petitions as persistent decision points, the two sovereign policies and a view selector for each observer. Make pledge ambiguity impossible. Keep hunger and trust legible and separate. Wire the first trade to the world immediately.

## Try to break it

Compare each legal history against tools/crowns-oracle.mjs and cases.json. Enumerate all 209,952 candidate inputs across the 32 economic settings. Compare illegal pledges, per-turn accounts, conservation and final state. Confirm all learned policies and a hunger-free path per setting. Investigate the smallest discrepancy before changing a fixture.

## Evidence to keep

Production reducer, differential test command and totals, per-season trace for the corrected case, illegal pledge test and footage of one real bargain.

Update phase 07 in the ledger, reopen any affected checks and continue to [08 · Make the first reign worth playing](08-reed.md).
