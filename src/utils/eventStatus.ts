export type EventLifecycle = 'active' | 'expired' | 'upcoming' | 'unknown';

export interface EventStatusInfo {
  host: string;
  status: EventLifecycle;
  reason: string;
  startTime: string | null;
  endTime: string | null;
  checkedAt: number;
}

export interface ProbePayload {
  host: string;
  rootStatus: number;
  paramData?: Record<string, unknown> | null;
  userGetData?: Record<string, unknown> | null;
  bundleStartDate?: string | null;
  bundleEndDate?: string | null;
  nowMs?: number;
}

export const ALLOWED_EVENT_HOSTS: readonly string[] = [
  'xmas.fconline.garena.vn',
  'thangcap.fconline.garena.vn',
  'toty.fconline.garena.vn',
  'dcss.fconline.garena.vn',
  'legends.fconline.garena.vn',
  'ngayhoi.fconline.garena.vn',
  'allstar.fconline.garena.vn',
  'skht.fconline.garena.vn',
  'cvvn.fconline.garena.vn',
  'epl.fconline.garena.vn',
  'ic26.fconline.garena.vn',
  'fcpro.fconline.garena.vn',
  'ncss.fconline.garena.vn',
  'qbv.fconline.garena.vn',
  'tcss.fconline.garena.vn',
  'typhu.fconline.garena.vn',
  'bilac.fconline.garena.vn',
  'sieuxoay.fconline.garena.vn',
  'vqtg.fconline.garena.vn',
  'fcohub.fconline.garena.vn',
  'hocvien.fconline.garena.vn',
  'cyber.fconline.garena.vn',
];

const ALLOWED_SET = new Set(ALLOWED_EVENT_HOSTS);

function formatDateVi(isoOrDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoOrDate.trim());
  if (m) return `${m[3]}/${m[2]}/${m[1]}`;
  const ts = Date.parse(isoOrDate);
  if (!Number.isFinite(ts)) return isoOrDate;
  const d = new Date(ts);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function parseEndTimestamp(raw: string): number {
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) {
    return Date.parse(`${raw.trim()}T23:59:59+07:00`);
  }
  return Date.parse(raw);
}

function parseStartTimestamp(raw: string): number {
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw.trim())) {
    return Date.parse(`${raw.trim()}T00:00:00+07:00`);
  }
  return Date.parse(raw);
}

function toIsoDate(dayStr: string, monthStr: string, yearStr: string): string | null {
  const d = Number(dayStr);
  const m = Number(monthStr);
  const y = Number(yearStr);
  if (!Number.isInteger(d) || !Number.isInteger(m) || !Number.isInteger(y)) return null;
  if (y < 2024 || y > 2036 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function extractEventDateRangeFromText(
  text: string,
): { startDate: string | null; endDate: string | null } | null {
  if (!text) return null;
  // Unescape \uXXXX, \xXX, and HTML entities commonly emitted inside JS bundles or rich-text rules
  const decoded = text
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  // Pattern 1: "Từ[:] [ngày] DD/MM[/YYYY] đến/- DD/MM/YYYY" (supports /, ., -)
  const rangeRe =
    /từ\s*:?\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})(?:[./-](20\d{2}))?\s*(?:đến|tới|-|–|—)\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})[./-](20\d{2})/gi;
  let best: { startDate: string | null; endDate: string; endTs: number } | null = null;
  let m: RegExpExecArray | null;
  while ((m = rangeRe.exec(decoded)) !== null) {
    const endYear = m[6];
    const startYear = m[3] || (Number(m[2]) > Number(m[5]) ? String(Number(endYear) - 1) : endYear);
    const startDate = toIsoDate(m[1], m[2], startYear);
    const endDate = toIsoDate(m[4], m[5], endYear);
    if (!endDate) continue;
    const endTs = parseEndTimestamp(endDate);
    if (!Number.isFinite(endTs)) continue;
    if (!best || endTs > best.endTs) {
      best = { startDate, endDate, endTs };
    }
  }
  if (best) return { startDate: best.startDate, endDate: best.endDate };
  return null;
}

export function classifyEventProbe(probe: ProbePayload): EventStatusInfo {
  const checkedAt = probe.nowMs ?? Date.now();
  const base: EventStatusInfo = {
    host: probe.host,
    status: 'unknown',
    reason: 'Không kiểm tra được trạng thái',
    startTime: null,
    endTime: null,
    checkedAt,
  };

  if (probe.rootStatus === 403 || probe.rootStatus === 404 || probe.rootStatus === 410) {
    return {
      ...base,
      status: 'expired',
      reason: `Trang đã đóng (HTTP ${probe.rootStatus})`,
    };
  }

  // 1) Check /api/app/param payload (allstar, cvvn, ic26, fcpro, ncss, qbv)
  const p = probe.paramData;
  if (p && typeof p === 'object') {
    const payload =
      p.payload && typeof p.payload === 'object'
        ? (p.payload as Record<string, unknown>)
        : null;
    if (payload && payload.error_code === 'event_ended') {
      return {
        ...base,
        status: 'expired',
        reason: String(payload.message || 'Sự kiện đã kết thúc'),
      };
    }

    const startRaw = typeof p.startTime === 'string' ? p.startTime : null;
    const endRaw =
      typeof p.endTime === 'string'
        ? p.endTime
        : typeof p.phase2EndAt === 'string'
          ? p.phase2EndAt
          : typeof p.missionStopAt === 'string'
            ? p.missionStopAt
            : null;
    const curRaw = typeof p.current === 'string' ? p.current : null;
    const refNow = curRaw && Number.isFinite(Date.parse(curRaw)) ? Date.parse(curRaw) : checkedAt;

    if (endRaw) {
      const endTs = parseEndTimestamp(endRaw);
      const startTs = startRaw ? parseStartTimestamp(startRaw) : NaN;
      if (Number.isFinite(endTs)) {
        if (refNow > endTs) {
          return {
            ...base,
            status: 'expired',
            reason: `Hết hạn ${formatDateVi(endRaw)}`,
            startTime: startRaw,
            endTime: endRaw,
          };
        }
        if (Number.isFinite(startTs) && refNow < startTs) {
          return {
            ...base,
            status: 'upcoming',
            reason: `Mở từ ${formatDateVi(startRaw!)}`,
            startTime: startRaw,
            endTime: endRaw,
          };
        }
        return {
          ...base,
          status: 'active',
          reason: `Đang mở đến ${formatDateVi(endRaw)}`,
          startTime: startRaw,
          endTime: endRaw,
        };
      }
    }
  }

  // 2) Check /api/user/get payload (epl, typhu, tcss, bilac, sieuxoay, vqtg)
  const u = probe.userGetData;
  if (u && typeof u === 'object') {
    const payload =
      u.payload && typeof u.payload === 'object'
        ? (u.payload as Record<string, unknown>)
        : null;
    if (payload) {
      const errCode = typeof payload.error_code === 'string' ? payload.error_code : '';
      const msg = typeof payload.message === 'string' ? payload.message : '';

      if (errCode === 'event_ended' || /(kết thúc|hết hạn)/i.test(msg)) {
        return {
          ...base,
          status: 'expired',
          reason: msg || 'Sự kiện đã kết thúc',
        };
      }
      if (errCode === 'event_not_started' || /chưa bắt đầu/i.test(msg)) {
        return {
          ...base,
          status: 'upcoming',
          reason: msg || 'Sự kiện chưa bắt đầu',
        };
      }

      const period =
        payload.period && typeof payload.period === 'object'
          ? (payload.period as Record<string, unknown>)
          : null;
      if (period && typeof period.end_date === 'string') {
        const endTs = parseEndTimestamp(period.end_date);
        const startRaw = typeof period.start_date === 'string' ? period.start_date : null;
        if (Number.isFinite(endTs)) {
          if (checkedAt > endTs) {
            return {
              ...base,
              status: 'expired',
              reason: `Hết hạn ${formatDateVi(period.end_date)}`,
              startTime: startRaw,
              endTime: period.end_date,
            };
          }
          return {
            ...base,
            status: 'active',
            reason: `Đang mở đến ${formatDateVi(period.end_date)}`,
            startTime: startRaw,
            endTime: period.end_date,
          };
        }
      }

      if (probe.bundleEndDate) {
        const endTs = parseEndTimestamp(probe.bundleEndDate);
        const startTs = probe.bundleStartDate ? parseStartTimestamp(probe.bundleStartDate) : NaN;
        if (Number.isFinite(endTs)) {
          if (checkedAt > endTs) {
            return {
              ...base,
              status: 'expired',
              reason: `Hết hạn ${formatDateVi(probe.bundleEndDate)}`,
              startTime: probe.bundleStartDate ?? null,
              endTime: probe.bundleEndDate,
            };
          }
          if (Number.isFinite(startTs) && checkedAt < startTs) {
            return {
              ...base,
              status: 'upcoming',
              reason: `Mở từ ${formatDateVi(probe.bundleStartDate!)}`,
              startTime: probe.bundleStartDate ?? null,
              endTime: probe.bundleEndDate,
            };
          }
          return {
            ...base,
            status: 'active',
            reason: `Đang mở đến ${formatDateVi(probe.bundleEndDate)}`,
            startTime: probe.bundleStartDate ?? null,
            endTime: probe.bundleEndDate,
          };
        }
      }

      if (payload.event_started === 1 || errCode === 'not_logged_in') {
        return {
          ...base,
          status: 'active',
          reason: 'Đang mở',
        };
      }
    }
  }

  if (probe.bundleEndDate) {
    const endTs = parseEndTimestamp(probe.bundleEndDate);
    const startTs = probe.bundleStartDate ? parseStartTimestamp(probe.bundleStartDate) : NaN;
    if (Number.isFinite(endTs)) {
      if (checkedAt > endTs) {
        return {
          ...base,
          status: 'expired',
          reason: `Hết hạn ${formatDateVi(probe.bundleEndDate)}`,
          startTime: probe.bundleStartDate ?? null,
          endTime: probe.bundleEndDate,
        };
      }
      if (Number.isFinite(startTs) && checkedAt < startTs) {
        return {
          ...base,
          status: 'upcoming',
          reason: `Mở từ ${formatDateVi(probe.bundleStartDate!)}`,
          startTime: probe.bundleStartDate ?? null,
          endTime: probe.bundleEndDate,
        };
      }
      return {
        ...base,
        status: 'active',
        reason: `Đang mở đến ${formatDateVi(probe.bundleEndDate)}`,
        startTime: probe.bundleStartDate ?? null,
        endTime: probe.bundleEndDate,
      };
    }
  }

  if (probe.rootStatus >= 200 && probe.rootStatus < 300) {
    return {
      ...base,
      status: 'unknown',
      reason: 'Không rõ hạn (web còn mở)',
    };
  }

  return base;
}

const PARAM_API_HOSTS = new Set([
  'xmas.fconline.garena.vn',
  'toty.fconline.garena.vn',
  'dcss.fconline.garena.vn',
  'ngayhoi.fconline.garena.vn',
  'allstar.fconline.garena.vn',
  'cvvn.fconline.garena.vn',
  'ic26.fconline.garena.vn',
  'fcpro.fconline.garena.vn',
  'ncss.fconline.garena.vn',
  'qbv.fconline.garena.vn',
  'fcohub.fconline.garena.vn',
]);

const USER_GET_API_HOSTS = new Set([
  'thangcap.fconline.garena.vn',
  'epl.fconline.garena.vn',
  'typhu.fconline.garena.vn',
  'tcss.fconline.garena.vn',
  'bilac.fconline.garena.vn',
  'sieuxoay.fconline.garena.vn',
  'vqtg.fconline.garena.vn',
  'hocvien.fconline.garena.vn',
  'cyber.fconline.garena.vn',
]);

// Hosts whose /api/user/get does not expose end_date (or returns not_logged_in even after expiry)
const BUNDLE_DATE_FALLBACK_HOSTS = new Set([
  'thangcap.fconline.garena.vn',
  'typhu.fconline.garena.vn',
  'vqtg.fconline.garena.vn',
  'bilac.fconline.garena.vn',
  'tcss.fconline.garena.vn',
]);

// Hosts exposing public event schedule in /api/app/config (params.rule)
const CONFIG_RULE_API_HOSTS = new Set([
  'legends.fconline.garena.vn',
]);

async function fetchJsonWithStatus(
  url: string,
  timeoutMs = 8000,
): Promise<{ status: number; data: Record<string, unknown> | null }> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: ctrl.signal,
        headers: {
          accept: 'application/json',
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
        },
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('json')) {
        return { status: res.status, data: null };
      }
      const data = (await res.json()) as unknown;
      return {
        status: res.status,
        data: data && typeof data === 'object' ? (data as Record<string, unknown>) : null,
      };
    } catch {
      if (attempt === 1) return { status: 0, data: null };
    } finally {
      clearTimeout(timer);
    }
  }
  return { status: 0, data: null };
}

async function fetchTextSafe(url: string, timeoutMs = 8000): Promise<string | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: ctrl.signal,
      headers: {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
      },
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchBundleDateRange(
  host: string,
): Promise<{ startDate: string | null; endDate: string | null } | null> {
  const html = await fetchTextSafe(`https://${host}/`, 7000);
  if (!html) return null;
  const fromHtml = extractEventDateRangeFromText(html);
  if (fromHtml?.endDate) return fromHtml;

  const scriptUrls = [...html.matchAll(/src=["']([^"']+\.js(?:\?[^"']*)?)["']/gi)]
    .map((m) => m[1])
    .filter((s) => !/jquery|fancybox|facebook|gtag|gtm|polyfills|legacy/i.test(s));

  for (const rawUrl of scriptUrls.slice(0, 2)) {
    const absUrl = rawUrl.startsWith('http')
      ? rawUrl
      : `https://${host}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`;
    const js = await fetchTextSafe(absUrl, 8000);
    if (!js) continue;
    const found = extractEventDateRangeFromText(js);
    if (found?.endDate) return found;
  }
  return null;
}

async function fetchRootStatus(url: string, timeoutMs = 8000): Promise<number> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: ctrl.signal,
        headers: {
          'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36',
        },
      });
      return res.status;
    } catch {
      if (attempt === 1) return 0;
    } finally {
      clearTimeout(timer);
    }
  }
  return 0;
}

export async function probeHostStatus(host: string): Promise<EventStatusInfo> {
  if (!ALLOWED_SET.has(host)) {
    return {
      host,
      status: 'unknown',
      reason: 'Tên miền không nằm trong danh sách hỗ trợ',
      startTime: null,
      endTime: null,
      checkedAt: Date.now(),
    };
  }

  let rootStatus = 200;
  let paramData: Record<string, unknown> | null = null;
  let userGetData: Record<string, unknown> | null = null;
  let configRuleDates: { startDate: string | null; endDate: string | null } | null = null;

  if (CONFIG_RULE_API_HOSTS.has(host)) {
    const res = await fetchJsonWithStatus(`https://${host}/api/app/config`);
    if (res.status === 403 || res.status === 404 || res.status === 410 || res.status === 0) {
      rootStatus = res.status === 0 ? await fetchRootStatus(`https://${host}/`) : res.status;
    } else if (res.data && typeof res.data === 'object') {
      const params =
        res.data.params && typeof res.data.params === 'object'
          ? (res.data.params as Record<string, unknown>)
          : null;
      const ruleHtml = typeof params?.rule === 'string' ? params.rule : '';
      if (ruleHtml) {
        configRuleDates = extractEventDateRangeFromText(ruleHtml);
      }
    }
  } else if (PARAM_API_HOSTS.has(host)) {
    const res = await fetchJsonWithStatus(
      `https://${host}/api/app/param?ids=startTime&ids=endTime&ids=missionStopAt&ids=phase2EndAt&ids=current`,
    );
    paramData = res.data;
    if (res.status === 403 || res.status === 404 || res.status === 410 || res.status === 0) {
      rootStatus = res.status === 0 ? await fetchRootStatus(`https://${host}/`) : res.status;
    }
  } else if (USER_GET_API_HOSTS.has(host)) {
    const res = await fetchJsonWithStatus(`https://${host}/api/user/get`);
    userGetData = res.data;
    if (res.status === 403 || res.status === 404 || res.status === 410 || res.status === 0) {
      rootStatus = res.status === 0 ? await fetchRootStatus(`https://${host}/`) : res.status;
    }
  } else {
    rootStatus = await fetchRootStatus(`https://${host}/`);
    if (rootStatus === 200) {
      const [pRes, uRes] = await Promise.all([
        fetchJsonWithStatus(
          `https://${host}/api/app/param?ids=startTime&ids=endTime&ids=missionStopAt&ids=phase2EndAt&ids=current`,
        ),
        fetchJsonWithStatus(`https://${host}/api/user/get`),
      ]);
      paramData = pRes.data;
      userGetData = uRes.data;
    }
  }

  const nowMs = Date.now();
  const initial = classifyEventProbe({
    host,
    rootStatus,
    paramData,
    userGetData,
    bundleStartDate: configRuleDates?.startDate ?? null,
    bundleEndDate: configRuleDates?.endDate ?? null,
    nowMs,
  });

  if (
    BUNDLE_DATE_FALLBACK_HOSTS.has(host) &&
    initial.status === 'active' &&
    !initial.endTime
  ) {
    const bundleDates = await fetchBundleDateRange(host);
    if (bundleDates?.endDate) {
      return classifyEventProbe({
        host,
        rootStatus,
        paramData,
        userGetData,
        bundleStartDate: bundleDates.startDate,
        bundleEndDate: bundleDates.endDate,
        nowMs,
      });
    }
  }

  return initial;
}

export async function probeAllEventStatuses(): Promise<EventStatusInfo[]> {
  const results: EventStatusInfo[] = [];
  const batchSize = 5;
  for (let i = 0; i < ALLOWED_EVENT_HOSTS.length; i += batchSize) {
    const chunk = ALLOWED_EVENT_HOSTS.slice(i, i + batchSize);
    const chunkRes = await Promise.all(chunk.map((host) => probeHostStatus(host)));
    results.push(...chunkRes);
  }
  return results;
}
