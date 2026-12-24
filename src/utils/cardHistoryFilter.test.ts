import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function loadHistoryHelpers() {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const src = fs.readFileSync(scriptPath, 'utf8');
  const start = src.indexOf('const HIST_KEY = ');
  const end = src.indexOf('  const HIST = [];', start);
  assert.ok(start > 0 && end > start, 'Expected history helper block in userscript');

  const block = src.slice(start, end);
  const factory = new Function(
    'HOST',
    'SITE_NAME',
    'STOP_RE',
    'isDeadSessionText',
    `${block}\nreturn { HIST_KEY, cleanHistText, normHistText, isValidCardEntry, histNormalizeItem, histMergeList, histSiteInfo };`,
  );

  const stopRe = /hết lượt|không đủ lượt|không có lượt/i;
  const isDead = (t: string) => /unauthorized|hết phiên/i.test(String(t || ''));
  return factory('vqtg.fconline.garena.vn', 'VQTG', stopRe, isDead);
}

test('cleanHistText strips close symbols, notification headers, redundant leading 1 before BP, and trailing CTAs', () => {
  const { cleanHistText } = loadHistoryHelpers();

  assert.equal(cleanHistText('BẠN NHẬN ĐƯỢC 1 30,000,000 BP'), '30,000,000 BP');
  assert.equal(
    cleanHistText('× CHÚC MỪNG BẠN ĐÃ NHẬN ĐƯỢC: Gói Cầu Thủ ICON 112+ x1 Xác nhận'),
    'Gói Cầu Thủ ICON 112+ x1',
  );
  assert.equal(cleanHistText('BẠN NHẬN ĐƯỢC 1 Vé Quay Đặc Biệt Đóng'), '1 Vé Quay Đặc Biệt');
  assert.equal(
    cleanHistText('× THÔNG BÁO Hiện không thể thực hiện, vui lòng thử lại sau [error_time_invalid]'),
    'Hiện không thể thực hiện, vui lòng thử lại sau [error_time_invalid]',
  );
});

test('isValidCardEntry rejects error popups, system notices, missions, and unrelated alerts', () => {
  const { isValidCardEntry } = loadHistoryHelpers();

  const junkCases = [
    '× THÔNG BÁO Hiện không thể thực hiện, vui lòng thử lại sau [error_time_invalid]',
    'THÔNG BÁO Đã xảy ra lỗi, vui lòng thử lại sau',
    'An error occurred: Unauthorized',
    'Chưa đến thời gian nhận quà',
    'Sự kiện đã kết thúc',
    'Bạn không có lượt mở quà',
    'Hết lượt chơi miễn phí',
    'Chắc chắn với dự đoán này?',
    'Dự đoán thành công',
    'Cập nhật nhiệm vụ thành công',
    'Nhiệm vụ hằng ngày: Đăng nhập vào game 0/1',
    'THÔNG BÁO Bảo trì hệ thống từ 00:00 đến 02:00',
    'Vui lòng xoay ngang màn hình để tiếp tục',
    'Xác nhận quay 20 FC để nhận lượt quay trả phí?',
    'Bạn có muốn dùng 50 MC để mở thêm lượt?',
    'THÔNG BÁO',
    '×',
    'Đang tải...',
  ];

  for (const text of junkCases) {
    assert.equal(
      isValidCardEntry(text, [], { isNet: false, isExplicitReward: false }),
      false,
      `Should reject generic junk: ${text}`,
    );
    assert.equal(
      isValidCardEntry(text, ['https://cdn.example.com/error.png'], { isNet: false, isExplicitReward: true }),
      false,
      `Should reject junk even inside explicit reward modal: ${text}`,
    );
  }
});

test('isValidCardEntry accepts genuine cards and rewards across all FCO events', () => {
  const { isValidCardEntry } = loadHistoryHelpers();

  const validCards = [
    'BẠN NHẬN ĐƯỢC 1 30,000,000 BP',
    'Chúc mừng bạn đã nhận được Gói Cầu Thủ ICON 112+ x1',
    'Gói Siêu Sao 25TS 110+',
    'Thẻ 110+ Tất Cả Các Mùa',
    '500,000,000 BP',
    '1,000 FC',
    'Hộp Quà May Mắn All-Star',
    'Mảnh Ghép HLV x2',
    'Phiếu Dự Đoán +3',
  ];

  for (const text of validCards) {
    assert.equal(
      isValidCardEntry(text, [], { isNet: false, isExplicitReward: false }),
      true,
      `Should accept valid card/reward: ${text}`,
    );
  }
});

test('histMergeList purges legacy junk and unifies valid cards across multiple events', () => {
  const { HIST_KEY, histMergeList } = loadHistoryHelpers();
  assert.equal(HIST_KEY, 'fco_ss_history_all_v1');

  const legacyVqtg = [
    {
      t: 1795850000000,
      text: '× THÔNG BÁO Hiện không thể thực hiện, vui lòng thử lại sau [error_time_invalid]',
      imgs: [],
      host: 'vqtg.fconline.garena.vn',
    },
    {
      t: 1795849000000,
      text: 'BẠN NHẬN ĐƯỢC 1 30,000,000 BP',
      imgs: ['https://cdn.vn.garenanow.com/web/fo4vn/bp.png'],
      host: 'vqtg.fconline.garena.vn',
    },
  ];
  const legacyAllstar = [
    {
      t: 1795851000000,
      text: 'Gói Cầu Thủ ICON 112+ x1',
      imgs: ['https://cdn.vn.garenanow.com/web/fo4vn/icon.png'],
      host: 'allstar.fconline.garena.vn',
    },
  ];

  const merged = histMergeList(legacyVqtg, legacyAllstar, 'allstar.fconline.garena.vn');
  assert.equal(merged.length, 2);
  assert.equal(merged[0].code, 'ALLSTAR');
  assert.equal(merged[0].text, 'Gói Cầu Thủ ICON 112+ x1');
  assert.equal(merged[1].code, 'VQTG');
  assert.equal(merged[1].text, '30,000,000 BP');
});

test('isSafeAutoDismissPopup allows harmless error/notice popups and protects paid/vote/predict/dead-session dialogs', () => {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const src = fs.readFileSync(scriptPath, 'utf8');
  const start = src.indexOf('const PG_DANGER_CONFIRM_RE =');
  const end = src.indexOf('  function pgDismissSafeConfirm(', start);
  assert.ok(start > 0 && end > start, 'Expected isSafeAutoDismissPopup block in userscript');

  const block = src.slice(start, end);
  const factory = new Function(
    'HOST',
    'IS_TCSS_TPL',
    'STOP_RE',
    'PG_TCSS_RESULT_SEL',
    'isDeadSessionText',
    `${block}\nreturn { isSafeAutoDismissPopup };`,
  );
  const stopRe = /hết lượt|không đủ lượt|không có lượt/i;
  const isDead = (t: string) => /unauthorized|hết phiên/i.test(String(t || ''));
  const { isSafeAutoDismissPopup } = factory('vqtg.fconline.garena.vn', false, stopRe, '.modal-select', isDead);

  assert.equal(
    isSafeAutoDismissPopup('THÔNG BÁO Hiện không thể thực hiện, vui lòng thử lại sau [error_time_invalid] XÁC NHẬN', null),
    true,
  );
  assert.equal(isSafeAutoDismissPopup('Bạn không có lượt mở quà XÁC NHẬN', null), true);
  assert.equal(isSafeAutoDismissPopup('THÔNG BÁO Đã xảy ra lỗi, vui lòng thử lại sau OK', null), true);
  assert.equal(isSafeAutoDismissPopup('Sự kiện đã kết thúc XÁC NHẬN', null), true);
  assert.equal(isSafeAutoDismissPopup('Cập nhật nhiệm vụ thành công OK', null), true);

  assert.equal(isSafeAutoDismissPopup('Xác nhận quay 20 FC để nhận quà?', null), false);
  assert.equal(isSafeAutoDismissPopup('Dùng 3 phiếu để bình chọn cầu thủ này?', null), false);
  assert.equal(isSafeAutoDismissPopup('Xác nhận đổi quà bằng điểm tích lũy', null), false);
  assert.equal(isSafeAutoDismissPopup('Bạn có chắc chắn với dự đoán này?', null), false);
  assert.equal(isSafeAutoDismissPopup('THÔNG BÁO An error occurred: Unauthorized', null), false);
});

test('v2.1.6 orchestrator decision helpers prevent false expiry and premature skipping', () => {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const src = fs.readFileSync(scriptPath, 'utf8');
  const start = src.indexOf('/* __FCO_ORCH_DECISION_START__ */');
  const end = src.indexOf('/* __FCO_ORCH_DECISION_END__ */', start);
  assert.ok(start > 0 && end > start, 'Expected orchestrator decision helper block in userscript');

  const block = src.slice(start, end);
  const factory = new Function(
    `${block}\nreturn { isEventEndedApiMessage, orchCardsShouldExit, orchPredShouldExit };`,
  );
  const { isEventEndedApiMessage, orchCardsShouldExit, orchPredShouldExit } = factory();

  // 1) Session/token expiry must NEVER mark an active event as expired
  assert.equal(isEventEndedApiMessage('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại'), false);
  assert.equal(isEventEndedApiMessage('Token đã hết hạn'), false);
  assert.equal(isEventEndedApiMessage('Mã code đã hết hạn sử dụng'), false);
  assert.equal(isEventEndedApiMessage('Sự kiện đã kết thúc'), true);
  assert.equal(isEventEndedApiMessage('Chương trình đã hết hạn tham gia'), true);

  // 2) Phase B (cards) must NEVER skip while turns > 0, spinning, popup open, or SPA still hydrating
  const baseCard = {
    skhtBusy: false,
    isSpinning: false,
    hasPopup: false,
    mcRunning: false,
    hasMilestoneClaim: false,
    turns: 2 as number | null,
    noTurnHold: false,
    hasPlayBtn: true,
    autoOn: true,
    claimOnly: false,
    pageAge: 10000,
    phaseElapsed: 8000,
    idleAfterActivity: 8000,
  };
  assert.equal(orchCardsShouldExit(baseCard), false);
  // 0 turns immediately after page boot (< 3.5s) -> wait for SPA hydration
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: 0, pageAge: 1800, phaseElapsed: 2200, idleAfterActivity: 2000 }), false);
  // 0 turns while milestone reward is claimable -> stay to claim
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: 0, hasMilestoneClaim: true }), false);
  // 0 turns while popup or flying ball still active -> stay
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: 0, isSpinning: true }), false);
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: 0, hasPopup: true }), false);
  // 0 turns stably after hydration & post-mission settle (>= 2.8s phase / >= 2.0s idle) -> exit cleanly
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: 0, pageAge: 6000, phaseElapsed: 3000, idleAfterActivity: 2200 }), true);
  // Slow mobile SPA hydration (turns=null, !hasPlayBtn at 2s) -> must NOT skip early
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: null, hasPlayBtn: false, autoOn: false, pageAge: 2500, phaseElapsed: 1500, idleAfterActivity: 1500 }), false);
  // Claim-only host (fcohub/hocvien/cyber) -> exits promptly once missions/claims finish
  assert.equal(orchCardsShouldExit({ ...baseCard, turns: null, hasPlayBtn: false, autoOn: false, claimOnly: true, pageAge: 2000, phaseElapsed: 1000, idleAfterActivity: 700 }), true);

  // 3) Phase C (pred) must NOT cut off EPL/ALLSTAR after 1.8s while scanning/stepping rounds
  assert.equal(
    orchPredShouldExit({
      startedPredHere: true,
      predOn: true,
      phaseElapsed: 2500,
      longCooldown: false,
      isStructuredPred: true,
      structuredMode: 'match',
      predBusy: false,
      idleMs: 2200,
    }),
    false,
  );
  // Exits immediately once EPLP/ICP finishes and sets longCooldown (60s)
  assert.equal(
    orchPredShouldExit({
      startedPredHere: true,
      predOn: true,
      phaseElapsed: 1500,
      longCooldown: true,
      isStructuredPred: true,
      structuredMode: 'match',
      predBusy: false,
      idleMs: 200,
    }),
    true,
  );
});

test('v2.1.7 preserves all 4 rewards when 4 spins contain duplicate cards within 2 seconds and extracts EPL product_name', () => {
  const { histMergeList } = loadHistoryHelpers();
  const baseT = 1796100000100;

  // Simulate 4 spins on EPL within 800ms where 2 spins drop the exact same card pack
  const fourSpins = [
    {
      t: baseT,
      text: 'Gói 108+ Các Mùa',
      imgs: ['https://cdn.vn.garenanow.com/epl/pack108.png'],
      uid: 'net_1796100000100_1_ab12_0',
      src: 'api',
      host: 'epl.fconline.garena.vn',
    },
    {
      t: baseT + 200,
      text: '30,000,000 BP',
      imgs: ['https://cdn.vn.garenanow.com/epl/bp.png'],
      uid: 'net_1796100000300_2_cd34_0',
      src: 'api',
      host: 'epl.fconline.garena.vn',
    },
    {
      t: baseT + 500,
      text: 'Gói 108+ Các Mùa',
      imgs: ['https://cdn.vn.garenanow.com/epl/pack108.png'],
      uid: 'net_1796100000600_3_ef56_0',
      src: 'api',
      host: 'epl.fconline.garena.vn',
    },
    {
      t: baseT + 750,
      text: 'Gói ICON 116+',
      imgs: ['https://cdn.vn.garenanow.com/epl/icon116.png'],
      uid: 'net_1796100000850_4_gh78_0',
      src: 'api',
      host: 'epl.fconline.garena.vn',
    },
  ];

  const merged = histMergeList(fourSpins, [], 'epl.fconline.garena.vn');
  assert.equal(merged.length, 4, 'All 4 spins must be preserved even when 2 share the same card name within 2s');

  // Verify real netExtractRewards extracts EPL product_name payloads (both single & 4x)
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const src = fs.readFileSync(scriptPath, 'utf8');
  const start = src.indexOf('function netExtractRewards(');
  const end = src.indexOf('let netRewardSeq = 0;', start);
  assert.ok(start > 0 && end > start, 'Expected netExtractRewards in userscript');

  const extractFn = new Function(`${src.slice(start, end)}\nreturn netExtractRewards;`)();
  const eplPayload = {
    status: 'successful',
    payload: {
      rewards: [
        { product_name: 'Gói 108+ Các Mùa', image: 'https://cdn.vn.garenanow.com/a.png' },
        { product_name: 'Gói 108+ Các Mùa', image: 'https://cdn.vn.garenanow.com/a.png' },
        { product_name: '30,000,000 BP', image: 'https://cdn.vn.garenanow.com/b.png' },
        { product_name: 'Gói 116+ Các Mùa', image: 'https://cdn.vn.garenanow.com/c.png' },
      ],
    },
  };
  const extracted: Array<{ text: string; imgs: string[] }> = [];
  extractFn(eplPayload, extracted, 0, false);
  assert.equal(extracted.length, 4);
  assert.equal(extracted[0].text, 'Gói 108+ Các Mùa');
  assert.equal(extracted[1].text, 'Gói 108+ Các Mùa');
  assert.equal(extracted[2].text, '30,000,000 BP');
  assert.equal(extracted[3].text, 'Gói 116+ Các Mùa');
});


