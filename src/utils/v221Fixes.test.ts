import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

interface AuthDecisionResult {
  action: 'proceed' | 'wait' | 'click_login' | 'skip';
  reason?: string;
}

interface ExtractedV221 {
  orchAuthDecision: (ctx: Record<string, unknown>) => AuthDecisionResult;
  orchCardsShouldExit: (ctx: Record<string, unknown>) => boolean;
  animIsGsapTicker: (cb: unknown) => boolean;
}

function loadV221Helpers(): { raw: string; helpers: ExtractedV221 } {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const raw = fs.readFileSync(scriptPath, 'utf8');

  const dStart = raw.indexOf('/* __FCO_ORCH_DECISION_START__ */');
  const dEnd = raw.indexOf('/* __FCO_ORCH_DECISION_END__ */');
  assert.ok(dStart >= 0 && dEnd > dStart, 'Missing ORCH_DECISION markers in userscript');

  const gStart = raw.indexOf('/* __FCO_GSAP_TICKER_START__ */');
  const gEnd = raw.indexOf('/* __FCO_GSAP_TICKER_END__ */');
  assert.ok(gStart >= 0 && gEnd > gStart, 'Missing GSAP_TICKER markers in userscript');

  const snippet = `${raw.slice(dStart, dEnd)}\n${raw.slice(gStart, gEnd)}\nreturn { orchAuthDecision, orchCardsShouldExit, animIsGsapTicker };`;
  const factory = new Function(snippet) as () => ExtractedV221;
  return { raw, helpers: factory() };
}

test('v2.2.1 orchAuthDecision eliminates 240ms login self-skip race and honors readyAge grace', () => {
  const { helpers } = loadV221Helpers();
  const { orchAuthDecision } = helpers;

  // Logged in -> proceed immediately
  assert.equal(
    orchAuthDecision({
      orchAuth: 'in',
      netAuthState: 'in',
      readyAge: 100,
      now: 10000,
      loginClickSentAt: 0,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: false,
    }).action,
    'proceed',
  );

  // Immediately after waitPageLoad finishes (readyAge = 500ms), wait for SPA session hydration
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'unknown',
      readyAge: 500,
      now: 10500,
      loginClickSentAt: 0,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'wait',
  );

  // After grace (or when API explicitly says out), click login once
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'out',
      readyAge: 500,
      now: 11000,
      loginClickSentAt: 0,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'click_login',
  );

  // 240ms AFTER clicking login on THIS page load -> MUST WAIT, never self-skip!
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'out',
      readyAge: 740,
      now: 11240,
      loginClickSentAt: 11000,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'wait',
  );

  // 11.5s after clicking login -> still waiting for slow mobile redirect
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'out',
      readyAge: 12000,
      now: 22500,
      loginClickSentAt: 11000,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'wait',
  );

  // 12.1s after clicking login with no navigation -> safely skip so queue never hangs
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'out',
      readyAge: 12600,
      now: 23100,
      loginClickSentAt: 11000,
      priorLoginFailed: false,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'skip',
  );

  // Prior load already tried login and bounced back -> skip without infinite loop
  assert.equal(
    orchAuthDecision({
      orchAuth: 'out',
      netAuthState: 'out',
      readyAge: 5000,
      now: 30000,
      loginClickSentAt: 0,
      priorLoginFailed: true,
      mcBounceBlocked: false,
      hasLoginBtn: true,
    }).action,
    'skip',
  );
});

test('v2.2.1 orchCardsShouldExit blocks exit while Legends onboarding modal is open and waits post-mission turns', () => {
  const { helpers } = loadV221Helpers();
  const { orchCardsShouldExit } = helpers;

  const base = {
    skhtBusy: false,
    isSpinning: false,
    hasPopup: false,
    mcRunning: false,
    hasMilestoneClaim: false,
    legendsModalOpen: false,
    turns: 0,
    noTurnHold: false,
    hasPlayBtn: true,
    autoOn: false,
    claimOnly: false,
    pageAge: 6000,
    phaseElapsed: 3500,
    idleAfterActivity: 2500,
  };

  // Legends modal open -> NEVER skip Legends!
  assert.equal(orchCardsShouldExit({ ...base, legendsModalOpen: true }), false);

  // Turns === 0 too soon after entering cards phase (still settling after mission API) -> wait
  assert.equal(orchCardsShouldExit({ ...base, phaseElapsed: 2200, idleAfterActivity: 1800 }), false);

  // Turns === 0 settled after >= 2800ms phase & >= 2000ms idle -> exit cleanly
  assert.equal(orchCardsShouldExit(base), true);

  // Still has turns > 0 -> NEVER exit
  assert.equal(orchCardsShouldExit({ ...base, turns: 3 }), false);
});

test('v2.2.1 animIsGsapTicker detects real Legends GSAP 3 ticker and finishes 3.2s timeline in 1 frame without skewing wall-clock Date.now', () => {
  const { helpers } = loadV221Helpers();
  const { animIsGsapTicker } = helpers;

  // Normal rAF callback is NOT mistaken for GSAP ticker
  assert.equal(animIsGsapTicker(function renderLoop(ts: number) { return ts; }), false);

  // Exact GSAP 3 core ticker shape from Garena Legends Home-Ba_vBG-m.js
  let realClock = 1_700_000_000_000;
  let gsapSkew = 0;
  let takeOne = false;
  let suppressRaf = false;
  let rafSchedules = 0;
  let observedWallClockInComplete = 0;
  let completed = false;

  const patchedDateNow = () => {
    const t = realClock;
    if (takeOne) {
      takeOne = false;
      return t + gsapSkew;
    }
    return t;
  };

  const mockRaf = (cb: () => void) => {
    void cb;
    if (suppressRaf) return 999;
    rafSchedules++;
    return rafSchedules;
  };

  // Build GSAP 3 ticker replica using exact Home-Ba_vBG-m.js formula (t=500, e=33 lagSmoothing)
  const n = patchedDateNow;
  const t = 500;
  const e = 33;
  let o = n();
  let i = o;
  const s = 1000 / 240;
  let a = s;
  const u = { time: 0, frame: 0 };
  const r: Array<(timeSec: number) => void> = [
    (timeSec) => {
      if (!completed && timeSec >= 3.2) {
        completed = true;
        // Downstream callback calling Date.now() MUST see unmodified wall-clock time!
        observedWallClockInComplete = patchedDateNow();
      }
    },
  ];
  const p = function p(m?: boolean) {
    const v = n() - i;
    const w = m === true;
    let O = 0;
    if (v > t || v < 0) o += v - e;
    i += v;
    let I = i - o;
    const d = I - a;
    if (d > 0 || w) {
      ++u.frame;
      const _delta = I - u.time * 1000;
      void _delta;
      u.time = I = I / 1000;
      a += d + (d >= s ? 4 : s - d);
      O = 1;
    }
    if (!w) mockRaf(p);
    if (O) {
      for (let h = 0; h < r.length; h++) r[h](I);
    }
  };

  // Must match real GSAP ticker signature
  assert.equal(animIsGsapTicker(p), true);

  // Simulate ONE single real animation frame (+16ms) running our 10x420ms sub-tick loop
  realClock += 16;
  for (let k = 0; k < 10; k++) {
    gsapSkew += 420;
    suppressRaf = k < 9;
    takeOne = true;
    try {
      p();
    } finally {
      takeOne = false;
      suppressRaf = false;
    }
  }

  // 3.2s Legends card-opening timeline finished completely in 1 single frame!
  assert.equal(completed, true);
  assert.ok(u.time >= 4.0, `Expected GSAP timeline time >= 4.0s after 1 frame, got ${u.time}`);
  // Only 1 real rAF scheduled at the end of the 10 sub-ticks (no duplicate loops!)
  assert.equal(rafSchedules, 1);
  // Wall-clock Date.now() inside onComplete was 100% untouched!
  assert.equal(observedWallClockInComplete, realClock);
});

test('v2.2.1 DCSS parity: zero leftover hardcoded HOST === ncss.fconline.garena.vn checks outside IS_NCSS_TPL definition', () => {
  const { raw } = loadV221Helpers();
  const lines = raw.split(/\r?\n/);
  const hardcoded = lines
    .map((line, idx) => ({ line, num: idx + 1 }))
    .filter(
      ({ line }) =>
        /HOST\s*===\s*'ncss\.fconline\.garena\.vn'/.test(line) &&
        !/const IS_NCSS_TPL\s*=/.test(line),
    );
  assert.deepEqual(hardcoded, []);
});

test('v2.2.2 isSafeRewardPopup auto-dismisses Legends final reward/BINGO popups and strictly rejects dangerous/cancel dialogs', () => {
  const { raw } = loadV221Helpers();
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  assert.ok(startIdx >= 0 && endIdx > startIdx, 'Missing popup guard block in userscript');

  const block = raw.slice(startIdx, endIdx);
  const makeEvaluator = (host: string) => {
    const fn = new Function(
      'HOST',
      'IS_TCSS_TPL',
      'STOP_RE',
      'PG_TCSS_RESULT_SEL',
      'isDeadSessionText',
      'visible',
      'isDisabled',
      'textOf',
      `${block}\nreturn { isSafeRewardPopup, isSafeAutoDismissPopup };`,
    ) as (
      host: string,
      isTcssTpl: boolean,
      stopRe: RegExp,
      tcssSel: string,
      isDead: (t: string) => boolean,
      visible: (el: unknown) => boolean,
      isDisabled: (el: unknown) => boolean,
      textOf: (el: unknown) => string,
    ) => {
      isSafeRewardPopup: (text: string, el?: unknown) => boolean;
      isSafeAutoDismissPopup: (text: string, el?: unknown) => boolean;
    };
    return fn(
      host,
      host === 'tcss.fconline.garena.vn' || host === 'thangcap.fconline.garena.vn',
      /(hết lượt|không đủ lượt|sự kiện đã kết thúc)/i,
      '.modal-received-gift',
      (t: string) => /unauthorized|hết phiên/i.test(t),
      () => true,
      () => false,
      (el: unknown) => String((el as { text?: string })?.text || ''),
    );
  };

  const makeMockModal = (opts: {
    hasCancel?: boolean;
    cancelText?: string;
    rewardClass?: boolean;
    drapGift?: boolean;
  } = {}) => ({
    matches: (sel: string) =>
      (Boolean(opts.rewardClass) && sel.includes('.result-reward')) ||
      (Boolean(opts.drapGift) && sel.includes('.modal-drap-gift')),
    querySelector: (sel: string) =>
      (Boolean(opts.rewardClass) && sel.includes('.result-reward')) ||
      (Boolean(opts.drapGift) && sel.includes('.modal-drap-gift'))
        ? {}
        : null,
    querySelectorAll: () =>
      opts.hasCancel
        ? [
            {
              classList: { contains: (c: string) => c === 'swal2-cancel' },
              text: opts.cancelText || 'Hủy',
            },
          ]
        : [{ classList: { contains: () => false }, text: 'XÁC NHẬN' }],
  });

  // 1) Exact Legends screenshot final-spin reward modal -> MUST be accepted so it never deadlocks
  const legends = makeEvaluator('legends.fconline.garena.vn');
  assert.equal(
    legends.isSafeRewardPopup(
      'CHÚC MỪNG BẠN ĐÃ NHẬN ĐƯỢC GÓI 26UP, UC, SPT, PTG, WG 120+ (1~3) XÁC NHẬN',
      makeMockModal({ rewardClass: true }),
    ),
    true,
  );
  // 2) Legends BINGO! reward containing the word "LEGEND" in the card name -> MUST be accepted
  assert.equal(
    legends.isSafeRewardPopup(
      'BINGO! BẠN ĐÃ NHẬN ĐƯỢC GÓI VN LEGEND MATCH 120+ XÁC NHẬN',
      makeMockModal({ rewardClass: true }),
    ),
    true,
  );
  // 3) Legends dangerous modals (Legend selection, player selection, shop exchange, QR) -> MUST be rejected
  assert.equal(
    legends.isSafeRewardPopup('Lựa chọn huyền thoại - Bạn sẽ không thể đổi Legend sau khi xác nhận'),
    false,
  );
  assert.equal(
    legends.isSafeRewardPopup('Chúc mừng! Xác nhận đổi quà bằng 500 điểm?'),
    false,
  );
  assert.equal(
    legends.isSafeRewardPopup('Chúc mừng! Xác nhận thông tin nhận mã QR tham dự sự kiện'),
    false,
  );
  // 4) Any modal with a visible Cancel/Hủy button -> MUST be rejected even if text says "Chúc mừng"
  assert.equal(
    legends.isSafeRewardPopup(
      'CHÚC MỪNG BẠN ĐÃ NHẬN ĐƯỢC QUÀ',
      makeMockModal({ hasCancel: true, cancelText: 'Hủy', rewardClass: true }),
    ),
    false,
  );
  // 5) Paid FC/MC & dead-session modals -> MUST be rejected
  const epl = makeEvaluator('epl.fconline.garena.vn');
  assert.equal(epl.isSafeRewardPopup('Chúc mừng! Xác nhận quay tiếp với 20 FC?'), false);
  assert.equal(epl.isSafeRewardPopup('An error occurred: Unauthorized'), false);
  // 6) TCSS -> always rejected (handled exclusively by tcssTick)
  const tcss = makeEvaluator('tcss.fconline.garena.vn');
  assert.equal(tcss.isSafeRewardPopup('CHÚC MỪNG BẠN ĐÃ NHẬN ĐƯỢC QUÀ', makeMockModal({ rewardClass: true })), false);
  // 7) QBV -> only explicit reward DOM, never phiếu/điểm confirmation
  const qbv = makeEvaluator('qbv.fconline.garena.vn');
  assert.equal(qbv.isSafeRewardPopup('Chúc mừng! Dùng 5 phiếu để bình chọn?'), false);
  assert.equal(
    qbv.isSafeRewardPopup('CHÚC MỪNG BẠN ĐÃ NHẬN ĐƯỢC THẺ', makeMockModal({ rewardClass: true })),
    true,
  );
  // 8) TYPHU -> never auto-confirm .modal-drap-gift ("Thẻ cơ hội / Chọn quà")
  const typhu = makeEvaluator('typhu.fconline.garena.vn');
  assert.equal(
    typhu.isSafeRewardPopup('CHÚC MỪNG! THẺ CƠ HỘI - CHỌN QUÀ', makeMockModal({ drapGift: true })),
    false,
  );
});

test('v2.2.3 DCSS tactic notice, EPL locked milestone guard, and DCSS GSAP boost work cleanly', () => {
  const { raw } = loadV221Helpers();

  // 1) DCSS .popup-tactic-notice ("Hãy mở Góc Chiến Thuật để chọn quà nhé!") MUST auto-dismiss without weakening FC/MC guards
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  const block = raw.slice(startIdx, endIdx);
  const dcssEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${block}\nreturn { isSafeAutoDismissPopup };`,
  )(
    'dcss.fconline.garena.vn',
    false,
    /(hết lượt|không đủ lượt)/i,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    () => '',
  ) as { isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean };

  assert.equal(
    dcssEval.isSafeAutoDismissPopup(
      'Thông báo Bạn đang có 2 lượt nhận Thẻ Chiến Thuật. Hãy mở Góc Chiến Thuật để chọn quà nhé! Không hiển thị lại trong hôm nay Xác nhận',
    ),
    true,
  );
  // Real paid/exchange confirms on DCSS remain strictly blocked
  assert.equal(dcssEval.isSafeAutoDismissPopup('Bạn có chắc chắn quay 20 FC không?'), false);
  assert.equal(dcssEval.isSafeAutoDismissPopup('Xác nhận đổi quà tích lũy?'), false);

  // 2) EPL CLAIM_SEL strictly excludes --locked / --claimed and locked div elements
  assert.ok(raw.includes('a[class*="goal-accumulation__claim-btn--claimable"]:not([class*="--locked"]):not([class*="--claimed"])'));
  assert.ok(raw.includes('/--locked\\b|--claimed\\b/i.test(classOf(c))'));

  // 3) DCSS gets 10-step instant GSAP boost & section4__top-gift milestone support
  assert.ok(raw.includes("HOST === 'legends.fconline.garena.vn' || HOST === 'dcss.fconline.garena.vn'"));
  assert.ok(raw.includes('[class*="_section4__top-gift"]:not([class*="--claimed"])'));
  assert.ok(raw.includes('[class*="_section4__top-gift-btn"]'));
});

test('v2.2.4 fixes CYBER /missions-cyber route & button selector, HOCVIEN level-claim & typo popup, DCSS reward collision, and SKHT daily-cap exit', () => {
  const { raw } = loadV221Helpers();

  // 1) CYBER routes directly to /missions-cyber and targets the real "Cập nhật" button (never "Lịch sử ghi nhận")
  assert.ok(raw.includes("'cyber.fconline.garena.vn': '/missions-cyber'"));
  assert.ok(raw.includes('.missions-cyber__missions__note a.btn--red'));
  assert.ok(!raw.includes("'.missions-cyber a.btn--red'"));
  assert.ok(raw.includes('/lịch sử|hướng dẫn|quy tắc|thể lệ/i.test(textOf(c))'));

  // 2) HOCVIEN claims .congrat level completion rewards & auto-dismisses Garena's "không được tham gian" typo popup
  assert.ok(raw.includes("'.congrat a:not(.disabled)'"));
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  const block = raw.slice(startIdx, endIdx);
  const hvEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${block}\nreturn { isSafeAutoDismissPopup };`,
  )(
    'hocvien.fconline.garena.vn',
    false,
    /(hết lượt|không đủ lượt)/i,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    () => '',
  ) as { isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean };

  assert.equal(hvEval.isSafeAutoDismissPopup('Tài khoản của bạn không được tham gian sự kiện này'), true);
  assert.equal(hvEval.isSafeAutoDismissPopup('Bạn chưa hoàn thành hết nhiệm vụ lớp trước đó'), true);
  assert.equal(hvEval.isSafeAutoDismissPopup('Nhận quà thành công'), true);

  // 3) DCSS reward modal mentioning Infinite Prime / Lampard is excluded from specialModal freeze
  assert.ok(raw.includes("m.matches('.modal-received-gift, .modal-received-gifts, .modal-jackpot, .modal-box-reveal, .modal-mission')"));

  // 4) SKHT daily cap (SKW.noMoreUntil > now) triggers clean orchestrator exit instead of 5-min hang
  assert.ok(raw.includes('const skhtDailyCapped ='));
  assert.ok(raw.includes('(engine.noTurnHoldUntil > now) || skhtDailyCapped'));
});

test('v2.2.5 supports FC Pro All-Star 2026 (fcpro) live play-new DOM, GSAP cut, reward modal, mission Swal closer, and 5-event default queue', () => {
  const { raw } = loadV221Helpers();

  // 1) FCPRO play-new selectors for CHƠI 1 LẦN, CẬP NHẬT NV, and lượt CHƠI hiện có
  assert.ok(raw.includes('button[class*="play-new__play-once-btn"]'));
  assert.ok(raw.includes('button[class*="play-new__mission-btn"]'));
  assert.ok(raw.includes('[class*="play-new__turns-text"]'));
  assert.ok(raw.includes('lượt\\s*chơi\\s*hiện\\s*có|lượt\\s*sút'));

  // 2) FCPRO gets 10-step GSAP ticker boost, skips IC26 team table & MVP field, and closes .swal2-close mission board
  assert.ok(raw.includes("HOST === 'fcpro.fconline.garena.vn'"));
  assert.ok(raw.includes("if (HAS_ALLSTAR || HOST === 'fcpro.fconline.garena.vn') return null;"));
  assert.ok(raw.includes("scope.querySelector('.swal2-close, a.close"));

  // 3) FCPRO .modal-reward passes isSafeRewardPopup while confirm/cancel dialogs remain strictly blocked
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  const block = raw.slice(startIdx, endIdx);
  const fcproEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${block}\nreturn { isSafeRewardPopup, isSafeAutoDismissPopup };`,
  )(
    'fcpro.fconline.garena.vn',
    false,
    /(hết lượt|không đủ lượt|cần ít nhất\s*\d+\s*lượt)/i,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    (el: unknown) => String((el as { text?: string })?.text || ''),
  ) as {
    isSafeRewardPopup: (t: string, el?: unknown) => boolean;
    isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean;
  };

  const rewardModal = {
    matches: (sel: string) => sel.includes('.modal-reward'),
    querySelector: () => null,
    querySelectorAll: () => [{ classList: { contains: () => false }, text: '' }],
  };
  assert.equal(
    fcproEval.isSafeRewardPopup('Chúc mừng bạn đã nhận được Gói 26UP, UC, SPT 120+', rewardModal),
    true,
  );
  assert.equal(fcproEval.isSafeAutoDismissPopup('Bạn đã hết lượt chơi!'), true);
  assert.equal(fcproEval.isSafeAutoDismissPopup('Bạn cần ít nhất 4 lượt chơi!'), true);
  assert.equal(
    fcproEval.isSafeRewardPopup('Bạn đã chắc chắn muốn đổi quà này?', {
      matches: () => false,
      querySelector: () => null,
      querySelectorAll: () => [{ classList: { contains: (c: string) => c === 'swal2-cancel' }, text: 'Huỷ' }],
    }),
    false,
  );

  // 4) Default queue in ORCH_DEFAULTS includes all 5 active general daily free-mission events (v1.1.0)
  assert.ok(raw.includes("configSig: 'v1.1.0-default'"));
  const defStart = raw.indexOf('/* __FCO_ORCH_CONFIG_START__ */');
  const defEnd = raw.indexOf('/* __FCO_ORCH_CONFIG_END__ */');
  const defBlock = raw.slice(defStart, defEnd);
  for (const host of [
    'xmas.fconline.garena.vn',
    'thangcap.fconline.garena.vn',
    'toty.fconline.garena.vn',
    'epl.fconline.garena.vn',
    'skht.fconline.garena.vn',
  ]) {
    assert.ok(defBlock.includes(host), `Expected ${host} in ORCH_DEFAULTS.queue`);
  }
  for (const expiredHost of [
    'dcss.fconline.garena.vn',
    'legends.fconline.garena.vn',
    'tcss.fconline.garena.vn',
    'fcpro.fconline.garena.vn',
    'bilac.fconline.garena.vn',
  ]) {
    assert.equal(defBlock.includes(expiredHost), false, `Expired ${expiredHost} must not be in default queue`);
  }
  assert.ok(
    raw.includes("if (!S.autoOn && isOrchRunningNow() && ORCH.phase === 'cards' && tr.found && tr.n !== null && tr.n > 0)"),
    'TCSS auto-start under orchestrator must wait for cards phase',
  );
  assert.ok(
    raw.includes('phaseElapsed < 40000'),
    'TOTY voting wait cap should allow 40s headroom on slow connections',
  );
});

test('v2.2.6 skips non-existent Vua FD tab on fcpro and advances past pre-open "sẽ được mở vào" popups without aborting side -> dream', () => {
  const { raw } = loadV221Helpers();

  // 1) fcpro uses 2-tab side prediction (champ + vpl) instead of searching for IC26's non-existent Vua FD tab
  assert.ok(raw.includes("const isTwoSideEvent = HAS_ALLSTAR || HOST === 'fcpro.fconline.garena.vn';"));
  assert.ok(raw.includes("const sideKeys = isTwoSideEvent ? ['champ', 'vpl'] : IC_SIDE_KEYS;"));

  // 2) Pre-open side-predict popups ("Dự đoán này sẽ được mở vào...") advance ICP.sideIdx++ instead of aborting via icIdle/icFail
  assert.ok(raw.includes('sẽ được mở vào'));
  assert.ok(raw.includes("} else if (ICP.mode === 'side') {"));
  assert.ok(raw.includes("predAddLog('DỰ ĐOÁN PHỤ: ' + t.slice(0, 60) + ' -> chuyển mục tiếp.', 'warn');"));

  // 3) PG_SAFE_DISMISS_RE safely dismisses pre-open notice on fcpro while keeping FC/MC & confirmation guards strict
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  const block = raw.slice(startIdx, endIdx);
  const fcproEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${block}\nreturn { isSafeAutoDismissPopup };`,
  )(
    'fcpro.fconline.garena.vn',
    false,
    /(hết lượt|không đủ lượt)/i,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    () => '',
  ) as { isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean };

  assert.equal(fcproEval.isSafeAutoDismissPopup('Thông báo: Dự đoán này sẽ được mở vào 12:00 17/12'), false);
  // Note: contains "dự đoán" which is intentionally protected in global PG_DANGER_CONFIRM_RE so icPredTick handles it directly!
  // Non-prediction pre-open system notices DO auto-dismiss via PG_SAFE_DISMISS_RE:
  assert.equal(fcproEval.isSafeAutoDismissPopup('Tính năng này sẽ được mở vào 12:00 17/12'), true);
});

test('v2.2.7 supports Bi Lắc FCO (bilac, 11/12-17/12/2026): GSAP cut, buttonless reward/jackpot dismissal, history protection, and 6-event queue', () => {
  const { raw } = loadV221Helpers();

  // 1) Bi Lắc gets 10-step GSAP instant boost and direct overlay/ESC dismissal for .modal-received-gift & .modal-jackpot
  assert.ok(raw.includes("HOST === 'bilac.fconline.garena.vn') ? 10 : 3"));
  assert.ok(raw.includes("(HOST === 'typhu.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn') && tyJp"));
  assert.ok(raw.includes("(HOST === 'typhu.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn') && tyGift"));

  // 2) Bi Lắc reward/jackpot modals auto-dismiss cleanly while manual Lịch sử (.modal-received-gifts) is protected
  const startIdx = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const endIdx = raw.indexOf('function pgDismissSafeConfirm(el)');
  const block = raw.slice(startIdx, endIdx);
  const bilacEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${block}\nreturn { isSafeRewardPopup, isSafeAutoDismissPopup };`,
  )(
    'bilac.fconline.garena.vn',
    false,
    /(hết lượt|không có lượt|không đủ lượt)/i,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    (el: unknown) => String((el as { text?: string })?.text || ''),
  ) as {
    isSafeRewardPopup: (t: string, el?: unknown) => boolean;
    isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean;
  };

  const mockModal = (cls: string) => ({
    matches: (sel: string) => sel.includes(cls),
    querySelector: () => null,
    querySelectorAll: () => [],
  });
  assert.equal(bilacEval.isSafeRewardPopup('Chúc mừng bạn đã nhận được Gói DC 115+ +10', mockModal('.modal-received-gift')), true);
  assert.equal(bilacEval.isSafeRewardPopup('Chúc mừng Bạn đã nhận được Giải đặc biệt', mockModal('.modal-jackpot')), true);
  assert.equal(bilacEval.isSafeRewardPopup('Lịch sử quà nhận được quà tích lũy', mockModal('.modal-received-gifts')), false);
  assert.equal(bilacEval.isSafeAutoDismissPopup('Bạn không có lượt chơi'), true);
  assert.equal(bilacEval.isSafeAutoDismissPopup('Bạn cần hoàn thành nhiệm vụ đá 1 trận XH/GLXH'), true);
  assert.equal(bilacEval.isSafeAutoDismissPopup('Bạn vui lòng đăng nhập vào game để tạo HLV.'), true);
  assert.equal(bilacEval.isSafeAutoDismissPopup('Bạn có chắc chắn chơi 1 lần với 20 FC không?'), false);
});

test('v2.2.8 detects Vietnamese Garena dead-session errors (Legends/EPL) instead of closing them in a loop, while auto-dismissing non-fatal notices', () => {
  const { raw } = loadV221Helpers();
  const deadStart = raw.indexOf('const DEAD_401_RE =');
  const deadEnd = raw.indexOf('const DEAD_MAX =');
  assert.ok(deadStart >= 0 && deadEnd > deadStart, 'Missing DEAD_401_RE / isDeadSessionText block');

  const pgStart = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const pgEnd = raw.indexOf('function pgDismissSafeConfirm(el)');
  assert.ok(pgStart >= 0 && pgEnd > pgStart, 'Missing popup guard block');

  const evaluator = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'visible',
    'isDisabled',
    'textOf',
    `${raw.slice(deadStart, deadEnd)}\n${raw.slice(pgStart, pgEnd)}\nreturn { isDeadSessionText, isSafeAutoDismissPopup };`,
  )(
    'legends.fconline.garena.vn',
    false,
    /(hết lượt|không đủ lượt)/i,
    '.modal-received-gift',
    () => true,
    () => false,
    () => '',
  ) as {
    isDeadSessionText: (t: string) => boolean;
    isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean;
  };

  // Real Legends /api/app/config cookie errors MUST trigger deadWatch reload and NOT be swallowed by Popup Gate
  for (const deadMsg of [
    'Phiên đăng nhập đã hết hạn',
    'Phiên đăng nhập không tồn tại',
    'Phiên đăng nhập không hợp lệ',
    'Phiên làm việc đã kết thúc',
  ]) {
    assert.equal(evaluator.isDeadSessionText(deadMsg), true, `Expected dead-session match for: ${deadMsg}`);
    assert.equal(
      evaluator.isSafeAutoDismissPopup(deadMsg),
      false,
      `Popup Gate must yield dead-session popup to deadWatch reload: ${deadMsg}`,
    );
  }

  // Non-fatal Garena notices MUST NOT trigger false deadWatch reloads and MUST safely auto-dismiss
  for (const safeMsg of [
    'Tài khoản chưa được cấp quyền',
    'Tài khoản chưa có nhân vật FC Online',
    'Tài khoản của bạn chưa đăng nhập vào game',
  ]) {
    assert.equal(evaluator.isDeadSessionText(safeMsg), false, `False positive dead-session for: ${safeMsg}`);
    assert.equal(evaluator.isSafeAutoDismissPopup(safeMsg), true, `Expected safe auto-dismiss for: ${safeMsg}`);
  }
});

test('v1.0.3 hardens EPL modal-team onboarding, daily free points claim (a.icon-claim), unlinked/inactive account recovery, and dynamic SCRIPT_VER', () => {
  const { raw, helpers } = loadV221Helpers();
  const { orchCardsShouldExit } = helpers;

  // 1) Extract pure shouldClickEplFreePoints helper from __FCO_ORCH_DECISION_START__
  const dStart = raw.indexOf('/* __FCO_ORCH_DECISION_START__ */');
  const dEnd = raw.indexOf('/* __FCO_ORCH_DECISION_END__ */');
  const shouldClickEplFreePoints = new Function(
    `${raw.slice(dStart, dEnd)}\nreturn shouldClickEplFreePoints;`,
  )() as (ctx: Record<string, unknown>) => boolean;

  assert.equal(
    shouldClickEplFreePoints({
      host: 'epl.fconline.garena.vn',
      doMissions: true,
      alreadyTried: false,
      authState: 'in',
      onboardingOpen: false,
      mcRunning: false,
      hasPopup: false,
      hasClaimBtn: true,
    }),
    true,
  );
  // Must block when already clicked once, logged out, onboarding open, MC running, popup open, or another site
  for (const overrides of [
    { host: 'dcss.fconline.garena.vn' },
    { doMissions: false },
    { alreadyTried: true },
    { authState: 'out' },
    { onboardingOpen: true },
    { mcRunning: true },
    { hasPopup: true },
    { hasClaimBtn: false },
  ]) {
    assert.equal(
      shouldClickEplFreePoints({
        host: 'epl.fconline.garena.vn',
        doMissions: true,
        alreadyTried: false,
        authState: 'in',
        onboardingOpen: false,
        mcRunning: false,
        hasPopup: false,
        hasClaimBtn: true,
        ...overrides,
      }),
      false,
      `Expected false for override: ${JSON.stringify(overrides)}`,
    );
  }

  // 2) orchCardsShouldExit pauses while EPL .modal-team onboarding modal is open
  assert.equal(
    orchCardsShouldExit({
      skhtBusy: false,
      isSpinning: false,
      hasPopup: false,
      mcRunning: false,
      hasMilestoneClaim: false,
      legendsModalOpen: false,
      eplTeamModalOpen: true,
      turns: 0,
      noTurnHold: true,
      hasPlayBtn: false,
      autoOn: false,
      claimOnly: false,
      pageAge: 10000,
      phaseElapsed: 10000,
      idleAfterActivity: 10000,
    }),
    false,
  );

  // 3) STOP_RE & PG_SAFE_DISMISS_RE cleanly handle EPL free points notices & unlinked/inactive accounts while protecting spend popups
  const stopLineMatch = raw.match(/const STOP_RE = (\/.*\/[a-z]*);/);
  assert.ok(stopLineMatch, 'STOP_RE must exist');
  const stopRe = new Function(`return ${stopLineMatch[1]};`)() as RegExp;

  for (const stopMsg of [
    'Người chơi không hoạt động',
    'Không tìm thấy user',
    'Tài khoản FCO đã liên kết với 1 tài khoản khác.',
    'Bạn vui lòng liên kết tài khoản FCO.',
    'Tài khoản chưa tạo HLV trong game',
    'Tài khoản chưa có nhân vật FC Online',
  ]) {
    assert.equal(stopRe.test(stopMsg), true, `STOP_RE must match unlinked/inactive message: ${stopMsg}`);
  }

  const pgStart = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const pgEnd = raw.indexOf('function pgDismissSafeConfirm(el)');
  const eplPopupEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${raw.slice(pgStart, pgEnd)}\nreturn { isSafeAutoDismissPopup };`,
  )(
    'epl.fconline.garena.vn',
    false,
    stopRe,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    () => '',
  ) as { isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean };

  for (const okMsg of [
    'Bạn đã nhận điểm thành công',
    'Bạn đã nhận đủ điểm trong ngày',
    'Bạn đã nhận điểm tối đa trong tuần. Vui lòng quay lại sau',
    'Bạn đã chọn câu lạc bộ yêu thích thành công.',
    'Người chơi không hoạt động',
    'Tài khoản FCO đã liên kết với 1 tài khoản khác.',
  ]) {
    assert.equal(eplPopupEval.isSafeAutoDismissPopup(okMsg), true, `Expected safe dismiss for: ${okMsg}`);
  }

  // Danger spend/exchange popups MUST remain blocked
  for (const dangerMsg of [
    'Bạn có chắc chắn muốn tiêu 20 FC để quay?',
    'Xác nhận đổi quà với 5000 điểm?',
  ]) {
    assert.equal(eplPopupEval.isSafeAutoDismissPopup(dangerMsg), false, `Must block dangerous popup: ${dangerMsg}`);
  }

  // 4) Dynamic SCRIPT_VER reads GM_info.script.version and panel title uses it
  assert.ok(raw.includes("title.textContent = 'AUTO SỰ KIỆN FCO v' + SCRIPT_VER;"));
  assert.ok(raw.includes("document.querySelector('.modal-team')"));
  assert.ok(raw.includes("document.querySelector('a.icon-claim')"));
});

test('v1.0.4 supports 27 Team of the Year (toty.fconline.garena.vn): live selectors, GSAP boost, missionStopAt expiry probe, and Point Shop/Vote protection', () => {
  const { raw } = loadV221Helpers();

  // 1) Exact live production selectors for TOTY 2027 (verified from LuckyWheel-x5R2-sR-.js & Home-D_u7iVVZ.js)
  assert.ok(raw.includes("'toty.fconline.garena.vn': ['[class*=\"lucky-wheel__spin-actions\"] button:first-child']"));
  assert.ok(raw.includes("'toty.fconline.garena.vn': ['button[class*=\"lucky-wheel__mission-update-btn\"]']"));
  assert.ok(raw.includes("'toty.fconline.garena.vn': []"));
  assert.ok(raw.includes("HOST === 'toty.fconline.garena.vn' || HOST === 'legends.fconline.garena.vn'"));
  assert.ok(raw.includes('[class*="lucky-wheel__spin-count"]'));
  assert.ok(raw.includes("if (HOST === 'toty.fconline.garena.vn')"));
  assert.ok(raw.includes('[class*="_isProcessing_"]'));
  assert.ok(raw.includes("ids=startTime&ids=endTime&ids=missionStopAt&ids=phase2EndAt&ids=current"));
  assert.ok(raw.includes("typeof p.phase2EndAt === 'string'"));
  assert.ok(raw.includes("typeof p.missionStopAt === 'string'"));

  // 2) STOP_RE & PG_SAFE_DISMISS_RE handle live TOTY mission/spin alerts while blocking Point Shop/Vote/Paid confirms
  const stopLineMatch = raw.match(/const STOP_RE = (\/.*\/[a-z]*);/);
  assert.ok(stopLineMatch, 'STOP_RE must exist');
  const stopRe = new Function(`return ${stopLineMatch[1]};`)() as RegExp;

  assert.equal(stopRe.test('Bạn không đủ lượt quay.'), true);
  assert.equal(stopRe.test('Chưa đến thời gian nhận quà'), true);

  const pgStart = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const pgEnd = raw.indexOf('function pgDismissSafeConfirm(el)');
  const totyEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${raw.slice(pgStart, pgEnd)}\nreturn { isSafeRewardPopup, isSafeAutoDismissPopup };`,
  )(
    'toty.fconline.garena.vn',
    false,
    stopRe,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    (el: unknown) => String((el as { text?: string })?.text || ''),
  ) as {
    isSafeRewardPopup: (t: string, el?: unknown) => boolean;
    isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean;
  };

  for (const okMsg of [
    'Bạn đã cập nhật nhiệm vụ thành công',
    'Nhận thêm 2 lượt quay',
    'Bạn chưa hoàn thành nhiệm vụ nào mới',
    'Bạn không đủ lượt quay.',
    'Đã xảy ra lỗi khi cập nhật nhiệm vụ',
    'Thao tác trước chưa xong, vui lòng thử lại',
    'Hệ thống đang bận, vui lòng thử lại sau',
    'Mất kết nối tới máy chủ',
    'Hệ thống chưa thể thực hiện thao tác của bạn: err_spin',
  ]) {
    assert.equal(totyEval.isSafeAutoDismissPopup(okMsg), true, `TOTY safe notice must auto-dismiss: ${okMsg}`);
  }

  // Reward Swal ("Chúc mừng ... Đóng") auto-dismisses cleanly
  assert.equal(
    totyEval.isSafeRewardPopup('Chúc mừng! Bạn đã nhận được Gói 27TOTY-N 115+ Đóng', {
      matches: () => false,
      querySelector: () => null,
      querySelectorAll: () => [{ classList: { contains: () => false }, text: 'Đóng' }],
    }),
    true,
  );

  // Point Shop exchange & Voting confirmation dialogs MUST remain strictly protected!
  for (const dangerMsg of [
    'Bạn có chắc chắn muốn đổi phần quà này với 300 điểm?',
    'Xác nhận bình chọn đội hình TOTY? Không thể hoàn tác.',
    'Xác nhận tiêu 20 FC để quay?',
  ]) {
    assert.equal(totyEval.isSafeAutoDismissPopup(dangerMsg), false, `Must protect TOTY dialog: ${dangerMsg}`);
  }

  // v1.0.5 hardening: direct /user/login bypass (avoids .popup-login), userState/accountName netScanAuth, p2TotalSpins, and unbound-account cancel ("Để sau")
  assert.ok(raw.includes("W.location.assign('/user/login?next=' + encodeURIComponent(location.href))"));
  assert.ok(raw.includes("a.login-platforms__item--garena"));
  assert.ok(raw.includes("j, j.payload, j.data, j.user, j.result, j.userState,"));
  assert.ok(raw.includes("c.account_name || c.accountName"));
  assert.ok(raw.includes("typeof o.p2TotalSpins === 'number' && typeof o.p2SpentSpins === 'number'"));
  assert.equal(stopRe.test('Để sử dụng tính năng, bạn cần liên kết tài khoản Garena với FC Online.'), true);
  assert.ok(raw.includes("const laterBtn = hit.el.querySelector && hit.el.querySelector('.swal2-cancel, .swal2-close');"));

  // v1.0.6 hardening: TOTY isSpinning (.isProcessing / disabled spin btn), user/rewards ignored from spin history,
  // Phase 2 p2TotalSpins priority, readMissionSpins for TOTY, and BILAC auto-expiry DOM/bundle fallback
  assert.ok(
    raw.includes("HOST === 'toty.fconline.garena.vn' && !!(document.querySelector('.isProcessing, [class*=\"_isProcessing_\"]') || document.querySelector('[class*=\"lucky-wheel__spin-actions\"] button:disabled'))"),
    'orchTick isSpinning must guard TOTY .isProcessing and disabled spin buttons',
  );
  assert.ok(
    raw.includes("HOST === 'toty.fconline.garena.vn' && typeof o.p2TotalSpins === 'number' && typeof o.p2SpentSpins === 'number' && o.p2TotalSpins > 0"),
    'netScanTurns must prioritize TOTY Phase 2 p2TotalSpins once Phase 2 starts',
  );
  assert.ok(
    raw.includes("document.querySelector('[class*=\"lucky-wheel__missions-count\"]')"),
    'readMissionSpins must read TOTY lucky-wheel__missions-count',
  );
  assert.ok(
    raw.includes("IS_TCSS_TPL || HOST === 'bilac.fconline.garena.vn' || HOST === 'typhu.fconline.garena.vn' || HOST === 'vqtg.fconline.garena.vn'"),
    'orchProbeCurrentExpired must include IS_TCSS_TPL (tcss + thangcap) and bilac.fconline.garena.vn in DOM/bundle date-range expiry fallback',
  );

  const ignoreReMatch = raw.match(/const IGNORE_URL_RE = (\/[\s\S]*?\/[a-z]*);/);
  const rewardReMatch = raw.match(/const REWARD_URL_RE = (\/[\s\S]*?\/[a-z]*);/);
  assert.ok(ignoreReMatch && rewardReMatch, 'IGNORE_URL_RE and REWARD_URL_RE must exist');
  const ignoreRe = new Function(`return ${ignoreReMatch[1]};`)() as RegExp;
  const rewardRe = new Function(`return ${rewardReMatch[1]};`)() as RegExp;
  assert.equal(
    ignoreRe.test('https://toty.fconline.garena.vn/api/app/user/rewards?sources=vote&sources=announce'),
    true,
    'Passive GET /api/app/user/rewards on TOTY must be ignored by spin history scanner',
  );
  assert.equal(
    !ignoreRe.test('https://toty.fconline.garena.vn/api/app/user/spin') &&
      rewardRe.test('https://toty.fconline.garena.vn/api/app/user/spin'),
    true,
    'POST /api/app/user/spin on TOTY must still be captured for spin reward history',
  );
});

test('v1.0.7 gates all idle auto-claims/missions behind isAutoWorkAllowed and implements safe TOTY auto-voting', () => {
  const { raw } = loadV221Helpers();
  const eventStatusSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/utils/eventStatus.ts'),
    'utf8',
  );

  // 1) Defaults must NOT auto-claim or auto-start on page load
  assert.ok(raw.includes('autoUpdate: false,'), 'DEFAULTS.autoUpdate must be false in v1.0.7');
  assert.ok(raw.includes('autoTurns: false,'), 'DEFAULTS.autoTurns must be false in v1.0.7');
  assert.ok(raw.includes('totyVote: true,'), 'DEFAULTS.totyVote must default true in v1.0.7');
  assert.ok(
    eventStatusSrc.includes("'tcss.fconline.garena.vn'"),
    'eventStatus.ts must include tcss.fconline.garena.vn',
  );
  const bdfStart = eventStatusSrc.indexOf('const BUNDLE_DATE_FALLBACK_HOSTS');
  const bdfBlock = eventStatusSrc.slice(bdfStart, bdfStart + 260);
  assert.ok(
    bdfBlock.includes("'tcss.fconline.garena.vn'"),
    'BUNDLE_DATE_FALLBACK_HOSTS must include tcss.fconline.garena.vn',
  );

  // 2) Structural idle guards across boot / mcFinish / missionCheckStart / tcssTick / ncssTick / doTick
  assert.ok(raw.includes('if (!fromUser && !isAutoWorkAllowed()) return;'));
  assert.ok(raw.includes('if (!((isOrchRunningNow() && ORCH.doMissions) || (S.autoOn && S.autoUpdate))) return;'));
  assert.ok(raw.includes('if (!MC.running && isAutoWorkAllowed() && (S.autoUpdate || isOrchRunningNow()) && siteAuthState() !== \'out\' && !mcBounceBlocked())'));
  assert.match(raw, /if\s*\(allowWork\)\s*\{\s*try\s*\{\s*ncssAuxTick\(now,\s*false\);\s*\}\s*catch\s*\(eNA\)\s*\{\}\s*\}/);
  assert.ok(raw.includes('if (!S.autoOn && allowOrchStart) {'));
  assert.ok(raw.includes('if (!S.autoOn && allowOrchStart && now >= (engine.gateAt || 0)'));
  assert.ok(raw.includes('if (!S.autoOn && isOrchRunningNow() && tr.found && tr.n !== null && tr.n > 0)'));

  // 3) Behavioral test of isAutoWorkAllowed()
  const fnMatch = raw.match(/function isOrchRunningNow\(\) \{[\s\S]*?\n  \}\n  function isAutoWorkAllowed\(\) \{[\s\S]*?\n  \}/);
  assert.ok(fnMatch, 'isOrchRunningNow & isAutoWorkAllowed must exist');
  const evalGate = (orchActive: boolean, autoOn: boolean) => {
    const fn = new Function('ORCH', 'S', `${fnMatch[0]}; return isAutoWorkAllowed();`);
    return fn({ active: orchActive }, { autoOn });
  };
  assert.equal(evalGate(false, false), false, 'Must block auto work when both ORCH and AUTO are OFF');
  assert.equal(evalGate(true, false), true, 'Must allow auto work when ORCH is ON');
  assert.equal(evalGate(false, true), true, 'Must allow auto work when AUTO is ON');

  // 4) Behavioral test of totyVoteTick safety (idle block, Point Shop block, already-voted detection, submit flow)
  const tvStart = raw.indexOf('const TOTY_FORMATIONS = {');
  const tvEnd = raw.indexOf("const NCSS_TAG = (HOST === 'dcss.fconline.garena.vn')");
  assert.ok(tvStart >= 0 && tvEnd > tvStart, 'TOTY auto-vote block must exist');
  const tvCode = raw.slice(tvStart, tvEnd);

  const makeTotyHarness = (opts: {
    allowWork: boolean;
    orchActive?: boolean;
    totyAutoVote?: boolean;
    totyVote?: boolean;
    swalText?: string;
    swalClass?: string;
    cntText?: string;
    confirmBtnVisible?: boolean;
  }) => {
    const clicks: string[] = [];
    const cfBtn = { id: 'swal-cf', text: 'Xác nhận' };
    const submitBtn = { id: 'submit-btn', text: 'XÁC NHẬN BÌNH CHỌN' };
    const sw = opts.swalText
      ? {
          text: opts.swalText,
          classList: { contains: (c: string) => (opts.swalClass || '').split(' ').includes(c) },
          querySelector: (sel: string) => (sel === '.swal2-confirm' ? cfBtn : null),
        }
      : null;
    const cntEl = opts.cntText ? { text: opts.cntText } : null;
    const doc = {
      querySelector: (sel: string) => {
        if (sel.includes('player-select__picked-count')) return cntEl;
        if (sel.includes('player-select__confirm-btn')) return opts.confirmBtnVisible ? submitBtn : null;
        return null;
      },
      querySelectorAll: () => [],
    };
    const fn = new Function(
      'HOST',
      'ORCH',
      'S',
      'MC',
      'engine',
      'document',
      'isAutoWorkAllowed',
      'isOrchRunningNow',
      'missionBoardScope',
      'siteAuthState',
      'swalPopup',
      'findConfirmIn',
      'visible',
      'isDisabled',
      'textOf',
      'classOf',
      'fireClick',
      'setStatus',
      'addLog',
      `${tvCode}\nreturn { totyVoteTick, TOTY_VOTE };`,
    );
    const res = fn(
      'toty.fconline.garena.vn',
      { active: !!opts.orchActive, totyAutoVote: opts.totyAutoVote ?? true },
      { totyVote: opts.totyVote ?? true, totyFormation: '4-3-3' },
      { running: false },
      { reloading: false },
      doc,
      () => opts.allowWork,
      () => !!opts.orchActive,
      () => null,
      () => 'in',
      () => sw,
      () => cfBtn,
      (el: unknown) => !!el,
      () => false,
      (el: { text?: string }) => el?.text || '',
      () => '',
      (el: { id?: string }) => clicks.push(el?.id || 'unknown'),
      () => {},
      () => {},
    ) as { totyVoteTick: (now: number) => boolean; TOTY_VOTE: { done: boolean } };
    return { ...res, clicks };
  };

  // Idle -> refuses to click anything
  const hIdle = makeTotyHarness({
    allowWork: false,
    swalText: 'Bạn có chắc chắn muốn gửi sơ đồ 4-3-3 và 11 cầu thủ này không?',
  });
  assert.equal(hIdle.totyVoteTick(10000), false);
  assert.deepEqual(hIdle.clicks, []);

  // Point Shop exchange dialog -> NEVER clicks
  const hShop = makeTotyHarness({
    allowWork: true,
    swalText: 'Bạn có chắc chắn muốn đổi điểm lấy gói cầu thủ này không?',
  });
  assert.equal(hShop.totyVoteTick(10000), false);
  assert.deepEqual(hShop.clicks, []);

  // Already submitted -> marks done without clicking
  const hDone = makeTotyHarness({
    allowWork: true,
    cntText: 'Bạn đã gửi bình chọn và không thể thay đổi.',
  });
  assert.equal(hDone.totyVoteTick(10000), false);
  assert.equal(hDone.TOTY_VOTE.done, true);
  assert.deepEqual(hDone.clicks, []);

  // 11/11 picked -> clicks submit button
  const hSubmit = makeTotyHarness({
    allowWork: true,
    cntText: 'Đã chọn 11/11 cầu thủ',
    confirmBtnVisible: true,
  });
  assert.equal(hSubmit.totyVoteTick(10000), true);
  assert.deepEqual(hSubmit.clicks, ['submit-btn']);

  // Valid lineup confirm Swal -> clicks confirm
  const hConfirm = makeTotyHarness({
    allowWork: true,
    swalText: 'Bạn có chắc chắn muốn gửi sơ đồ 4-3-3 và 11 cầu thủ này không?',
    swalClass: 'popup-lineup-confirm',
  });
  assert.equal(hConfirm.totyVoteTick(10000), true);
  assert.deepEqual(hConfirm.clicks, ['swal-cf']);

  // Success Swal -> marks done & clicks close
  const hSuccess = makeTotyHarness({
    allowWork: true,
    swalText: 'Bình chọn của bạn đã được gửi thành công.',
  });
  assert.equal(hSuccess.totyVoteTick(10000), true);
  assert.equal(hSuccess.TOTY_VOTE.done, true);
  assert.deepEqual(hSuccess.clicks, ['swal-cf']);
});

test('v1.0.8 prevents idle auto-claim/missions from persisted S flags, deadWatch, and predTick', () => {
  const { raw } = loadV221Helpers();

  // 1) sanitizeSettingsForStorage strips runtime flags (autoOn/predOn/pgPaused) while preserving user prefs
  const sanMatch = raw.match(/function sanitizeSettingsForStorage\(src\) \{[\s\S]*?\n  \}/);
  assert.ok(sanMatch, 'sanitizeSettingsForStorage must exist');
  const sanitizeSettingsForStorage = new Function(`${sanMatch[0]}; return sanitizeSettingsForStorage;`)() as (
    src: Record<string, unknown>,
  ) => Record<string, unknown>;
  const cleaned = sanitizeSettingsForStorage({
    autoOn: true,
    predOn: true,
    pgPaused: true,
    cssKill: true,
    delay: 160,
    totyVote: true,
  });
  assert.equal(cleaned.autoOn, false);
  assert.equal(cleaned.predOn, false);
  assert.equal(cleaned.pgPaused, false);
  assert.equal(cleaned.cssKill, true);
  assert.equal(cleaned.delay, 160);
  assert.equal(cleaned.totyVote, true);

  // 2) Boot + storage migration must wipe stale autoOn/autoUpdate/autoTurns/pgPaused and NEVER resurrect S.autoOn from pgPaused
  assert.ok(raw.includes('if (S.v108IdleFix !== 1)'), 'v108IdleFix one-time migration must exist');
  assert.ok(raw.includes('GM_setValue(HK(\'fco_ss_settings\'), sanitizeSettingsForStorage(S))'));
  assert.ok(!raw.includes('if (S.pgPaused && !S.autoOn) { S.pgPaused = false; S.autoOn = true;'), 'boot() must never resurrect S.autoOn from pgPaused');
  assert.ok(!raw.includes('S.autoUpdate = !!ORCH.doMissions;'), 'orchStart must not persist S.autoUpdate = true into idle settings');

  // 3) deadWatch, qbvAuxTick, eplPredTick, and predTick must all guard idle execution
  assert.ok(raw.includes('if (!isAutoWorkAllowed() && !S.predOn) return;'), 'deadWatch must do nothing when idle');
  assert.ok(raw.includes('if (!S.predOn && EPLP.mode === \'idle\') return;'), 'eplPredTick must not click popups when predOn is false');
  assert.ok(
    raw.includes("if (!S.predOn && !PRED.busy && !(HAS_IC && typeof ICP !== 'undefined' && ICP.mode !== 'idle') && !(HAS_EPL && typeof EPLP !== 'undefined' && EPLP.mode !== 'idle')) return;"),
    'predTick must exit immediately when idle',
  );
  assert.ok(raw.includes('if (c.checked && isAutoWorkAllowed()) missionCheckStart();'), 'autoUpdate checkbox must only start missions if auto work is allowed');
});

test('v1.0.8 cleanly resets runtime state on orchStart restart without reload and guards stale cross-tab stops', () => {
  const { raw } = loadV221Helpers();

  // 1) Pure cross-tab stop guard rejects stale !latest.active reads right after Start or older than startedAt
  const crossMatch = raw.match(/function shouldCrossTabStopOrch\(latest, localActive, startedAt, now\) \{[\s\S]*?\n  \}/);
  assert.ok(crossMatch, 'shouldCrossTabStopOrch must exist');
  const shouldCrossTabStopOrch = new Function(`${crossMatch[0]}; return shouldCrossTabStopOrch;`)() as (
    latest: Record<string, unknown> | null,
    localActive: boolean,
    startedAt: number,
    now: number,
  ) => boolean;

  const t0 = 1_700_000_000_000;
  // Stale write within 1500ms of clicking Start -> must NOT stop
  assert.equal(shouldCrossTabStopOrch({ active: false, updatedAt: t0 + 500 }, true, t0, t0 + 800), false);
  // Stale write with updatedAt <= startedAt even after 1500ms -> must NOT stop
  assert.equal(shouldCrossTabStopOrch({ active: false, updatedAt: t0 - 100 }, true, t0, t0 + 5000), false);
  assert.equal(shouldCrossTabStopOrch({ active: false, updatedAt: t0 }, true, t0, t0 + 5000), false);
  // Genuine newer stop from another tab after 1500ms -> MUST stop
  assert.equal(shouldCrossTabStopOrch({ active: false, updatedAt: t0 + 2000 }, true, t0, t0 + 2500), true);
  // Active in storage -> must NOT stop
  assert.equal(shouldCrossTabStopOrch({ active: true, updatedAt: t0 + 2000 }, true, t0, t0 + 2500), false);

  // 2) Behavioral test of resetLocalRuntimeForNewRun()
  const resetMatch = raw.match(/function resetLocalRuntimeForNewRun\(nowTs\) \{[\s\S]*?\n  \}\n\n  function orchStart/);
  assert.ok(resetMatch, 'resetLocalRuntimeForNewRun must exist right before orchStart');
  const resetCode = resetMatch[0].replace(/\n\n  function orchStart$/, '');

  const removedKeys: string[] = [];
  let bounceCleared = false;
  const MC = { running: true, done: true, phase: 'claim', tries: 9, updUsed: 2, gotClaims: 3, updAt: 999, sawBoard: true, updNoEffect: 2, retries: 4, claimedEls: new WeakSet<object>() };
  const dummyEl = {};
  MC.claimedEls.add(dummyEl);
  const engine = { noTurnHoldUntil: t0 + 600000, gateAt: t0 + 9000, deadClickStreak: 5, spinLockUntil: t0 + 9000, lastPlay: t0 - 50, eplBallSince: t0 - 50, lastPopupEl: dummyEl, popupRepeat: 4, reloading: true, lastProgress: 0 };
  const NET = { turns: 0, turnsAt: t0 - 1000, spinInFlight: 2 };
  const PG = { holdUntil: t0 + 60000, blocked: true, lastEl: dummyEl, noResume: true, triesEl: dummyEl, tries: 3, closeAt: t0 };
  const SKW = { noMoreUntil: t0 + 600000, allDoneAt: t0, phase: 'switch', blockSpin: true, switchTries: 3, deadline: t0 + 9000, endClean: { n: 5 } };
  const TOTY_VOTE = { done: true, attempts: 5, actAt: t0, lastKind: 'done' };
  const NCSS = { manualChecked: true, manualProbed: true, lastStatus: 'old', lastKey: 'old' };
  const TCSS = { giftCount: 3, recvTries: 4, lastKey: 'old', lastStatus: 'old' };
  const QBV = { auxAt: t0, at: t0 };
  const PRED = { cooldown: t0 + 60000, busy: true, step: 'sent', tabsTried: 3, errRun: 2 };
  const EPLP = { mode: 'sub', step: 'fill', autoSeq: 2, roundsTried: 4 };
  const ICP = { mode: 'side', step: 'fill', autoSeq: 2, sideIdx: 3 };
  const ORCH_RT = {
    loginClickSentAt: t0 - 1000,
    accSwitchInFlight: true,
    eplFreePointsTried: true,
    eplFreePointsAt: t0 - 1000,
    lastMilestoneClickAt: t0 - 500,
    cyberNavAt: t0 - 500,
    expiredChecked: true,
    zeroSince: t0 - 200,
    startedAutoHere: true,
    startedPredHere: true,
    lastTurns: 0,
    navSentAt: t0 - 100,
    navTarget: 'toty.fconline.garena.vn',
    lastActivityAt: 0,
  };

  const runReset = new Function(
    'MC', 'mcClearBounce', 'engine', 'NET', 'PG', 'SKW', 'TOTY_VOTE', 'NCSS', 'TCSS', 'QBV', 'PRED', 'EPLP', 'ICP', 'ORCH_RT', 'deadStore',
    `${resetCode}\nresetLocalRuntimeForNewRun(${t0});`,
  );
  runReset(
    MC, () => { bounceCleared = true; }, engine, NET, PG, SKW, TOTY_VOTE, NCSS, TCSS, QBV, PRED, EPLP, ICP, ORCH_RT,
    () => ({ removeItem: (k: string) => removedKeys.push(k) }),
  );

  assert.equal(MC.done, false, 'MC.done must be cleared on restart');
  assert.equal(MC.running, false);
  assert.equal(MC.retries, 0);
  assert.equal(MC.claimedEls.has(dummyEl), false, 'MC.claimedEls must be refreshed');
  assert.equal(bounceCleared, true);
  assert.equal(engine.noTurnHoldUntil, 0, 'engine.noTurnHoldUntil must be cleared so cards phase does not exit in 0.9s');
  assert.equal(engine.reloading, false);
  assert.equal(NET.turns, null, 'stale NET.turns=0 must be cleared');
  assert.equal(PG.holdUntil, 0, 'PG.holdUntil set by stopAuto must be cleared');
  assert.equal(SKW.noMoreUntil, 0);
  assert.equal(TOTY_VOTE.done, false);
  assert.equal(PRED.cooldown, 0);
  assert.equal(EPLP.mode, 'idle');
  assert.equal(ICP.mode, 'idle');
  assert.equal(ORCH_RT.loginClickSentAt, 0);
  assert.equal(ORCH_RT.startedAutoHere, false);
  assert.equal(ORCH_RT.lastActivityAt, t0);
  assert.deepEqual(removedKeys, ['fco_ss_orch_login']);

  // 3) orchStart must call resetLocalRuntimeForNewRun(now), set ORCH_RT.startedAt, and not skip missions via stale MC.done
  assert.ok(raw.includes('resetLocalRuntimeForNewRun(now);'));
  assert.ok(raw.includes('const skipMissionsNow = !ORCH.doMissions;'));
  assert.ok(raw.includes('ORCH_RT.startedAt = now;'));
});

test('v1.1.0 supports XMAS FEST 2026 (xmas) and Thăng Cấp Đỉnh Cao (thangcap) with strict paid/shop/voucher lockouts', () => {
  const { raw } = loadV221Helpers();

  // 1) Structural selectors & network turn parsing for XMAS & THANGCAP
  assert.ok(raw.includes("'xmas.fconline.garena.vn': ['button[class*=\"lucky-globe__play-one-btn\"]'"));
  assert.ok(raw.includes("'xmas.fconline.garena.vn': ['button[class*=\"lucky-globe__mission-btn\"]'"));
  assert.ok(raw.includes("'thangcap.fconline.garena.vn': ['[class*=\"spin-play\"] a[class*=\"spin-play__btn\"]']"));
  assert.ok(raw.includes("'thangcap.fconline.garena.vn': ['img[src*=\"btn-mission\"]']"));
  assert.ok(raw.includes("'free_spin'"), 'netScanTurns must scan free_spin for thangcap');
  assert.ok(raw.includes('\\bdisable\\b'), 'isDisabled must catch thangcap mid-spin standalone disable class');
  assert.ok(raw.includes("const recvEarly = !missionBoardScope()"), 'tcssTick must auto-dismiss holiday/reward modals before mission board');

  // 2) XMAS popup guards: allow pure reward modals, strictly block voucher/shop buy confirms
  const stopLineMatch = raw.match(/const STOP_RE = (\/.*\/[a-z]*);/);
  assert.ok(stopLineMatch, 'STOP_RE must exist');
  const stopRe = new Function(`return ${stopLineMatch[1]};`)() as RegExp;
  const pgStart = raw.indexOf('const PG_DANGER_CONFIRM_RE =');
  const pgEnd = raw.indexOf('function pgDismissSafeConfirm(el)');
  const xmasEval = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    'visible',
    'isDisabled',
    'textOf',
    `${raw.slice(pgStart, pgEnd)}\nreturn { isSafeRewardPopup, isSafeAutoDismissPopup };`,
  )(
    'xmas.fconline.garena.vn',
    false,
    stopRe,
    '.modal-received-gift',
    (t: string) => /unauthorized|hết phiên/i.test(t),
    () => true,
    () => false,
    (el: unknown) => String((el as { text?: string })?.text || ''),
  ) as {
    isSafeRewardPopup: (t: string, el?: unknown) => boolean;
    isSafeAutoDismissPopup: (t: string, el?: unknown) => boolean;
  };

  const xmasRewardModal = {
    matches: (sel: string) => sel.includes('modal-single-gift'),
    querySelector: () => null,
    querySelectorAll: () => [{ classList: { contains: () => false }, text: 'Xác nhận' }],
  };
  const xmasVoucherModal = {
    matches: (sel: string) => sel.includes('modal-voucher-received'),
    querySelector: () => null,
    querySelectorAll: () => [{ classList: { contains: () => false }, text: 'Dùng ngay' }],
  };
  const xmasBuyModal = {
    matches: (sel: string) => sel.includes('modal-confirm-buy'),
    querySelector: () => null,
    querySelectorAll: () => [{ classList: { contains: () => false }, text: 'Xác nhận' }],
  };

  assert.equal(xmasEval.isSafeRewardPopup('Chúc mừng bạn đã nhận được Gói cầu thủ 120+', xmasRewardModal), true);
  assert.equal(xmasEval.isSafeRewardPopup('Chúc mừng bạn đã nhận được Phiếu giảm giá 50% Dùng ngay', xmasVoucherModal), false);
  assert.equal(xmasEval.isSafeRewardPopup('Xác nhận mua gói quà Giáng Sinh?', xmasBuyModal), false);
  assert.equal(xmasEval.isSafeAutoDismissPopup('Bạn có chắc chắn muốn mua gói này tại Holiday Shop?', xmasBuyModal), false);
  assert.equal(xmasEval.isSafeAutoDismissPopup('Bạn chưa hoàn thành nhiệm vụ nào mới'), true);

  // 3) THANGCAP tcssFreeBtn behavioral test: clicks ONLY "Chơi miễn phí", strictly ignores paid 10FC/20FC and .disable buttons
  const tcssNormMatch = raw.match(/function tcssNorm\(s\) \{[\s\S]*?\n  \}/);
  const tcssFreeMatch = raw.match(/function tcssFreeBtn\(scope\) \{[\s\S]*?\n  \}/);
  assert.ok(tcssNormMatch && tcssFreeMatch, 'tcssNorm & tcssFreeBtn must exist');
  const isDisMatch = raw.match(/function isDisabled\(el\) \{[\s\S]*?\n  \}/);
  assert.ok(isDisMatch, 'isDisabled must exist');

  type MockAnchor = {
    id: string;
    className: string;
    spanClass: string;
    spanText: string;
    href?: string;
    parentElement?: { className: string } | null;
    querySelector: (sel: string) => { className: string; text: string } | null;
    getAttribute: (k: string) => string | null;
  };
  const makeBtn = (id: string, className: string, spanClass: string, spanText: string): MockAnchor => ({
    id,
    className,
    spanClass,
    spanText,
    parentElement: null,
    querySelector: (sel: string) => (sel.includes('free') && spanClass.includes('free') ? { className: spanClass, text: spanText } : null),
    getAttribute: (k: string) => (k === 'href' ? '#' : null),
  });

  const evalThangCapFree = (btns: MockAnchor[]) => {
    const fn = new Function(
      'HOST',
      'IS_TCSS_TPL',
      'S',
      'document',
      'classOf',
      'visible',
      'textOf',
      `${isDisMatch[0]}\n${tcssNormMatch[0]}\n${tcssFreeMatch[0]}\nreturn tcssFreeBtn();`,
    );
    return fn(
      'thangcap.fconline.garena.vn',
      true,
      { tcssPaid: false },
      { querySelectorAll: () => btns },
      (el: { className?: string }) => el?.className || '',
      () => true,
      (el: { text?: string; spanText?: string }) => el?.text ?? el?.spanText ?? '',
    ) as MockAnchor | null;
  };

  // Case A: First-pay mode with 10FC paid + free spin -> MUST pick ONLY btn-first-free
  const pickedFirst = evalThangCapFree([
    makeBtn('paid-10fc', '_spin-play__btn_1 _btn-first_1', '', '10FC'),
    makeBtn('free-1', '_spin-play__btn_1 _btn-first-free_1', '_free_1', 'Chơi miễn phí'),
  ]);
  assert.equal(pickedFirst?.id, 'free-1');

  // Case B: Zero free spins (only paid 20FC/190FC/900FC/1800FC) -> MUST return null!
  const pickedPaidOnly = evalThangCapFree([
    makeBtn('paid-20fc', '_spin-play__btn_1', '_paid_1', '20FC'),
    makeBtn('paid-190fc', '_spin-play__btn_1 _btn-10_1', '_paid_1', '190FC'),
  ]);
  assert.equal(pickedPaidOnly, null);

  // Case C: Mid-spin (.disable class on free button) -> MUST return null so it never double-clicks!
  const pickedSpinning = evalThangCapFree([
    makeBtn('free-spinning', '_spin-play__btn_1 _btn-first-free_1 disable', '_free_1', 'Chơi miễn phí'),
  ]);
  assert.equal(pickedSpinning, null);

  // Case D: Has 10 free spins -> prefers 1x btn-1 over btn-10
  const picked1x = evalThangCapFree([
    makeBtn('free-10', '_spin-play__btn_1 _btn-10_1', '_free_1', 'Chơi miễn phí'),
    makeBtn('free-1x', '_spin-play__btn_1', '_free_1', 'Chơi miễn phí'),
  ]);
  assert.equal(picked1x?.id, 'free-1x');
});





