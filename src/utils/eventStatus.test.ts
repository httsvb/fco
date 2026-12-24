import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyEventProbe, extractEventDateRangeFromText } from './eventStatus.ts';

const NOW = Date.parse('2026-12-01T14:00:00+07:00');

test('classifyEventProbe marks HTTP 403/404 sites as expired', () => {
  const res = classifyEventProbe({
    host: 'skht.fconline.garena.vn',
    rootStatus: 403,
    nowMs: NOW,
  });
  assert.equal(res.status, 'expired');
  assert.ok(res.reason.includes('403'));
});

test('classifyEventProbe handles /api/app/param active and expired dates', () => {
  const active = classifyEventProbe({
    host: 'allstar.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      current: '2026-12-01T14:00:00+07:00',
      startTime: '2026-10-30T00:00:00+07:00',
      endTime: '2026-12-08T00:00:00+07:00',
    },
    nowMs: NOW,
  });
  assert.equal(active.status, 'active');
  assert.equal(active.reason, 'Đang mở đến 08/12/2026');

  const dcssActive = classifyEventProbe({
    host: 'dcss.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      current: '2026-12-03T21:00:18+07:00',
      startTime: '2026-12-03T00:00:00+07:00',
      endTime: '2026-12-20T12:42:04+07:00',
    },
    nowMs: Date.parse('2026-12-03T21:00:18+07:00'),
  });
  assert.equal(dcssActive.status, 'active');
  assert.equal(dcssActive.reason, 'Đang mở đến 20/12/2026');

  const expired = classifyEventProbe({
    host: 'ngayhoi.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      current: '2026-12-01T14:00:00+07:00',
      startTime: '2026-11-19T00:00:00+07:00',
      endTime: '2026-11-30T23:59:59+07:00',
    },
    nowMs: NOW,
  });
  assert.equal(expired.status, 'expired');
  assert.equal(expired.reason, 'Hết hạn 30/11/2026');

  const totyActive = classifyEventProbe({
    host: 'toty.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      startTime: '2026-12-15T00:00:00+07:00',
      missionStopAt: '2027-01-22T23:59:59+07:00',
      phase2EndAt: null,
    },
    nowMs: Date.parse('2026-12-15T20:00:00+07:00'),
  });
  assert.equal(totyActive.status, 'active');
  assert.equal(totyActive.reason, 'Đang mở đến 22/01/2027');

  const totyExpired = classifyEventProbe({
    host: 'toty.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      startTime: '2026-12-15T00:00:00+07:00',
      missionStopAt: '2027-01-22T23:59:59+07:00',
      phase2EndAt: null,
    },
    nowMs: Date.parse('2027-01-23T01:00:00+07:00'),
  });
  assert.equal(totyExpired.status, 'expired');
  assert.equal(totyExpired.reason, 'Hết hạn 22/01/2027');
});

test('classifyEventProbe handles /api/user/get event_ended, EPL period, and bundle date fallback for typhu/vqtg', () => {
  const ended = classifyEventProbe({
    host: 'tcss.fconline.garena.vn',
    rootStatus: 200,
    userGetData: {
      status: 'fail',
      payload: { error_code: 'event_ended', message: 'Sự kiện đã kết thúc' },
    },
    nowMs: NOW,
  });
  assert.equal(ended.status, 'expired');

  const epl = classifyEventProbe({
    host: 'epl.fconline.garena.vn',
    rootStatus: 200,
    userGetData: {
      status: 'fail',
      payload: {
        event_started: 1,
        period: { start_date: '2026-08-07', end_date: '2027-01-03' },
      },
    },
    nowMs: NOW,
  });
  assert.equal(epl.status, 'active');
  assert.equal(epl.reason, 'Đang mở đến 03/01/2027');

  const typhuExpired = classifyEventProbe({
    host: 'typhu.fconline.garena.vn',
    rootStatus: 200,
    userGetData: { status: 'fail', payload: { event_started: 1 } },
    bundleStartDate: '2026-11-21',
    bundleEndDate: '2026-11-29',
    nowMs: NOW,
  });
  assert.equal(typhuExpired.status, 'expired');
  assert.equal(typhuExpired.reason, 'Hết hạn 29/11/2026');

  const vqtgExpired = classifyEventProbe({
    host: 'vqtg.fconline.garena.vn',
    rootStatus: 200,
    userGetData: { status: 'fail', payload: { error_code: 'not_logged_in' } },
    bundleStartDate: '2026-11-13',
    bundleEndDate: '2026-11-20',
    nowMs: NOW,
  });
  assert.equal(vqtgExpired.status, 'expired');
  assert.equal(vqtgExpired.reason, 'Hết hạn 20/11/2026');

  // If Garena re-opens VQTG with future dates, it flips back to active automatically
  const vqtgReopened = classifyEventProbe({
    host: 'vqtg.fconline.garena.vn',
    rootStatus: 200,
    userGetData: { status: 'fail', payload: { error_code: 'not_logged_in' } },
    bundleStartDate: '2026-12-01',
    bundleEndDate: '2026-12-15',
    nowMs: NOW,
  });
  assert.equal(vqtgReopened.status, 'active');
  assert.equal(vqtgReopened.reason, 'Đang mở đến 15/12/2026');
});

test('extractEventDateRangeFromText parses Vietnamese date ranges from minified JS bundles and rich-text rules', () => {
  assert.deepEqual(
    extractEventDateRangeFromText('children:"Từ 21/11/2026 đến 29/11/2026"'),
    { startDate: '2026-11-21', endDate: '2026-11-29' },
  );
  assert.deepEqual(
    extractEventDateRangeFromText('"T\\u1EEB ng\\xE0y 13.11 - 20.11.2026"'),
    { startDate: '2026-11-13', endDate: '2026-11-20' },
  );
  assert.deepEqual(
    extractEventDateRangeFromText('<p dir="ltr">Diễn ra từ: 02.12&nbsp; - 21.12.2026</p>'),
    { startDate: '2026-12-02', endDate: '2026-12-21' },
  );
  assert.equal(extractEventDateRangeFromText('không có ngày hết hạn'), null);
});

test('classifyEventProbe handles xmas.fconline.garena.vn (/api/app/param) and thangcap.fconline.garena.vn (bundle date range)', () => {
  const DEC24 = Date.parse('2026-12-24T20:00:00+07:00');
  const xmasActive = classifyEventProbe({
    host: 'xmas.fconline.garena.vn',
    rootStatus: 200,
    paramData: {
      startTime: '2026-12-22T00:00:00+07:00',
      endTime: '2027-01-05T23:59:59+07:00',
      missionStopAt: '2027-01-05T23:59:59+07:00',
    },
    nowMs: DEC24,
  });
  assert.equal(xmasActive.status, 'active');
  assert.equal(xmasActive.reason, 'Đang mở đến 05/01/2027');

  const thangCapActive = classifyEventProbe({
    host: 'thangcap.fconline.garena.vn',
    rootStatus: 200,
    userGetData: { status: 'fail', payload: { event_started: 1, error_code: 'not_logged_in' } },
    bundleStartDate: '2026-12-24',
    bundleEndDate: '2027-01-02',
    nowMs: DEC24,
  });
  assert.equal(thangCapActive.status, 'active');
  assert.equal(thangCapActive.reason, 'Đang mở đến 02/01/2027');

  const thangCapExpired = classifyEventProbe({
    host: 'thangcap.fconline.garena.vn',
    rootStatus: 200,
    userGetData: { status: 'fail', payload: { event_started: 1, error_code: 'not_logged_in' } },
    bundleStartDate: '2026-12-24',
    bundleEndDate: '2027-01-02',
    nowMs: Date.parse('2027-01-03T01:00:00+07:00'),
  });
  assert.equal(thangCapExpired.status, 'expired');
  assert.equal(thangCapExpired.reason, 'Hết hạn 02/01/2027');
});

