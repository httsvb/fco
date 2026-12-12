import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

interface PageReadyInput {
  enabled?: boolean;
  alreadyReady?: boolean;
  readyState?: string;
  pageLoadEventFired?: boolean;
  elapsedMs?: number;
  sinceLoadMs?: number;
  spaMounted?: boolean;
  hasInteractive?: boolean;
  hasLoadingOverlay?: boolean;
  inFlight?: number;
  netQuietMs?: number;
  fontsReady?: boolean;
  stableMs?: number;
  maxWaitMs?: number;
}

interface PageReadyResult {
  ready: boolean;
  allOk: boolean;
  status: string;
  reason: string;
}

function loadEvaluatePageReady(): (inp: PageReadyInput) => PageReadyResult {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const src = fs.readFileSync(scriptPath, 'utf8');
  const start = src.indexOf('/* __FCO_PAGE_READY_START__ */');
  const end = src.indexOf('/* __FCO_PAGE_READY_END__ */', start);
  assert.ok(start > 0 && end > start, 'Expected __FCO_PAGE_READY__ block in userscript');
  const block = src.slice(start, end);
  const factory = new Function(`${block}\nreturn evaluatePageReady;`);
  return factory() as (inp: PageReadyInput) => PageReadyResult;
}

const READY_BASE: PageReadyInput = {
  enabled: true,
  alreadyReady: false,
  readyState: 'complete',
  pageLoadEventFired: true,
  elapsedMs: 3200,
  sinceLoadMs: 1200,
  spaMounted: true,
  hasInteractive: true,
  hasLoadingOverlay: false,
  inFlight: 0,
  netQuietMs: 1000,
  fontsReady: true,
  stableMs: 850,
  maxWaitMs: 15000,
};

test('v2.2.0 evaluatePageReady enforces every page-load readiness layer before releasing', () => {
  const evaluatePageReady = loadEvaluatePageReady();

  // Disabled bypass
  const bypassed = evaluatePageReady({ enabled: false, readyState: 'loading', spaMounted: false });
  assert.equal(bypassed.ready, true);
  assert.equal(bypassed.status, 'bypass');

  // Already latched ready stays ready even when subsequent spins fire APIs or overlays
  const latched = evaluatePageReady({
    ...READY_BASE,
    alreadyReady: true,
    inFlight: 3,
    hasLoadingOverlay: true,
    stableMs: 0,
  });
  assert.equal(latched.ready, true);
  assert.equal(latched.status, 'ready');

  // Layer 1: document not complete / window.load not fired
  assert.equal(evaluatePageReady({ ...READY_BASE, readyState: 'interactive' }).status, 'doc');
  assert.equal(evaluatePageReady({ ...READY_BASE, pageLoadEventFired: false }).status, 'doc');

  // Layer 2: SPA root not mounted yet
  assert.equal(evaluatePageReady({ ...READY_BASE, spaMounted: false }).status, 'spa');

  // Layer 3: Full-screen loading overlay / preloader still visible
  assert.equal(evaluatePageReady({ ...READY_BASE, hasLoadingOverlay: true }).status, 'overlay');

  // Layer 4: Initial API calls still in flight or settling
  const netBusy = evaluatePageReady({ ...READY_BASE, inFlight: 2 });
  assert.equal(netBusy.ready, false);
  assert.equal(netBusy.status, 'net');
  assert.ok(netBusy.reason.includes('2'));

  const netSettle = evaluatePageReady({ ...READY_BASE, inFlight: 0, netQuietMs: 300 });
  assert.equal(netSettle.ready, false);
  assert.equal(netSettle.status, 'net_settle');

  // Layer 5: Interactive controls not yet rendered
  assert.equal(evaluatePageReady({ ...READY_BASE, hasInteractive: false, elapsedMs: 2500 }).status, 'ui');

  // Layer 6: Fonts & post-load settle window
  assert.equal(evaluatePageReady({ ...READY_BASE, fontsReady: false, elapsedMs: 2000 }).status, 'fonts');
  assert.equal(evaluatePageReady({ ...READY_BASE, sinceLoadMs: 250 }).status, 'settle');

  // Layer 7: Requires 800ms continuous stability before releasing
  const stabilizing = evaluatePageReady({ ...READY_BASE, stableMs: 400 });
  assert.equal(stabilizing.ready, false);
  assert.equal(stabilizing.allOk, true);
  assert.equal(stabilizing.status, 'stabilizing');

  // All layers satisfied + stable >= 800ms -> ready!
  const ok = evaluatePageReady(READY_BASE);
  assert.equal(ok.ready, true);
  assert.equal(ok.allOk, true);
  assert.equal(ok.status, 'ready');
});

test('v2.2.0 evaluatePageReady prevents deadlocks from background polling or broken resources', () => {
  const evaluatePageReady = loadEvaluatePageReady();

  // Background polling after 9s when SPA is mounted, interactive, and no loading overlay
  const pollingBypass = evaluatePageReady({
    ...READY_BASE,
    elapsedMs: 9500,
    inFlight: 1,
    netQuietMs: 0,
    stableMs: 900,
  });
  assert.equal(pollingBypass.ready, true);
  assert.equal(pollingBypass.status, 'ready');

  // Hard timeout cap at 15s prevents infinite hang even if loading overlay never disappears
  const hardTimeout = evaluatePageReady({
    ...READY_BASE,
    elapsedMs: 15000,
    hasLoadingOverlay: true,
    inFlight: 1,
    stableMs: 0,
  });
  assert.equal(hardTimeout.ready, true);
  assert.equal(hardTimeout.status, 'timeout');
});
