/**
 * Independent test oracle for design/CROWNS.md, seasons 1–8.
 * Keep this out of the game bundle. Compare a separate implementation against it.
 * Pairs use [Reed, Salt]. History contains one snapshot per turn, starting at index 0.
 */
import { pathToFileURL } from 'node:url';

const DEMAND = [[2, 1], [4, 1], [2, 3], [4, 2], [1, 2], [3, 3], [2, 4], [2, 2]];
const CATCH = { SS: [2, 2], SH: [0, 3], HS: [3, 0], HH: [1, 1] };
const SETTINGS = {
  scarcity: ['lean', 'plenty'],
  extraMinute: [false, true],
  station: ['born_station', 'chosen_station'],
  grain: ['sealed_grain', 'shared_grain'],
  verdict: ['return_blow', 'verify_signal'],
};
const BANK = ['Reed', 'Salt'];
const sum = ([r, s]) => r + s;
const response = flag => flag === 'S' ? 'afterShare' : 'afterHoard';
const updateTrust = (value, flag) => Math.max(-2, Math.min(2, value + (flag === 'S' ? 1 : -1)));

/** Pass all five settings above and an eight-letter string of human orders, e.g. PSSHPSSS. */
export function runCrown(options = {}) {
  for (const [name, choices] of Object.entries(SETTINGS)) {
    if (!choices.includes(options?.[name])) throw new RangeError('Invalid ' + name);
  }
  if (typeof options.orders !== 'string' || !/^[SHP]{8}$/.test(options.orders)) {
    throw new RangeError('Expected eight orders using S, H or P');
  }
  return simulate(options, true);
}

function simulate({ scarcity, extraMinute, station, grain, verdict, orders }, trace) {
  const stock = [1, 1], shortfalls = [0, 0], pledged = [false, false], trust = [0, 0];
  const taughtPolicy = { first: 'S', afterShare: 'S', afterHoard: 'H' };
  const taughtAt = { first: 1, afterShare: null, afterHoard: null };
  const history = [];
  let reserve = scarcity === 'lean' ? 2 : 5;
  let ledgerOpen = false, flagCorrected = false;
  let sealsKept = 0, sealsBroken = 0, reprisals = 0, forgiveness = 0;
  let reports = [null, null], originalFlag, priorTrust, opponent = '';
  const balance = () => sum(stock) + reserve + Number(pledged[0]) + Number(pledged[1]);
  const snapshot = () => ({
    stock: [...stock], shortfalls: [...shortfalls], trust: [...trust], pledged: [...pledged],
    reserve, ledgerOpen, flagCorrected, sealsKept, sealsBroken, reprisals, forgiveness,
    taughtPolicy: { ...taughtPolicy }, taughtAt: { ...taughtAt },
  });

  for (let season = 1; season <= 8; season++) {
    const human = season <= 4 ? 0 : 1;
    const order = orders[season - 1];
    if (order === 'P' && (!stock[human] || pledged[human] || season % 4 === 0)) {
      if (!trace) return null; // Census prunes only illegal orders.
      throw new RangeError('Illegal pledge in season ' + season);
    }
    const opening = balance();
    const harvest = [0, 0];
    const millDeposit = season === 5 && grain === 'shared_grain' ? 3 : 0;
    if (season === 2 && station === 'born_station') harvest[0] += 2;
    if (season === 4 && station === 'chosen_station') {
      harvest[0] += 2;
      harvest[1] += 1;
    }
    if (season === 5 && grain === 'sealed_grain') harvest[1] += 2;
    reserve += millDeposit;
    if (millDeposit) ledgerOpen = true;
    let verification = null;
    if (season === 6 && verdict === 'verify_signal') {
      verification = { sourceSeason: 5, delivered: reports[0], verified: originalFlag };
      flagCorrected = reports[0] !== originalFlag;
      reports[0] = originalFlag;
      trust[0] = updateTrust(priorTrust, originalFlag);
      ledgerOpen = true;
    }

    // Decide the opponent's order before using the human's current gate.
    const context = season === 1 || season === 5 ? 'first' : response(reports[0]);
    const other = human === 0
      ? (season === 3 || trust[1] < 0 ? 'H' : 'S')
      : taughtPolicy[context];
    opponent += other;
    const move = order === 'P' ? 'S' : order;
    if (human === 0) {
      taughtPolicy[context] = move;
      taughtAt[context] = season;
    }
    if (season !== 1 && season !== 5 && reports[human] === 'H') {
      if (move === 'H') reprisals++;
      else forgiveness++;
    }
    const gates = human === 0 ? [move, other] : [other, move];
    const fresh = CATCH[gates.join('')];
    const seized = season === 6 && verdict === 'return_blow' && fresh[0] > 0 ? 1 : 0;
    const escrowPaid = [0, 0];
    if (pledged[human]) {
      if (move === 'S') {
        sealsKept++;
        escrowPaid[human]++;
        harvest[human]++;
      } else {
        sealsBroken++;
        escrowPaid[1 - human]++;
      }
    }
    pledged[human] = order === 'P';
    if (pledged[human]) stock[human]--;
    stock[0] += fresh[0] - seized + harvest[0] + escrowPaid[0];
    stock[1] += fresh[1] + seized + harvest[1] + escrowPaid[1];

    const demand = DEMAND[season - 1];
    const fromStock = stock.map((available, i) => Math.min(available, demand[i]));
    const remaining = demand.map((need, i) => need - fromStock[i]);
    const fromReserve = [0, 0];
    const priority = season % 2 === 1 ? [0, 1] : [1, 0];
    while (reserve && sum(remaining)) {
      for (const i of priority) {
        if (!reserve || !remaining[i]) continue;
        reserve--;
        remaining[i]--;
        fromReserve[i]++;
      }
    }
    const received = [gates[1], gates[0]];
    if (season === 5) {
      originalFlag = received[0];
      priorTrust = trust[0];
      if (extraMinute) received[0] = originalFlag === 'S' ? 'H' : 'S';
    }
    for (const i of [0, 1]) {
      stock[i] -= fromStock[i];
      shortfalls[i] += remaining[i];
      trust[i] = updateTrust(trust[i], received[i]);
    }
    if (season === 8) ledgerOpen = true;
    const served = sum(fromStock) + sum(fromReserve);
    const produced = sum(fresh) + sum(harvest) + millDeposit;
    if (balance() !== opening + produced - served || Math.min(reserve, ...stock) < 0) {
      throw new Error('Conservation failure in season ' + season);
    }
    if (trace) history.push({
      season, player: BANK[human], order, opponent: other, gates,
      teachingSeason: human === 1 ? taughtAt[context] : null,
      observedBefore: [...reports], verification, reports: [...received],
      opening, produced, served, closing: balance(),
      fresh: [...fresh], harvest, millDeposit, seized, escrowPaid,
      demand: [...demand], fromStock, fromReserve, unmet: remaining,
      ...snapshot(),
    });
    reports = received;
  }
  return { ...snapshot(), season: 8, orders, opponent, history };
}

/** Exhaust the 32 worlds. Count each legal human order string once per world. */
export function census() {
  const inputs = Array.from({ length: 3 ** 8 }, (_, n) =>
    n.toString(3).padStart(8, '0').replace(/[012]/g, digit => 'SHP'[digit]));
  const worlds = Object.entries(SETTINGS).reduce((rows, [key, values]) =>
    rows.flatMap(row => values.map(value => ({ ...row, [key]: value }))), [{}]);
  const policies = new Set();
  let legal = 0, viableWorlds = 0;
  for (const world of worlds) {
    let viable = false;
    for (const orders of inputs) {
      const result = simulate({ ...world, orders }, false);
      if (!result) continue;
      legal++;
      policies.add(Object.values(result.taughtPolicy).join(''));
      if (sum(result.shortfalls) === 0) viable = true;
    }
    if (viable) viableWorlds++;
  }
  return { legal, policies: policies.size, viableWorlds, worlds: worlds.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(census(), null, 2));
}
