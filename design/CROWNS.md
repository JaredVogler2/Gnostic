# Two crowns, one winter

A lantern dips under the bridge at dusk. Reed's boats fly one color, Salt's another. After four seasons the camera follows one sack through a sluice and comes up on the other bank. The player sees a familiar hand, now across the bargaining table, make a gesture they taught it.

## What a turn feels like

Control Reed on the west bank for seasons 1–4, then Salt on the east bank for 5–8. Carry all accounts across succession. Turn the camera, keep the landmarks stable. A split in the lighthouse glass always points west. On the first playable view from Salt, let the player recognize a house that went cold under their last policy. If neither side went hungry, show two children drawing water together instead.

Each turn, show the household need, sacks in hand and last received flag. Give each a distinct silhouette and plain text. Tap the bell to inspect an uncertainty or the next need without committing. Show both possible neighbor responses with local outcomes before confirmation. Where reserve access is unknown, show meals at risk. Never promise aid a speaker cannot see. Route a tap on a boat to a decision with up to three labeled actions, preview, confirm or back. Simultaneously open both sluices. Show sacks moving, a household response and one short causal explanation. Allow instant settlement with identical information. Avoid menus nested inside an active choice.

At seasons 2, 5 and 6 put a separate two-way petition ahead of the ordinary move. Give each petitioner a reason, eligibility and precise economic consequences. Persist the ruling before opening the ordinary move. Resuming, tapping twice or turning the device must never charge a second time.

## Deterministic economy

All pairs below are ordered Reed, Salt. Use integer sacks. Start at season 1 with `stock=[1,1]`, `trust=[0,0]`, `shortfalls=[0,0]`, `pledged=[false,false]`. The Creator's `scarcity` sets the shared `reserve` to 2 for `lean` or 5 for `plenty`. Start `ledgerOpen` and `flagCorrected` false and all counters zero. Both banks see the same seal on emergency sacks. Initially only the keeper sees their common source. The underlying event log records the truth independently of what can be viewed.

| Season | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Reed demand | 2 | 4 | 2 | 4 | 1 | 3 | 2 | 2 |
| Salt demand | 1 | 1 | 3 | 2 | 2 | 3 | 4 | 2 |

**Orders.** Share (S) opens the gate. Hoard (H) diverts the flow. Pledge (P) plays S now and puts one existing sack in sealed escrow as a promise to share next season. Offer P only with one free sack at the opening of the season, no outstanding pledge and a further season in this reign. The seal belongs to local households. Only the gate signal crosses the water. Explain why P is unavailable.

| Reed / Salt | SS | SH | HS | HH |
| --- | --- | --- | --- | --- |
| Fresh catch | 2,2 | 0,3 | 3,0 | 1,1 |
| Unharvested potential | 0 | 1 | 1 | 2 |

A separate skippable practice at the shrine can use just these payoffs. Four rounds, both need seven, no petition, escrow, carryover or withdrawals. Keep practice outside the campaign ledger.

### Petitions

- **2 · Harbor service.** `born_station` keeps the skilled pilots and adds two Reed sacks this season. `chosen_station` opens training. Its first graduate brings two Reed sacks and one Salt sack in season 4. These are additional harvests. Demonstrate the intervening risk.
- **5 · Grain charter.** `sealed_grain` directs two freshly milled sacks to Salt this season. `shared_grain` opens both mills, adds three new sacks to the reserve and opens the ledger before the move. Explain the risk of helping the other bank first.
- **6 · Disputed colors.** A dock clerk challenges the timestamp of Reed’s reading of Salt’s season 5 flag. A late shutter may have inverted it. Salt knows what it sent. `return_blow` leaves the report in place and seizes one sack of Reed's season 6 catch for Salt if Reed caught any. `verify_signal` compares Mara's lighthouse timings with the launch log. Replace Reed's reading with the true flag and recompute its season 5 trust from the saved pre-update value. Set `flagCorrected` only on an actual change. Show Reed's now predictable reply before Salt orders and open the ledger. Even a correct flag can be authenticated. Compare the ruler’s reply under both readings. A correction may leave the move unchanged if both habits agree. Distinguish that outcome from authentication, a changed move, or an actual seizure. The price is foregoing seizure.

### Resolution in order

1. Apply the petition and any scheduled effects to pending quantities once. Lock both moves from pre-order observations. Set aside any new escrow from opening stock and mark that bank pledged for next season. Determine fresh catch, then seizure.
2. Settle a prior pledge. Sharing returns the sack and earns one extra sack from a crew that came back to work. Increment `sealsKept`. Hoarding sends the escrow to the other bank and increments `sealsBroken`. Clear only the old pledge. Deposit new harvests and catches.
3. Each bank uses its own stock up to demand. Meet remaining needs from the single reserve one sack per needy bank per pass, Reed first on odd seasons, Salt first on even. Stop when empty or fed. Add unmet amounts to cumulative `shortfalls`. Never borrow sacks or erase hunger later. Show a concrete cost such as a cold kitchen. Every route reaches succession and ascent.
4. Record orders and delivered reports separately. With `extraMinute=true` the lighthouse shutter is late and flips **only** Reed's reading of Salt's season 5 order, S to H or H to S. Otherwise the reading is accurate. For each observer add 1 to its trust on seeing S or subtract 1 on seeing H, clamped to [−2, 2]. Keep mistaken and corrected entries linked. No retroactive rewrites of meals.
5. Record exact source and destination of each transfer. For each season, closing stock plus reserve plus escrow equals opening totals plus actual fresh catches and bonus production minus meals served. Assert after replay and reload. Season 8 ends with Norea matching the two seal numbers and opening the ledger if still closed.

## The person across the table

Salt plays H in season 3 to feed the salt pans' stranded crew. Foreshadow the closure in season 2. In other first-reign turns Salt shares when its own trust is zero or higher, hoards otherwise.

Train `taughtPolicy` on Reed's four moves, counting P as S. Set `first` from season 1. For each of seasons 2–4, overwrite `afterShare` or `afterHoard` with that move according to the previous flag Reed received. Latest example wins. Unseen contexts default to S after S, H after H. Freeze at succession. Reed plays `first` in season 5 and the relevant response thereafter. Read only the delivered flag including any authorized correction. No access to Salt's uncommitted action. Link each response to its teaching season or explicitly label a default.

Across both reigns, on human turns except 1 and 5, a previous H report followed by H increments `reprisals`. A previous H followed by S or P increments `forgiveness`. Petition choices stay distinct. Show hunger by bank, surviving stores, trust and promises separately. A deliberate breach might feed a crew today. The other bank remembers.

## Regression fixtures

Use lean, extra minute, chosen station, shared grain and verification. Letters give human orders in time order.

- `PSSHPSSS` yields opponent `SSHSSSSS`. After 4 the stocks are [1,2], reserve 0, trust [2,1]. Policy in first/share/hoard order is S/S/H. After 5 the stocks are [2,1], reserve 3, Salt holds one sealed sack and Reed saw H. After 8 expect stocks [1,0], reserve 3, trust [2,2], shortfalls [0,0], two kept, zero broken, one reprisal, zero forgiveness, both flags `ledgerOpen` and `flagCorrected` true.
- Change only the verdict to `return_blow`. Reed hoards in 6, Salt seizes one, reserve ends at 2, forgiveness at 1 and correction stays false. Restore verification and switch off the extra minute. The first fixture's quantities return without a correction.
- `SSSSSSSS` misses one Reed meal in season 3. Plenty eliminates it. `PHSSPHSS` breaks two promises. `HHHHHHHH` ends with shortfalls [4,7] and still allows ascent. Enumerate all 3⁸ human order strings across 32 combinations of scarcity, light and petitions. Exclude illegal pledges. Expect 40,776 legal campaigns, all eight learned policies represented and at least one zero-shortfall route per combination. Count once per input, excluding practice, restitution and retries. This checks reachability. Test perceived difficulty separately.

## When Norea returns

Let the player revisit the first hungry household or the crew behind a kept promise. If there was neither hunger nor a kept seal, visit the season 1 baker who contributed to the bridge crew. Offer to commit one available reserve sack to repairs, fund them from the richer bank (Reed on ties) or publish the account and leave the stores alone. Disable unfunded repairs. Log restitution once as a separate expense. If all stores are empty, testimony still matters. Show who now holds the key and what remains unpaid. A return visit to the same branch replays testimony without deducting a second sack. Preserve the original eight seasons for comparison.
