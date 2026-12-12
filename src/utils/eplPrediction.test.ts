import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

interface EplModelExports {
  eplClubKey: (raw: string) => string;
  eplParsePct: (v: unknown) => number;
  eplCreateLiveStore: () => Record<string, any>;
  eplIngestLivePayload: (payload: Record<string, any>, store: Record<string, any>) => boolean;
  eplComputeTeamFormScore: (stat: Record<string, any> | null, fallbackCode: string) => number;
  eplPredictMatch: (
    teamA: string,
    teamB: string,
    ctx: { pctA?: number; pctDraw?: number; pctB?: number } | null,
    liveStore: Record<string, any>,
  ) => {
    result: 'a' | 'draw' | 'b';
    goal: 'over' | 'under';
    motm: string[];
    pct: string;
    formDiff: number;
    consensusBonus: number;
    combined: number;
    expGoals: number | null;
    src: string;
    note: string;
  } | null;
}

function loadUserscriptEplModel(): EplModelExports {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const content = fs.readFileSync(scriptPath, 'utf8');
  const startMarker = '/* __FCO_EPL_MODEL_START__ */';
  const endMarker = '/* __FCO_EPL_MODEL_END__ */';
  const s = content.indexOf(startMarker);
  const e = content.indexOf(endMarker);
  assert.ok(s >= 0 && e > s, 'Userscript must contain __FCO_EPL_MODEL_START__/__FCO_EPL_MODEL_END__ markers');
  const block = content.slice(s + startMarker.length, e);
  const factory = new Function(
    `
    const EPL_LIVE = null;
    const EPL_EXPERT = { totw: ['Bukayo Saka', 'Erling Haaland', 'Bryan Mbeumo'] };
    ${block}
    return {
      eplClubKey,
      eplParsePct,
      eplCreateLiveStore,
      eplIngestLivePayload,
      eplComputeTeamFormScore,
      eplPredictMatch,
    };
  `,
  );
  return factory() as EplModelExports;
}

// Real 2026/27 Premier League standings snapshot matching the exact epl.fconline.garena.vn/api/user/get schema
const REAL_EPL_2627_PAYLOAD = {
  total_goal: 2.5,
  round: { round_id: 13 },
  teams: [
    { position: 1, name: 'Arsenal', code: 'ARS', played: 12, won: 9, draw: 2, lost: 1, goals_for: 22, goals_against: 12, points: 29 },
    { position: 2, name: 'Manchester City', code: 'MCI', played: 12, won: 7, draw: 2, lost: 3, goals_for: 24, goals_against: 16, points: 23 },
    { position: 3, name: 'Brighton & Hove Albion', code: 'BHA', played: 12, won: 6, draw: 4, lost: 2, goals_for: 27, goals_against: 11, points: 22 },
    { position: 4, name: 'Liverpool', code: 'LIV', played: 12, won: 6, draw: 4, lost: 2, goals_for: 21, goals_against: 13, points: 22 },
    { position: 5, name: 'Bournemouth', code: 'BOU', played: 12, won: 6, draw: 3, lost: 3, goals_for: 20, goals_against: 15, points: 21 },
    { position: 6, name: 'Brentford', code: 'BRE', played: 12, won: 6, draw: 2, lost: 4, goals_for: 28, goals_against: 15, points: 20 },
    { position: 7, name: 'Leeds United', code: 'LEE', played: 12, won: 6, draw: 2, lost: 4, goals_for: 23, goals_against: 15, points: 20 },
    { position: 8, name: 'Tottenham Hotspur', code: 'TOT', played: 12, won: 5, draw: 3, lost: 4, goals_for: 19, goals_against: 16, points: 18 },
    { position: 9, name: 'Hull City', code: 'HUL', played: 12, won: 5, draw: 2, lost: 5, goals_for: 18, goals_against: 15, points: 17 },
    { position: 10, name: 'Everton', code: 'EVE', played: 12, won: 5, draw: 2, lost: 5, goals_for: 14, goals_against: 16, points: 17 },
    { position: 11, name: 'Chelsea', code: 'CHE', played: 12, won: 4, draw: 4, lost: 4, goals_for: 17, goals_against: 18, points: 16 },
    { position: 12, name: 'Newcastle United', code: 'NEW', played: 12, won: 4, draw: 4, lost: 4, goals_for: 16, goals_against: 18, points: 16 },
    { position: 13, name: 'Aston Villa', code: 'AVL', played: 12, won: 4, draw: 3, lost: 5, goals_for: 14, goals_against: 17, points: 15 },
    { position: 14, name: 'Nottingham Forest', code: 'NOT', played: 12, won: 3, draw: 3, lost: 6, goals_for: 12, goals_against: 17, points: 12 },
    { position: 15, name: 'Ipswich Town', code: 'IPS', played: 12, won: 3, draw: 3, lost: 6, goals_for: 13, goals_against: 20, points: 12 },
    { position: 16, name: 'Coventry City', code: 'COV', played: 12, won: 3, draw: 3, lost: 6, goals_for: 11, goals_against: 22, points: 12 },
    { position: 17, name: 'Fulham', code: 'FUL', played: 12, won: 3, draw: 2, lost: 7, goals_for: 13, goals_against: 16, points: 11 },
    { position: 18, name: 'Sunderland', code: 'SUN', played: 12, won: 2, draw: 3, lost: 7, goals_for: 10, goals_against: 21, points: 9 },
    { position: 19, name: 'Manchester United', code: 'MUN', played: 12, won: 2, draw: 2, lost: 8, goals_for: 11, goals_against: 24, points: 8 },
    { position: 20, name: 'Crystal Palace', code: 'CRY', played: 12, won: 1, draw: 4, lost: 7, goals_for: 9, goals_against: 25, points: 7 },
  ],
  matches: [
    {
      round_id: 12,
      team_1: 'Manchester United',
      team_2: 'Brentford',
      result: '0-4',
      win_rate: '73%',
      draw_rate: '6%',
      lose_rate: '21%',
    },
    {
      round_id: 13,
      team_1: 'Crystal Palace',
      team_2: 'Hull City',
      result: '',
      win_rate: '82%',
      draw_rate: '6%',
      lose_rate: '12%',
    },
    {
      round_id: 13,
      team_1: 'Fulham',
      team_2: 'Bournemouth',
      result: '',
      win_rate: '70%',
      draw_rate: '8%',
      lose_rate: '22%',
    },
    {
      round_id: 13,
      team_1: 'Newcastle United',
      team_2: 'Manchester United',
      result: '',
      win_rate: '74%',
      draw_rate: '7%',
      lose_rate: '19%',
    },
    {
      round_id: 13,
      team_1: 'Brentford',
      team_2: 'Arsenal',
      result: '',
      win_rate: '2%',
      draw_rate: '2%',
      lose_rate: '96%',
    },
    {
      round_id: 13,
      team_1: 'Coventry City',
      team_2: 'Ipswich Town',
      result: '',
      win_rate: '8%',
      draw_rate: '4%',
      lose_rate: '88%',
    },
  ],
};

test('EPL v2.1.8 real-form + capped-consensus model beats MU fan-bias trap on MUN vs BRE', () => {
  const model = loadUserscriptEplModel();
  const store = model.eplCreateLiveStore();
  assert.equal(model.eplIngestLivePayload(REAL_EPL_2627_PAYLOAD, store), true);

  // MUN (#19, 8pts, GD -13) vs BRE (#6, 20pts, GD +13) even with 73% MU crowd bias
  const munBre = model.eplPredictMatch(
    'Manchester United',
    'Brentford',
    { pctA: 73, pctDraw: 6, pctB: 21 },
    store,
  );
  assert.ok(munBre);
  assert.equal(munBre.result, 'b', 'Real form must pick Brentford (#6) over Man United (#19) despite 73% MU crowd bias');
  assert.equal(munBre.goal, 'over', 'Expected goals (~3.25) should pick Tài (over 2.5)');
  assert.equal(munBre.motm[0], 'Bryan Mbeumo', 'Winning club (Brentford) star must lead MOTM list');
  assert.ok(munBre.formDiff < -50, 'Form gap should strongly favor Brentford');
  assert.ok(munBre.consensusBonus <= 28, 'Consensus bonus must be capped so crowd cannot override huge form gap');
});

test('EPL v2.1.8 beats crowd traps (CRY vs HUL, FUL vs BOU) and respects consensus on close matches (COV vs IPS)', () => {
  const model = loadUserscriptEplModel();
  const store = model.eplCreateLiveStore();
  model.eplIngestLivePayload(REAL_EPL_2627_PAYLOAD, store);

  // CRY (#20) vs HUL (#9) — 82% CRY crowd trap -> real form picks HUL
  const cryHul = model.eplPredictMatch('Crystal Palace', 'Hull City', null, store);
  assert.ok(cryHul);
  assert.equal(cryHul.result, 'b');

  // FUL (#17) vs BOU (#5) — 70% FUL crowd trap -> real form picks BOU
  const fulBou = model.eplPredictMatch('Fulham', 'Bournemouth', null, store);
  assert.ok(fulBou);
  assert.equal(fulBou.result, 'b');

  // NEW (#12) vs MUN (#19) — form + 74% consensus both back NEW
  const newMun = model.eplPredictMatch('Newcastle United', 'Manchester United', null, store);
  assert.ok(newMun);
  assert.equal(newMun.result, 'a');

  // BRE (#6) vs ARS (#1) — leader Arsenal + 96% consensus picks ARS
  const breArs = model.eplPredictMatch('Brentford', 'Arsenal', null, store);
  assert.ok(breArs);
  assert.equal(breArs.result, 'b');

  // COV (#16, 12đ) vs IPS (#15, 12đ) — near-even real form, 88% consensus cleanly breaks tie to IPS
  const covIps = model.eplPredictMatch('Coventry City', 'Ipswich Town', null, store);
  assert.ok(covIps);
  assert.equal(covIps.result, 'b');
});

test('EPL v2.1.8 dynamically derives live Big 6 and live Champion from standings', () => {
  const model = loadUserscriptEplModel();
  const store = model.eplCreateLiveStore();
  model.eplIngestLivePayload(REAL_EPL_2627_PAYLOAD, store);

  assert.equal(store.liveChamp[0], 'Arsenal');
  assert.deepEqual(store.liveBig6.slice(0, 6), [
    'Arsenal',
    'Manchester City',
    'Brighton & Hove Albion',
    'Liverpool',
    'Bournemouth',
    'Brentford',
  ]);
});
