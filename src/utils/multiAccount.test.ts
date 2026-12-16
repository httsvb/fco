import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  formatAccountsForExport,
  maskPassword,
  mergeAccountLists,
  parseAccountsBulk,
} from './multiAccount';

interface ExtractedMultiAcc {
  parseAccountsBulk: (rawText: string) => Array<{ u: string; p: string; on: boolean }>;
  orchAccountSwitchDecision: (ctx: Record<string, unknown>) => { action: string; reason?: string };
  orchPreReadySwitchAction: (ctx: Record<string, unknown>) => { action: string; reason?: string };
}

function loadUserscriptMultiAccHelpers(): { raw: string; helpers: ExtractedMultiAcc } {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const raw = fs.readFileSync(scriptPath, 'utf8');
  const start = raw.indexOf('/* __FCO_MULTI_ACC_START__ */');
  const end = raw.indexOf('/* __FCO_MULTI_ACC_END__ */');
  assert.ok(start >= 0 && end > start, 'Missing __FCO_MULTI_ACC_START__ markers in userscript');
  const factory = new Function(
    `${raw.slice(start, end)}\nreturn { parseAccountsBulk, orchAccountSwitchDecision, orchPreReadySwitchAction };`,
  ) as () => ExtractedMultiAcc;
  return { raw, helpers: factory() };
}

test('parseAccountsBulk parses |, :, ;, tab, whitespace, ignores comments, and deduplicates case-insensitively', () => {
  const sample = [
    '# comment line',
    '// another comment',
    '  acc1|pass1  ',
    'acc2:pass:with:colon',
    'acc3\tpass3',
    'acc4;pass4',
    'acc5 pass5 with spaces',
    'ACC1|updatedPass1',
    'invalidlinewithoutpass',
    '',
  ].join('\n');

  const parsed = parseAccountsBulk(sample);
  assert.deepEqual(parsed, [
    { u: 'ACC1', p: 'updatedPass1', on: true },
    { u: 'acc2', p: 'pass:with:colon', on: true },
    { u: 'acc3', p: 'pass3', on: true },
    { u: 'acc4', p: 'pass4', on: true },
    { u: 'acc5', p: 'pass5 with spaces', on: true },
  ]);

  // Userscript embedded parseAccountsBulk must match Web Studio parser behavior
  const { helpers } = loadUserscriptMultiAccHelpers();
  assert.deepEqual(helpers.parseAccountsBulk(sample), parsed);
});

test('mergeAccountLists preserves order, updates password on duplicate username, and maskPassword/formatAccountsForExport work cleanly', () => {
  const merged = mergeAccountLists(
    [
      { u: 'playerA', p: 'old1', on: false },
      { u: 'playerB', p: 'pw2', on: true },
    ],
    [
      { u: 'PLAYERA', p: 'new1', on: true },
      { u: 'playerC', p: 'pw3', on: true },
    ],
  );

  assert.deepEqual(merged, [
    { u: 'PLAYERA', p: 'new1', on: true },
    { u: 'playerB', p: 'pw2', on: true },
    { u: 'playerC', p: 'pw3', on: true },
  ]);

  assert.equal(maskPassword(''), '');
  assert.equal(maskPassword('12'), '••••');
  assert.equal(maskPassword('123456'), '••••••');
  assert.equal(maskPassword('verylongpassword12345'), '••••••••••');
  assert.equal(
    formatAccountsForExport(merged),
    'PLAYERA|new1\nplayerB|pw2\nplayerC|pw3',
  );
});

test('orchAccountSwitchDecision transitions cleanly through logout -> login -> CAPTCHA wait -> mark_ready -> proceed', () => {
  const { helpers } = loadUserscriptMultiAccHelpers();
  const { orchAccountSwitchDecision } = helpers;

  // Single-account mode -> proceed immediately
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: false,
      accRunId: '',
      pathname: '/',
      siteAuth: 'in',
    }).action,
    'proceed',
  );

  // Django /accounts/login bounce after unauthenticated /user/logout -> redirect to /user/login
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/accounts/login/',
      siteAuth: 'out',
    }).action,
    'redirect_login',
  );

  // First visit on subdomain while previous account is still logged in -> do_logout
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/',
      hostStage: null,
      siteAuth: 'in',
      netAuthState: 'in',
      readyAge: 1200,
      now: 10000,
    }).action,
    'do_logout',
  );

  // Logout sent and site now logged out -> do_login
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'logout_sent', at: 10000 },
      siteAuth: 'out',
      netAuthState: 'out',
      readyAge: 500,
      now: 11500,
    }).action,
    'do_login',
  );

  // Returning from auth.garena.com after a 45s CAPTCHA: elapsed=45s, readyAge=800ms -> MUST WAIT for SPA hydration, never premature skip!
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'login_sent', at: 12000 },
      siteAuth: 'unknown',
      netAuthState: 'unknown',
      readyAge: 800,
      now: 57000,
    }).action,
    'wait',
  );

  // SPA hydrated siteAuth='in' after login_sent -> mark_ready
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'login_sent', at: 12000 },
      siteAuth: 'in',
      netAuthState: 'in',
      readyAge: 1200,
      now: 57400,
    }).action,
    'mark_ready',
  );

  // Already marked ready for this accRunId -> proceed
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-1',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'ready', at: 57400 },
      siteAuth: 'in',
      netAuthState: 'in',
      readyAge: 2000,
      now: 58000,
    }).action,
    'proceed',
  );

  // New accRunId (Account #2) on same host -> old hostStage.runId does NOT match -> forces fresh logout!
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-2',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'ready', at: 57400 },
      siteAuth: 'in',
      netAuthState: 'in',
      readyAge: 1500,
      now: 90000,
    }).action,
    'do_logout',
  );

  // Login genuinely failed / hung (> 15s elapsed AND >= 6s readyAge) -> skip_site cleanly
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-2',
      pathname: '/',
      hostStage: { runId: 'run-2', stage: 'login_sent', at: 91000 },
      siteAuth: 'out',
      netAuthState: 'out',
      readyAge: 6500,
      now: 110000,
    }).action,
    'skip_site',
  );

  // Server error page ("Something went wrong / Error ID") after login_sent >= 3.5s -> fast skip_site instead of 15s hang
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-2',
      pathname: '/',
      hostStage: { runId: 'run-2', stage: 'login_sent', at: 91000 },
      siteAuth: 'unknown',
      netAuthState: 'unknown',
      readyAge: 1000,
      pageError: true,
      now: 95000,
    }).action,
    'skip_site',
  );

  // Regression guard for v1.0 deadlock: once hostStage is marked 'skipped' for this runId, MUST return 'proceed' so Phase D can switch sites!
  assert.equal(
    orchAccountSwitchDecision({
      multiAccActive: true,
      accRunId: 'run-2',
      pathname: '/',
      hostStage: { runId: 'run-2', stage: 'skipped', at: 110000 },
      siteAuth: 'unknown',
      netAuthState: 'unknown',
      readyAge: 8000,
      now: 110300,
    }).action,
    'proceed',
  );
});

test('orchPreReadySwitchAction performs fast background logout before checkPageReady and never blocks switch phase', () => {
  const { raw, helpers } = loadUserscriptMultiAccHelpers();
  const { orchPreReadySwitchAction } = helpers;

  // Single-account mode -> none
  assert.equal(
    orchPreReadySwitchAction({ multiAccActive: false, accRunId: '', phase: 'missions', pathname: '/' }).action,
    'none',
  );

  // Phase 'switch' -> NEVER block Phase D navigation!
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-2',
      phase: 'switch',
      pathname: '/',
      hostStage: null,
    }).action,
    'none',
  );

  // Django /accounts/login -> redirect_login immediately
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-1',
      phase: 'missions',
      pathname: '/accounts/login/',
      hostStage: null,
    }).action,
    'redirect_login',
  );

  // First visit on host in current accRunId -> bg_logout_and_login immediately before checkPageReady()
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-1',
      phase: 'missions',
      pathname: '/',
      hostStage: null,
      inFlight: false,
    }).action,
    'bg_logout_and_login',
  );

  // Previous accRunId stage on same host -> triggers fresh bg_logout_and_login for new account
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-2',
      phase: 'missions',
      pathname: '/',
      hostStage: { runId: 'run-1', stage: 'ready', at: 1000 },
      inFlight: false,
    }).action,
    'bg_logout_and_login',
  );

  // While background logout fetch is in flight -> wait_switch
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-2',
      phase: 'missions',
      pathname: '/',
      hostStage: { runId: 'run-2', stage: 'login_sent', at: 2000 },
      inFlight: true,
    }).action,
    'wait_switch',
  );

  // Legacy logout_sent stage -> goto_login immediately
  assert.equal(
    orchPreReadySwitchAction({
      multiAccActive: true,
      accRunId: 'run-2',
      phase: 'missions',
      pathname: '/',
      hostStage: { runId: 'run-2', stage: 'logout_sent', at: 2000 },
      inFlight: false,
    }).action,
    'goto_login',
  );

  // Returned from auth.garena.com (login_sent) or already ready/skipped -> fall through to checkPageReady once
  for (const stage of ['login_sent', 'ready', 'skipped']) {
    assert.equal(
      orchPreReadySwitchAction({
        multiAccActive: true,
        accRunId: 'run-2',
        phase: 'missions',
        pathname: '/',
        hostStage: { runId: 'run-2', stage, at: 3000 },
        inFlight: false,
      }).action,
      'none',
    );
  }

  // Fast auth submit helper & 200ms poll exist in userscript
  assert.ok(raw.includes('function scheduleFastClick('));
  assert.ok(raw.includes('const POLL_MS = 200'));
});

test('public GitHub userscript keeps accounts array empty so no credentials are ever published', () => {
  const { raw } = loadUserscriptMultiAccHelpers();
  const cfgStart = raw.indexOf('/* __FCO_ORCH_CONFIG_START__ */');
  const cfgEnd = raw.indexOf('/* __FCO_ORCH_CONFIG_END__ */');
  const cfgBlock = raw.slice(cfgStart, cfgEnd);
  assert.ok(cfgBlock.includes('multiAccEnabled: false'));
  assert.ok(cfgBlock.includes('accounts: []'));
  assert.ok(cfgBlock.includes("configSig: 'v1.0.5-default'"));
});

test('resolveAuthCred reads saved Multi-Acc credentials directly on auth.garena.com without needing badge LƯU', () => {
  const { raw } = loadUserscriptMultiAccHelpers();
  const aStart = raw.indexOf('/* __FCO_AUTH_CRED_START__ */');
  const aEnd = raw.indexOf('/* __FCO_AUTH_CRED_END__ */');
  assert.ok(aStart >= 0 && aEnd > aStart, 'Missing __FCO_AUTH_CRED_START__ markers');

  const resolveAuthCred = new Function(
    `${raw.slice(aStart, aEnd)}\nreturn resolveAuthCred;`,
  )() as (
    orch: Record<string, unknown> | null,
    accs: Record<string, unknown> | null,
    legacyCred: Record<string, unknown> | null,
  ) => { a: string; p: string; multi: boolean; accIdx: number; accTotal: number; source: string } | null;

  // 1) User saved account in Multi-Acc UI but has NOT clicked BẮT ĐẦU yet and fco_al_cred is null -> resolves immediately!
  const direct = resolveAuthCred(
    null,
    { enabled: false, list: [{ u: 'httsvbcomback', p: 'mySecret123', on: true }] },
    null,
  );
  assert.deepEqual(direct, {
    a: 'httsvbcomback',
    p: 'mySecret123',
    multi: false,
    accIdx: 0,
    accTotal: 1,
    source: 'multi',
  });

  // 2) Active orchestrator running Account #2 out of 2 -> picks Account #2, not Account #1
  const midRun = resolveAuthCred(
    { active: true, multiAccActive: true, accIdx: 1, accRunList: ['acc1', 'acc2'] },
    {
      enabled: true,
      list: [
        { u: 'acc1', p: 'pw1', on: true },
        { u: 'acc2', p: 'pw2', on: true },
      ],
    },
    { a: 'acc1', p: 'pw1' },
  );
  assert.deepEqual(midRun, {
    a: 'acc2',
    p: 'pw2',
    multi: true,
    accIdx: 1,
    accTotal: 2,
    source: 'orch',
  });

  // 3) All accounts in Multi-Acc unchecked -> does NOT fall back to stale legacy cred
  assert.equal(
    resolveAuthCred(
      null,
      { enabled: true, list: [{ u: 'acc1', p: 'pw1', on: false }] },
      { a: 'stale_old', p: 'oldpw' },
    ),
    null,
  );

  // 4) Legacy fallback still works when Multi-Acc list is completely empty
  const legacy = resolveAuthCred(null, { enabled: false, list: [] }, { a: 'legacyUser', p: 'legacyPw' });
  assert.equal(legacy?.a, 'legacyUser');
  assert.equal(legacy?.source, 'legacy');

  // 5) Redundant badge LƯU input bar is completely removed from auth.garena.com
  assert.equal(raw.includes('nhập TK/MK vào 2 ô trên badge rồi bấm LƯU'), false);
  assert.equal(raw.includes("credSave.textContent = 'LƯU'"), false);
});
