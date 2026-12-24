import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  formatBytes,
  getSliceWindow,
  parseUserscriptMeta,
  searchLines,
} from './scriptParser.ts';

test('parseUserscriptMeta parses real v1.0 AUTO SỰ KIỆN FCO userscript header and GitHub Violentmonkey auto-update parity', () => {
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const rootUserJsPath = path.resolve(process.cwd(), 'auto-su-kien-fco.user.js');
  const content = fs.readFileSync(scriptPath, 'utf8');
  const rootContent = fs.readFileSync(rootUserJsPath, 'utf8');
  assert.equal(rootContent, content, 'Root auto-su-kien-fco.user.js must stay byte-for-byte synced with public/assets/aistudio/fc_9b29d545.txt');
  const meta = parseUserscriptMeta(content);

  assert.equal(meta.version, '1.1.0');
  assert.equal(meta.downloadUrl, 'https://raw.githubusercontent.com/httsvb/fco/main/auto-su-kien-fco.user.js');
  assert.equal(meta.updateUrl, 'https://raw.githubusercontent.com/httsvb/fco/main/auto-su-kien-fco.user.js');
  assert.equal(meta.author, 'Super Z');
  assert.ok(content.includes('function isAutoWorkAllowed('));
  assert.ok(content.includes('function sanitizeSettingsForStorage('));
  assert.ok(content.includes('function shouldCrossTabStopOrch('));
  assert.ok(content.includes('function resetLocalRuntimeForNewRun('));
  assert.ok(content.includes('function totyVoteTick('));
  assert.ok(content.includes('function eplTeamModalOpen('));
  assert.ok(content.includes('function eplTeamTick('));
  assert.ok(content.includes('function shouldClickEplFreePoints('));
  assert.ok(content.includes('const SCRIPT_VER ='));
  assert.ok(content.includes('const IS_TCSS_TPL ='));
  assert.ok(content.includes('function orchAccountSwitchDecision('));
  assert.ok(content.includes('function orchAdvanceAccount('));
  assert.ok(meta.name.includes('AUTO SỰ KIỆN FCO'));
  assert.ok(meta.name.includes('XMAS'));
  assert.ok(meta.name.includes('THANGCAP'));
  assert.ok(meta.name.includes('TOTY'));
  assert.ok(meta.name.includes('SKHT'));
  assert.ok(meta.name.includes('EPL'));
  assert.ok(meta.matches.includes('https://xmas.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://thangcap.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://toty.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://dcss.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://legends.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://allstar.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://ngayhoi.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://fcohub.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://hocvien.fconline.garena.vn/*'));
  assert.ok(meta.matches.includes('https://cyber.fconline.garena.vn/*'));
  assert.ok(content.includes('function evaluatePageReady('));
  assert.ok(content.includes('function checkPageReady('));
  assert.ok(content.includes('function animIsGsapTicker('));
  assert.ok(content.includes('function legendsModalOpen('));
  assert.ok(content.includes('function legendsTick('));
  assert.ok(content.includes('function orchAuthDecision('));
  assert.ok(content.includes('function eplIngestLivePayload('));
  assert.ok(content.includes('function eplPredictMatch('));
  assert.ok(content.includes('function isEplSpinningDom()'));
  assert.ok(content.includes('function isEventEndedApiMessage('));
  assert.ok(content.includes('function orchCardsShouldExit('));
  assert.ok(content.includes('function orchPredShouldExit('));
  assert.ok(content.includes('function siteAuthState()'));
  assert.ok(content.includes('function netScanAuth('));
  assert.ok(content.includes("const HIST_KEY = 'fco_ss_history_all_v1';"));
  assert.ok(content.includes('function isValidCardEntry('));
  assert.ok(content.includes('function cleanHistText('));
  assert.ok(content.includes('function syncHistFromGM('));
  assert.ok(content.includes('function isSafeAutoDismissPopup('));
  assert.ok(content.includes('function isSafeRewardPopup('));
  assert.ok(content.includes('mission-turns-today'));
  assert.ok(meta.lineCount > 10000);
  assert.ok(meta.byteSize > 600000);
});

test('searchLines finds case-insensitive matches and respects limit', () => {
  const lines = [
    '// @match https://allstar.fconline.garena.vn/*',
    'const HAS_ALLSTAR = !!FE.allstar;',
    'const ORCH_DEFAULTS = {};',
    'const OTHER = 1;',
  ];
  const res = searchLines(lines, 'allstar', 1);
  assert.equal(res.totalMatches, 2);
  assert.equal(res.hits.length, 1);
  assert.equal(res.hits[0].lineNumber, 1);
});

test('getSliceWindow clamps page bounds properly', () => {
  const w1 = getSliceWindow(1000, 0, 250);
  assert.deepEqual(w1, { startIndex: 0, endIndex: 250, page: 1, totalPages: 4 });

  const w2 = getSliceWindow(1000, 99, 250);
  assert.deepEqual(w2, { startIndex: 750, endIndex: 1000, page: 4, totalPages: 4 });
});

test('formatBytes formats B, KB, and MB cleanly', () => {
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
  assert.equal(formatBytes(1024 * 1024 * 1.5), '1.50 MB');
});
