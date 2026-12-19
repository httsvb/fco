import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import type { EventStatusInfo } from '../utils/eventStatus';
import {
  FCO_EVENTS,
  FcoEventItem,
  GITHUB_USERSCRIPT_URL,
  OrchestratorConfig,
  PresetId,
  applyPreset,
  getEventEntryUrl,
  moveEventInQueue,
  toggleEventInQueue,
} from '../utils/orchestratorConfig';
import { MultiAccountSection } from './MultiAccountSection';

interface AutomationBuilderProps {
  config: OrchestratorConfig;
  onChange: (next: OrchestratorConfig) => void;
  statusMap: Record<string, EventStatusInfo>;
  probing: boolean;
  probeError: string | null;
  onRefreshStatus: () => void;
  onCopyScript: () => void;
  copied: boolean;
  onInspectCode: () => void;
  hasTemplate: boolean;
}

const PRESET_BUTTONS: readonly { id: PresetId; label: string }[] = [
  { id: 'active-only', label: 'Chỉ đang mở' },
  { id: 'with-pred', label: 'Có dự đoán' },
  { id: 'free-only', label: 'Chỉ nhận quà' },
  { id: 'none', label: 'Bỏ chọn' },
];

const EVENT_BY_HOST = new Map<string, FcoEventItem>(
  FCO_EVENTS.map((ev) => [ev.host, ev]),
);

function renderLiveStatusText(info?: EventStatusInfo): {
  text: string;
  tone: string;
} {
  if (!info) {
    return { text: 'Đang kiểm tra hạn...', tone: 'text-slate-400' };
  }
  switch (info.status) {
    case 'active':
      return { text: info.reason, tone: 'text-emerald-700 font-medium' };
    case 'expired':
      return { text: info.reason, tone: 'text-rose-600' };
    case 'upcoming':
      return { text: info.reason, tone: 'text-amber-700' };
    default:
      return { text: info.reason, tone: 'text-slate-500' };
  }
}

export function AutomationBuilder({
  config,
  onChange,
  statusMap,
  probing,
  probeError,
  onRefreshStatus,
  onCopyScript,
  copied,
  onInspectCode,
  hasTemplate,
}: AutomationBuilderProps) {
  const [showExpired, setShowExpired] = useState(false);
  const [copiedGithubUrl, setCopiedGithubUrl] = useState(false);

  const handleCopyGithubUrl = async () => {
    try {
      await navigator.clipboard.writeText(GITHUB_USERSCRIPT_URL);
      setCopiedGithubUrl(true);
      window.setTimeout(() => setCopiedGithubUrl(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = GITHUB_USERSCRIPT_URL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedGithubUrl(true);
      window.setTimeout(() => setCopiedGithubUrl(false), 2000);
    }
  };

  const hasLiveCheck = Object.keys(statusMap).length > 0;

  const selectedEvents = config.queue
    .map((h) => EVENT_BY_HOST.get(h))
    .filter((item): item is FcoEventItem => Boolean(item));

  const unselectedActiveOrUnknown = FCO_EVENTS.filter(
    (ev) =>
      !config.queue.includes(ev.host) &&
      statusMap[ev.host]?.status !== 'expired',
  );

  const expiredEvents = FCO_EVENTS.filter(
    (ev) =>
      !config.queue.includes(ev.host) &&
      statusMap[ev.host]?.status === 'expired',
  );

  const activeCount = hasLiveCheck
    ? FCO_EVENTS.filter((e) => statusMap[e.host]?.status === 'active').length
    : selectedEvents.length;

  const firstEvent = selectedEvents[0] || null;

  const handleToggle = (host: string) => {
    onChange({
      ...config,
      queue: toggleEventInQueue(config.queue, host),
    });
  };

  const handleMove = (host: string, dir: 'up' | 'down') => {
    onChange({
      ...config,
      queue: moveEventInQueue(config.queue, host, dir),
    });
  };

  const handlePreset = (preset: PresetId) => {
    onChange({
      ...config,
      queue: applyPreset(preset, statusMap),
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-6">
        <section
          aria-label="Chọn sự kiện và thứ tự chạy"
          className="bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
        <div className="p-5 border-b border-slate-200 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Sự kiện đang hoạt động
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {probing
                  ? 'Đang kiểm tra trực tiếp hạn sự kiện từ máy chủ Garena...'
                  : hasLiveCheck
                    ? `Đã tự lọc ${expiredEvents.length} sự kiện hết hạn · còn ${activeCount} sự kiện đang mở.`
                    : 'Tích chọn các trang muốn chạy và dùng mũi tên để sắp xếp thứ tự chuyển web.'}
              </p>
              {probeError && (
                <p className="text-xs text-amber-700 mt-1">{probeError}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onRefreshStatus}
              disabled={probing}
              className="h-8 px-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${probing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{probing ? 'Đang quét...' : 'Quét lại hạn'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_BUTTONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePreset(p.id)}
                  className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md transition-colors whitespace-nowrap"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <span className="text-xs font-mono font-medium text-emerald-700 tabular-nums whitespace-nowrap">
              {selectedEvents.length} đã chọn
            </span>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {selectedEvents.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <p className="text-sm text-slate-600">
                Chưa có sự kiện nào trong chuỗi chạy.
              </p>
              <button
                type="button"
                onClick={() => handlePreset('active-only')}
                className="mt-3 px-3.5 py-1.5 text-xs font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Chọn các sự kiện đang mở
              </button>
            </div>
          ) : (
            selectedEvents.map((ev, index) => {
              const live = renderLiveStatusText(statusMap[ev.host]);
              return (
                <div
                  key={ev.host}
                  className="px-5 py-3.5 flex items-start gap-3.5 hover:bg-slate-50/80 transition-colors"
                >
                  <div className="pt-0.5 flex items-center gap-2.5 shrink-0">
                    <input
                      id={`ev-cb-${ev.code}`}
                      type="checkbox"
                      checked
                      onChange={() => handleToggle(ev.host)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 cursor-pointer accent-emerald-600"
                    />
                    <span className="w-6 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <label
                    htmlFor={`ev-cb-${ev.code}`}
                    className="flex-1 min-w-0 cursor-pointer space-y-0.5"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-sm font-semibold text-slate-900">
                        {ev.name}
                      </span>
                      <span className="font-mono text-xs text-slate-500 truncate max-w-full">
                        {ev.host}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      <span className={live.tone}>{live.text}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{ev.capabilities}</span>
                    </p>
                    {ev.cautionNote && (
                      <p className="text-xs text-amber-700">{ev.cautionNote}</p>
                    )}
                  </label>

                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleMove(ev.host, 'up')}
                      disabled={index === 0}
                      aria-label={`Đưa ${ev.name} lên trước`}
                      className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(ev.host, 'down')}
                      disabled={index === selectedEvents.length - 1}
                      aria-label={`Đưa ${ev.name} xuống sau`}
                      className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {unselectedActiveOrUnknown.length > 0 && (
            <>
              <div className="px-5 py-2 bg-slate-50 text-xs font-medium text-slate-500">
                Chưa chọn ({unselectedActiveOrUnknown.length})
              </div>
              {unselectedActiveOrUnknown.map((ev) => {
                const live = renderLiveStatusText(statusMap[ev.host]);
                return (
                  <div
                    key={ev.host}
                    className="px-5 py-3 flex items-start gap-3.5 opacity-80 hover:opacity-100 hover:bg-slate-50/70 transition-all"
                  >
                    <div className="pt-0.5 flex items-center gap-2.5 shrink-0">
                      <input
                        id={`ev-cb-${ev.code}`}
                        type="checkbox"
                        checked={false}
                        onChange={() => handleToggle(ev.host)}
                        className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 cursor-pointer accent-emerald-600"
                      />
                      <span className="w-6 font-mono text-xs text-slate-400">—</span>
                    </div>

                    <label
                      htmlFor={`ev-cb-${ev.code}`}
                      className="flex-1 min-w-0 cursor-pointer space-y-0.5"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-sm font-medium text-slate-800">
                          {ev.name}
                        </span>
                        <span className="font-mono text-xs text-slate-400 truncate max-w-full">
                          {ev.host}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        <span className={live.tone}>{live.text}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{ev.capabilities}</span>
                      </p>
                      {ev.cautionNote && (
                        <p className="text-xs text-amber-700">{ev.cautionNote}</p>
                      )}
                    </label>
                  </div>
                );
              })}
            </>
          )}

          {expiredEvents.length > 0 && (
            <div className="bg-slate-50/60">
              <button
                type="button"
                onClick={() => setShowExpired((prev) => !prev)}
                aria-expanded={showExpired}
                className="w-full px-5 py-2.5 flex items-center justify-between text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5">
                  {showExpired ? (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    Đã tự lọc — Sự kiện hết hạn / đã đóng ({expiredEvents.length})
                  </span>
                </span>
                <span className="text-slate-400">
                  {showExpired ? 'Thu gọn' : 'Xem danh sách'}
                </span>
              </button>

              {showExpired && (
                <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
                  {expiredEvents.map((ev) => {
                    const live = renderLiveStatusText(statusMap[ev.host]);
                    return (
                      <div
                        key={ev.host}
                        className="px-5 py-2.5 flex items-start gap-3.5 opacity-65 hover:opacity-100 transition-opacity"
                      >
                        <div className="pt-0.5 flex items-center gap-2.5 shrink-0">
                          <input
                            id={`ev-cb-${ev.code}`}
                            type="checkbox"
                            checked={false}
                            onChange={() => handleToggle(ev.host)}
                            className="h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
                          />
                          <span className="w-6 font-mono text-xs text-slate-400">—</span>
                        </div>
                        <label
                          htmlFor={`ev-cb-${ev.code}`}
                          className="flex-1 min-w-0 cursor-pointer space-y-0.5"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-sm font-medium text-slate-700 line-through decoration-slate-400">
                              {ev.name}
                            </span>
                            <span className="font-mono text-xs text-slate-400 truncate max-w-full">
                              {ev.host}
                            </span>
                          </div>
                          <p className="text-xs">
                            <span className={live.tone}>{live.text}</span>
                          </p>
                        </label>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
        </section>

        <MultiAccountSection
          enabled={config.multiAccEnabled}
          accounts={config.accounts}
          onChange={({ multiAccEnabled, accounts }) =>
            onChange({ ...config, multiAccEnabled, accounts })
          }
        />
      </div>

      <aside className="lg:col-span-5 space-y-6">
        <section
          aria-label="Cấu hình quy trình tự động"
          className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200"
        >
          <div className="p-5">
            <h2 className="text-base font-semibold text-slate-900">
              Quy trình tự động trên mỗi web
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Cấu hình này được nhúng trực tiếp vào file AUTO SỰ KIỆN FCO v1.0.7 khi bạn tải hoặc sao chép.
            </p>
          </div>

          <div className="p-5 space-y-3.5">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.waitPageLoad}
                onChange={(e) =>
                  onChange({ ...config, waitPageLoad: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  0. Chờ web tải xong hoàn toàn mới chạy
                </strong>
                <span className="text-xs text-slate-500">
                  Chỉ bắt đầu các bước sau khi HTML/ảnh tải xong, giao diện dựng đủ, tắt màn hình loading và API khởi tạo trả về ổn định.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.doMissions}
                onChange={(e) =>
                  onChange({ ...config, doMissions: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  1. Check & nhận nhiệm vụ hằng ngày
                </strong>
                <span className="text-xs text-slate-500">
                  Tự mở bảng nhiệm vụ, cập nhật tiến độ, nhận lượt rồi đóng bảng.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.doCards}
                onChange={(e) =>
                  onChange({ ...config, doCards: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  2. Quay hết lượt miễn phí & nhận mốc quà
                </strong>
                <span className="text-xs text-slate-500">
                  Cắt animation 100%, đóng popup quà và quay tới khi hết lượt.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.doPred}
                onChange={(e) =>
                  onChange({ ...config, doPred: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  3. Tự dự đoán trận, dự đoán phụ & Bộ Tứ
                </strong>
                <span className="text-xs text-slate-500">
                  Chạy trên các trang đang mở có khu dự đoán (FCPRO, EPL...).
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.totyAutoVote}
                onChange={(e) =>
                  onChange({ ...config, totyAutoVote: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  Tự bình chọn đội hình 27 TOTY
                </strong>
                <span className="text-xs text-slate-500">
                  Chọn sơ đồ, tích đủ 11 cầu thủ và xác nhận gửi bình chọn (chỉ chạy khi AUTO bật, không chạm Shop điểm hay FC/MC).
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.autoSwitch}
                onChange={(e) =>
                  onChange({ ...config, autoSwitch: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  4. Tự chuyển sang web sự kiện tiếp theo
                </strong>
                <span className="text-xs text-slate-500">
                  Xong một web tự chuyển ngay sau chưa đầy 1 giây sang trang kế tiếp.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.autoFilterExpired}
                onChange={(e) =>
                  onChange({ ...config, autoFilterExpired: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  Tự lọc bỏ sự kiện hết hạn khi đang chạy
                </strong>
                <span className="text-xs text-slate-500">
                  Nếu một sự kiện kết thúc về sau, tool tự bỏ khỏi chuỗi và nhảy tiếp ngay.
                </span>
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.autoStartOnBoot}
                onChange={(e) =>
                  onChange({ ...config, autoStartOnBoot: e.target.checked })
                }
                className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <span className="text-sm text-slate-800 leading-snug">
                <strong className="font-medium block text-slate-900">
                  Tự khởi chạy ngay khi mở web đầu tiên
                </strong>
                <span className="text-xs text-slate-500">
                  Nếu tắt, bạn chỉ cần bấm BẮT ĐẦU AUTO SỰ KIỆN FCO (hoặc phím T) ngay trên panel.
                </span>
              </span>
            </label>
          </div>

          <div className="p-5 grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="max-min-select"
                className="block text-xs font-medium text-slate-700"
              >
                Giới hạn mỗi web
              </label>
              <select
                id="max-min-select"
                value={config.maxMinPerSite}
                onChange={(e) =>
                  onChange({ ...config, maxMinPerSite: Number(e.target.value) })
                }
                className="w-full h-9 px-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              >
                <option value={2}>2 phút / web</option>
                <option value={3}>3 phút / web</option>
                <option value={5}>5 phút / web</option>
                <option value={8}>8 phút / web</option>
                <option value={10}>10 phút / web</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="loop-min-select"
                className="block text-xs font-medium text-slate-700"
              >
                Lặp lại chu kỳ
              </label>
              <select
                id="loop-min-select"
                value={config.loopMinutes}
                onChange={(e) =>
                  onChange({ ...config, loopMinutes: Number(e.target.value) })
                }
                className="w-full h-9 px-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              >
                <option value={0}>Chạy 1 lần rồi dừng</option>
                <option value={60}>Tự lặp mỗi 1 giờ</option>
                <option value={180}>Tự lặp mỗi 3 giờ</option>
                <option value={360}>Tự lặp mỗi 6 giờ</option>
              </select>
            </div>
          </div>

          <div className="p-5 space-y-4 bg-slate-50/70">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-700">
                Lộ trình chuyển web ({selectedEvents.length})
              </div>
              <p className="font-mono text-xs text-slate-600 leading-relaxed break-words">
                {selectedEvents.length > 0
                  ? selectedEvents.map((e, i) => `${i + 1}.${e.code}`).join(' → ')
                  : 'Chưa chọn sự kiện nào'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onCopyScript}
                disabled={!hasTemplate}
                className="flex-1 h-9 px-3 inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                    <span>Sao chép script</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onInspectCode}
                disabled={!hasTemplate}
                className="h-9 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Xem code</span>
              </button>

              {firstEvent && (
                <a
                  href={getEventEntryUrl(firstEvent.host)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-9 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Mở trang đầu tiên ({firstEvent.code})</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-2.5">
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-800">
                  Tự cập nhật Violentmonkey qua GitHub
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Cài 1 lần từ link dưới đây (sau khi bấm Push changes to GitHub). Khi có bản mới trên <span className="font-mono text-slate-700">httsvb/fco</span>, Violentmonkey tự cập nhật mà không cần dán lại code.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={GITHUB_USERSCRIPT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 h-8 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Cài qua GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyGithubUrl()}
                  className="h-8 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-300 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                >
                  {copiedGithubUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Đã sao chép link</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy link URL</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1 text-xs text-slate-500 leading-relaxed">
              <ShieldCheck
                className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Khóa an toàn: chuỗi tự động luôn tắt lượt trả phí FC/MC, không chạm Shop Đổi Điểm và tự đăng nhập lại qua <span className="font-mono text-slate-700">auth.garena.com</span> nếu hết phiên.
              </span>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}
