import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { EventStatusInfo } from './eventStatus.ts';
import {
  DEFAULT_ORCH_CONFIG,
  FCO_EVENTS,
  applyPreset,
  buildCustomizedUserscript,
  computeConfigSignature,
  filterExpiredFromQueue,
  getActiveHostsFromStatus,
  getEventEntryUrl,
  moveEventInQueue,
  toggleEventInQueue,
} from './orchestratorConfig.ts';

test('toggleEventInQueue adds, removes, and rejects invalid hosts', () => {
  const initial = ['allstar.fconline.garena.vn', 'epl.fconline.garena.vn'];
  const removed = toggleEventInQueue(initial, 'epl.fconline.garena.vn');
  assert.deepEqual(removed, ['allstar.fconline.garena.vn']);

  const added = toggleEventInQueue(removed, 'typhu.fconline.garena.vn');
  assert.deepEqual(added, ['allstar.fconline.garena.vn', 'typhu.fconline.garena.vn']);

  const ignored = toggleEventInQueue(added, 'evil.example.com');
  assert.deepEqual(ignored, added);
});

test('moveEventInQueue reorders safely within bounds', () => {
  const queue = [
    'allstar.fconline.garena.vn',
    'epl.fconline.garena.vn',
    'typhu.fconline.garena.vn',
  ];
  assert.deepEqual(moveEventInQueue(queue, 'allstar.fconline.garena.vn', 'up'), queue);
  assert.deepEqual(moveEventInQueue(queue, 'typhu.fconline.garena.vn', 'up'), [
    'allstar.fconline.garena.vn',
    'typhu.fconline.garena.vn',
    'epl.fconline.garena.vn',
  ]);
  assert.deepEqual(moveEventInQueue(queue, 'allstar.fconline.garena.vn', 'down'), [
    'epl.fconline.garena.vn',
    'allstar.fconline.garena.vn',
    'typhu.fconline.garena.vn',
  ]);
});

test('filterExpiredFromQueue and applyPreset exclude expired events', () => {
  const statusMap: Record<string, EventStatusInfo> = {
    'allstar.fconline.garena.vn': {
      host: 'allstar.fconline.garena.vn',
      status: 'active',
      reason: 'Đang mở đến 08/12/2026',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
    'qbv.fconline.garena.vn': {
      host: 'qbv.fconline.garena.vn',
      status: 'expired',
      reason: 'Hết hạn 29/10/2026',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
  };

  assert.deepEqual(
    filterExpiredFromQueue(['allstar.fconline.garena.vn', 'qbv.fconline.garena.vn'], statusMap),
    ['allstar.fconline.garena.vn'],
  );
  assert.deepEqual(applyPreset('active-only', statusMap), ['allstar.fconline.garena.vn']);
  assert.equal(applyPreset('all', statusMap).length, FCO_EVENTS.length);
  assert.equal(applyPreset('none', statusMap).length, 0);
});

test('active general events (xmas, thangcap, toty, epl, skht) default ON while expired (dcss, legends, tcss, fcpro, bilac, allstar, ngayhoi, typhu, vqtg) & opt-in sites stay OFF by default', () => {
  const optInHosts = [
    'fcohub.fconline.garena.vn',
    'hocvien.fconline.garena.vn',
    'cyber.fconline.garena.vn',
  ];
  assert.ok(DEFAULT_ORCH_CONFIG.queue.includes('xmas.fconline.garena.vn'));
  assert.ok(DEFAULT_ORCH_CONFIG.queue.includes('thangcap.fconline.garena.vn'));
  assert.ok(DEFAULT_ORCH_CONFIG.queue.includes('toty.fconline.garena.vn'));
  assert.ok(DEFAULT_ORCH_CONFIG.queue.includes('epl.fconline.garena.vn'));
  assert.ok(DEFAULT_ORCH_CONFIG.queue.includes('skht.fconline.garena.vn'));
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('dcss.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('legends.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('tcss.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('fcpro.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('bilac.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('allstar.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('ngayhoi.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('typhu.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.queue.includes('vqtg.fconline.garena.vn'), false);
  assert.equal(DEFAULT_ORCH_CONFIG.totyAutoVote, true);
  for (const host of optInHosts) {
    assert.equal(DEFAULT_ORCH_CONFIG.queue.includes(host), false);
  }

  const allActiveMap: Record<string, EventStatusInfo> = {
    'skht.fconline.garena.vn': {
      host: 'skht.fconline.garena.vn',
      status: 'active',
      reason: 'Đang mở đến 24/12/2026',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
    'fcohub.fconline.garena.vn': {
      host: 'fcohub.fconline.garena.vn',
      status: 'active',
      reason: 'Đang mở',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
    'hocvien.fconline.garena.vn': {
      host: 'hocvien.fconline.garena.vn',
      status: 'active',
      reason: 'Đang mở',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
    'cyber.fconline.garena.vn': {
      host: 'cyber.fconline.garena.vn',
      status: 'active',
      reason: 'Đang mở',
      startTime: null,
      endTime: null,
      checkedAt: 1,
    },
  };

  const activeHosts = getActiveHostsFromStatus(allActiveMap);
  assert.ok(activeHosts.includes('skht.fconline.garena.vn'));
  for (const host of optInHosts) {
    assert.equal(activeHosts.includes(host), false);
    assert.equal(applyPreset('active-only', allActiveMap).includes(host), false);
    assert.equal(applyPreset('free-only', allActiveMap).includes(host), false);
    assert.equal(applyPreset('with-pred', allActiveMap).includes(host), false);
    // Still manually toggleable when user opts in
    assert.ok(toggleEventInQueue(activeHosts, host).includes(host));
  }
});

test('buildCustomizedUserscript injects valid JS (including Multi-Acc list) into real v1.0 userscript and resolves CYBER /missions-cyber entry URL', () => {
  assert.equal(getEventEntryUrl('cyber.fconline.garena.vn'), 'https://cyber.fconline.garena.vn/missions-cyber');
  assert.equal(getEventEntryUrl('dcss.fconline.garena.vn'), 'https://dcss.fconline.garena.vn/');
  const scriptPath = path.resolve(process.cwd(), 'public/assets/aistudio/fc_9b29d545.txt');
  const template = fs.readFileSync(scriptPath, 'utf8');

  assert.equal(DEFAULT_ORCH_CONFIG.waitPageLoad, true);
  assert.equal(DEFAULT_ORCH_CONFIG.multiAccEnabled, false);
  assert.deepEqual(DEFAULT_ORCH_CONFIG.accounts, []);

  const customConfig = {
    ...DEFAULT_ORCH_CONFIG,
    queue: ['epl.fconline.garena.vn', 'allstar.fconline.garena.vn'],
    waitPageLoad: true,
    doPred: false,
    autoFilterExpired: true,
    maxMinPerSite: 8,
    loopMinutes: 0,
    autoStartOnBoot: true,
    multiAccEnabled: true,
    accounts: [
      { u: 'demo_acc_1', p: 'secret1', on: true },
      { u: 'demo_acc_2', p: 'secret2', on: false },
    ],
  };

  const generated = buildCustomizedUserscript(template, customConfig);
  const expectedSig = computeConfigSignature(customConfig);

  assert.equal(getEventEntryUrl('xmas.fconline.garena.vn'), 'https://xmas.fconline.garena.vn/');
  assert.equal(getEventEntryUrl('thangcap.fconline.garena.vn'), 'https://thangcap.fconline.garena.vn/');
  assert.equal(getEventEntryUrl('toty.fconline.garena.vn'), 'https://toty.fconline.garena.vn/');
  assert.ok(expectedSig.startsWith('v1.1.0-'));
  assert.ok(generated.includes(expectedSig));
  assert.ok(generated.includes('"waitPageLoad": true'));
  assert.ok(generated.includes('"totyAutoVote": true'));
  assert.ok(generated.includes('"autoFilterExpired": true'));
  assert.ok(generated.includes('"loopMinutes": 0'));
  assert.ok(generated.includes('"multiAccEnabled": true'));
  assert.ok(generated.includes('"demo_acc_1"'));
  assert.ok(generated.includes('"demo_acc_2"'));
  assert.ok(
    generated.indexOf('"epl.fconline.garena.vn"') <
      generated.indexOf('"allstar.fconline.garena.vn"'),
  );

  assert.doesNotThrow(() => new Function(generated));
});
