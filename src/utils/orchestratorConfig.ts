import type { EventStatusInfo } from './eventStatus';
import type { FcoAccountItem } from './multiAccount';

export interface FcoEventItem {
  host: string;
  code: string;
  name: string;
  capabilities: string;
  hasPred: boolean;
  defaultSelected: boolean;
  optInOnly?: boolean;
  entryPath?: string;
  cautionNote?: string;
}

export interface OrchestratorConfig {
  queue: string[];
  waitPageLoad: boolean;
  doMissions: boolean;
  doCards: boolean;
  doPred: boolean;
  totyAutoVote: boolean;
  qbvAutoVote: boolean;
  autoSwitch: boolean;
  autoFilterExpired: boolean;
  maxMinPerSite: number;
  loopMinutes: number;
  autoStartOnBoot: boolean;
  multiAccEnabled: boolean;
  accounts: FcoAccountItem[];
}

export type PresetId = 'active-only' | 'all' | 'with-pred' | 'free-only' | 'none';

export const FCO_EVENTS: readonly FcoEventItem[] = [
  {
    host: 'xmas.fconline.garena.vn',
    code: 'XMAS',
    name: 'Xmas Fest 2026',
    capabilities: 'Nhiệm vụ hằng ngày (4–8 lượt/ngày) · Lắc Quả Cầu May Mắn (Chơi 1 lần) · Tự ghi nhận điểm danh & mốc · Khóa Shop BP & Voucher',
    hasPred: false,
    defaultSelected: true,
    cautionNote: 'Chỉ nhận nhiệm vụ hằng ngày & quay Quả Cầu May Mắn miễn phí — khóa tuyệt đối Shop BP, mua gói & nút Dùng ngay voucher',
  },
  {
    host: 'thangcap.fconline.garena.vn',
    code: 'THANGCAP',
    name: 'Thăng Cấp Đỉnh Cao',
    capabilities: 'Nhận nhiệm vụ thắng 1 trận XH (1–2 lượt/ngày) · Tắt hiệu ứng nhanh · Chỉ quay lượt miễn phí · Khóa FC/MC',
    hasPred: false,
    defaultSelected: true,
    cautionNote: 'Khóa tuyệt đối lượt trả phí 10/20/190/900/1800 FC/MC, vòng quay Vé & chọn quà tích lũy — chỉ nhận NV & quay miễn phí',
  },
  {
    host: 'toty.fconline.garena.vn',
    code: 'TOTY',
    name: '27 Team of the Year',
    capabilities: 'Nhiệm vụ hằng ngày (4 lượt/ngày) · Vòng quay TOTY miễn phí · Tự bình chọn đội hình 27 TOTY · Cắt GSAP · Khóa Shop điểm',
    hasPred: false,
    defaultSelected: true,
    cautionNote: 'Chỉ nhận nhiệm vụ, quay miễn phí & tự bình chọn 11 cầu thủ (khi bật) — khóa Shop đổi điểm, Đối đầu chuyên gia & FC/MC',
  },
  {
    host: 'dcss.fconline.garena.vn',
    code: 'DCSS',
    name: 'Đường Chuyền Siêu Sao',
    capabilities: 'Nhiệm vụ thắng 1 trận XH · Quay lượt miễn phí mỗi ngày · Khóa FC/MC',
    hasPred: false,
    defaultSelected: false,
    cautionNote: 'Sự kiện đã kết thúc 20/12/2026 — chỉ bật lại nếu Garena mở đợt mới; khóa FC/MC',
  },
  {
    host: 'legends.fconline.garena.vn',
    code: 'LEGENDS',
    name: 'Legends Match 2026',
    capabilities: 'Tự chọn Huyền Thoại + thẻ VN +1 · Cắt animation GSAP · Nhiệm vụ & Chơi 1 lần miễn phí',
    hasPred: false,
    defaultSelected: false,
    cautionNote: 'Sự kiện đã kết thúc 21/12/2026 — mặc định tắt',
  },
  {
    host: 'ngayhoi.fconline.garena.vn',
    code: 'NGAYHOI',
    name: 'Ngày Hội Bóng Đá',
    capabilities: 'Nhiệm vụ hằng ngày · Chơi 1 lần miễn phí · Khóa Shop đổi xu',
    hasPred: false,
    defaultSelected: false,
  },
  {
    host: 'allstar.fconline.garena.vn',
    code: 'ALLSTAR',
    name: 'All-Star Việt Nam 2026',
    capabilities: 'Nhiệm vụ · Kick-Off miễn phí · Dự đoán 7 nhánh · Bộ Tứ',
    hasPred: true,
    defaultSelected: false,
  },
  {
    host: 'epl.fconline.garena.vn',
    code: 'EPL',
    name: 'Love EPL 26/27',
    capabilities: 'Nhiệm vụ · Nhận điểm miễn phí hằng ngày · Tự chọn CLB · Bắn bóng miễn phí · Dự đoán & MOTM',
    hasPred: true,
    defaultSelected: true,
  },
  {
    host: 'typhu.fconline.garena.vn',
    code: 'TYPHU',
    name: 'Tỷ Phú 2.0',
    capabilities: 'Nhiệm vụ · Đổ xúc xắc miễn phí · Thẻ cơ hội',
    hasPred: false,
    defaultSelected: false,
  },
  {
    host: 'vqtg.fconline.garena.vn',
    code: 'VQTG',
    name: 'Vòng Quanh Thế Giới',
    capabilities: 'Nhiệm vụ · Quay miễn phí · Khóa lượt trả phí',
    hasPred: false,
    defaultSelected: false,
  },
  {
    host: 'skht.fconline.garena.vn',
    code: 'SKHT',
    name: 'Đá Thảnh Thơi (SKHT)',
    capabilities: 'Nhiệm vụ · Mở thẻ miễn phí · Tự nhận mốc & đổi tuần',
    hasPred: false,
    defaultSelected: true,
  },
  {
    host: 'cvvn.fconline.garena.vn',
    code: 'CVVN',
    name: 'Cổ Vũ Việt Nam',
    capabilities: 'Nhiệm vụ · Tự chọn khung thành · Dự đoán trận',
    hasPred: true,
    defaultSelected: false,
  },
  {
    host: 'ncss.fconline.garena.vn',
    code: 'NCSS',
    name: 'Nâng Cấp Siêu Sao',
    capabilities: 'Nhiệm vụ · Lượt miễn phí & đặc biệt · Khóa FC/MC',
    hasPred: false,
    defaultSelected: false,
  },
  {
    host: 'qbv.fconline.garena.vn',
    code: 'QBV',
    name: 'Quả Bóng Vàng 2026',
    capabilities: 'Nhiệm vụ · Quay 1 lần miễn phí · Bình chọn tùy chọn',
    hasPred: true,
    defaultSelected: false,
    cautionNote: 'Phiếu bình chọn không hoàn tác (mặc định tắt tự chốt phiếu)',
  },
  {
    host: 'tcss.fconline.garena.vn',
    code: 'TCSS',
    name: 'Tuyển Chọn Siêu Sao',
    capabilities: 'Nhiệm vụ hằng ngày · Chế độ nhanh · Chỉ quay lượt miễn phí · Khóa FC/MC',
    hasPred: false,
    defaultSelected: false,
    cautionNote: 'Sự kiện đã kết thúc 23/12/2026 — khóa tuyệt đối FC/MC & vòng quay Vé',
  },
  {
    host: 'bilac.fconline.garena.vn',
    code: 'BILAC',
    name: 'Bi Lắc FCO',
    capabilities: 'Nhiệm vụ hằng ngày · Quay miễn phí · Tắt hiệu ứng & cắt GSAP · Khóa FC/MC',
    hasPred: false,
    defaultSelected: false,
    cautionNote: 'Khóa tuyệt đối lượt trả phí FC/MC — chỉ nhận nhiệm vụ & quay lượt miễn phí',
  },
  {
    host: 'sieuxoay.fconline.garena.vn',
    code: 'S.XOAY',
    name: 'Siêu Xoay',
    capabilities: 'Nhiệm vụ · Quay lượt miễn phí · Khóa 20–1800 FC',
    hasPred: false,
    defaultSelected: false,
  },
  {
    host: 'ic26.fconline.garena.vn',
    code: 'IC26',
    name: 'Invitational Cup 2026',
    capabilities: 'Nhiệm vụ · Kick-Off · Dự đoán + MVP + Bộ Tứ',
    hasPred: true,
    defaultSelected: false,
  },
  {
    host: 'fcpro.fconline.garena.vn',
    code: 'FCPRO',
    name: 'FC Pro All-Star 2026',
    capabilities: 'Nhiệm vụ · Lắc bóng miễn phí (Chơi 1 lần) · Cắt animation GSAP · Dự đoán & Bộ Tứ',
    hasPred: true,
    defaultSelected: false,
  },
  {
    host: 'fcohub.fconline.garena.vn',
    code: 'FCOHUB',
    name: 'FC Online Hub (HLV quay lại)',
    capabilities: 'Cập nhật nhiệm vụ · Tự nhận quà chương miễn phí',
    hasPred: false,
    defaultSelected: false,
    optInOnly: true,
    cautionNote: 'Dành riêng cho tài khoản HLV quay lại (mặc định tắt)',
  },
  {
    host: 'hocvien.fconline.garena.vn',
    code: 'HOCVIEN',
    name: 'Học Viện FC Online (Tân thủ)',
    capabilities: 'Cập nhật nhiệm vụ · Tự nhận quà lớp tân thủ miễn phí',
    hasPred: false,
    defaultSelected: false,
    optInOnly: true,
    cautionNote: 'Dành riêng cho tài khoản tân thủ / người chơi mới (mặc định tắt)',
  },
  {
    host: 'cyber.fconline.garena.vn',
    code: 'CYBER',
    name: 'Cyber Arena (Phòng máy)',
    capabilities: 'Cập nhật nhiệm vụ hằng ngày · Khóa Shop đổi quà',
    hasPred: false,
    defaultSelected: false,
    optInOnly: true,
    entryPath: '/missions-cyber',
    cautionNote: 'Dành riêng cho người chơi tại phòng máy đối tác (mặc định tắt)',
  },
];

export function getEventEntryUrl(host: string): string {
  const item = FCO_EVENTS.find((e) => e.host === host);
  return `https://${host}${item?.entryPath || '/'}`;
}

const VALID_HOST_SET = new Set(FCO_EVENTS.map((e) => e.host));

export const DEFAULT_ORCH_CONFIG: OrchestratorConfig = {
  queue: FCO_EVENTS.filter((e) => e.defaultSelected).map((e) => e.host),
  waitPageLoad: true,
  doMissions: true,
  doCards: true,
  doPred: true,
  totyAutoVote: true,
  qbvAutoVote: false,
  autoSwitch: true,
  autoFilterExpired: true,
  maxMinPerSite: 5,
  loopMinutes: 0,
  autoStartOnBoot: false,
  multiAccEnabled: false,
  accounts: [],
};

export function filterExpiredFromQueue(
  queue: string[],
  statusMap: Record<string, EventStatusInfo>,
): string[] {
  return queue.filter((host) => statusMap[host]?.status !== 'expired');
}

export function getActiveHostsFromStatus(
  statusMap: Record<string, EventStatusInfo>,
): string[] {
  const hasLiveStatus = Object.keys(statusMap).length > 0;
  if (!hasLiveStatus) {
    return FCO_EVENTS.filter((e) => e.defaultSelected && !e.optInOnly).map((e) => e.host);
  }
  return FCO_EVENTS.filter(
    (e) => !e.optInOnly && statusMap[e.host]?.status === 'active',
  ).map((e) => e.host);
}

export function applyPreset(
  preset: PresetId,
  statusMap: Record<string, EventStatusInfo> = {},
): string[] {
  const isNotExpired = (host: string) => statusMap[host]?.status !== 'expired';
  switch (preset) {
    case 'active-only':
      return getActiveHostsFromStatus(statusMap);
    case 'all':
      return FCO_EVENTS.map((e) => e.host);
    case 'with-pred':
      return FCO_EVENTS.filter(
        (e) => e.hasPred && !e.optInOnly && isNotExpired(e.host),
      ).map((e) => e.host);
    case 'free-only':
      return FCO_EVENTS.filter(
        (e) => !e.hasPred && !e.optInOnly && isNotExpired(e.host),
      ).map((e) => e.host);
    case 'none':
      return [];
  }
}

export function toggleEventInQueue(queue: string[], host: string): string[] {
  if (!VALID_HOST_SET.has(host)) return queue;
  if (queue.includes(host)) {
    return queue.filter((h) => h !== host);
  }
  return [...queue, host];
}

export function moveEventInQueue(
  queue: string[],
  host: string,
  direction: 'up' | 'down',
): string[] {
  const index = queue.indexOf(host);
  if (index < 0) return queue;
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= queue.length) return queue;
  const next = [...queue];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function computeConfigSignature(config: OrchestratorConfig): string {
  const cleanAccounts = Array.isArray(config.accounts)
    ? config.accounts
        .filter((a) => a && String(a.u || '').trim() && String(a.p || ''))
        .map((a) => ({ u: String(a.u).trim(), on: a.on !== false }))
    : [];
  const payload = JSON.stringify({
    q: config.queue,
    wl: config.waitPageLoad,
    m: config.doMissions,
    c: config.doCards,
    p: config.doPred,
    tv: config.totyAutoVote !== false,
    qv: config.qbvAutoVote,
    sw: config.autoSwitch,
    fe: config.autoFilterExpired,
    mx: config.maxMinPerSite,
    lp: config.loopMinutes,
    ab: config.autoStartOnBoot,
    ma: Boolean(config.multiAccEnabled),
    ac: cleanAccounts,
  });
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `v1.1.0-${(hash >>> 0).toString(36)}`;
}

export const GITHUB_USERSCRIPT_URL =
  'https://raw.githubusercontent.com/httsvb/fco/main/auto-su-kien-fco.user.js';

const START_MARKER = '/* __FCO_ORCH_CONFIG_START__ */';
const END_MARKER = '/* __FCO_ORCH_CONFIG_END__ */';

export function buildCustomizedUserscript(
  templateSource: string,
  config: OrchestratorConfig,
): string {
  const startIdx = templateSource.indexOf(START_MARKER);
  const endIdx = templateSource.indexOf(END_MARKER);
  if (startIdx < 0 || endIdx < 0 || endIdx <= startIdx) {
    return templateSource;
  }

  const sanitizedQueue = config.queue.filter(
    (h, idx, arr) => VALID_HOST_SET.has(h) && arr.indexOf(h) === idx,
  );

  const sanitizedAccounts = Array.isArray(config.accounts)
    ? config.accounts
        .filter((a) => a && String(a.u || '').trim() && String(a.p || ''))
        .map((a) => ({
          u: String(a.u).trim(),
          p: String(a.p),
          on: a.on !== false,
        }))
    : [];

  const defaultsObject = {
    configSig: computeConfigSignature({
      ...config,
      queue: sanitizedQueue,
      accounts: sanitizedAccounts,
    }),
    queue: sanitizedQueue,
    waitPageLoad: config.waitPageLoad !== false,
    doMissions: Boolean(config.doMissions),
    doCards: Boolean(config.doCards),
    doPred: Boolean(config.doPred),
    totyAutoVote: config.totyAutoVote !== false,
    qbvAutoVote: Boolean(config.qbvAutoVote),
    autoSwitch: Boolean(config.autoSwitch),
    autoFilterExpired: Boolean(config.autoFilterExpired),
    maxMinPerSite: Math.max(1, Math.min(30, Math.round(Number(config.maxMinPerSite) || 5))),
    loopMinutes: Math.max(0, Math.min(1440, Math.round(Number(config.loopMinutes) || 0))),
    autoStartOnBoot: Boolean(config.autoStartOnBoot),
    multiAccEnabled: Boolean(config.multiAccEnabled && sanitizedAccounts.length > 0),
    accounts: sanitizedAccounts,
  };

  const formattedJson = JSON.stringify(defaultsObject, null, 2)
    .split('\n')
    .map((line, i) => (i === 0 ? line : `  ${line}`))
    .join('\n');

  const replacement = `${START_MARKER}\n  const ORCH_DEFAULTS = ${formattedJson};\n  ${END_MARKER}`;

  return (
    templateSource.slice(0, startIdx) +
    replacement +
    templateSource.slice(endIdx + END_MARKER.length)
  );
}
