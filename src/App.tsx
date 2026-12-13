import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, RefreshCw } from 'lucide-react';
import { AutomationBuilder } from './components/AutomationBuilder';
import { CodeViewer } from './components/CodeViewer';
import type { EventStatusInfo } from './utils/eventStatus';
import {
  DEFAULT_ORCH_CONFIG,
  OrchestratorConfig,
  buildCustomizedUserscript,
  filterExpiredFromQueue,
  getActiveHostsFromStatus,
} from './utils/orchestratorConfig';
import { formatBytes, parseUserscriptMeta } from './utils/scriptParser';

const SCRIPT_URL = '/assets/aistudio/fc_9b29d545.txt';
const DOWNLOAD_FILENAME = 'auto-su-kien-fco-v1.0.3.user.js';

const SETUP_STEPS = [
  {
    title: 'Hệ thống tự lọc sẵn các sự kiện đang mở',
    detail:
      'Mỗi khi mở trang hoặc bấm Quét lại hạn, công cụ gọi API công khai của từng sự kiện Garena để tự loại các trang đã kết thúc hoặc đã đóng (HTTP 403) khỏi danh sách chạy.',
  },
  {
    title: 'Cài 1 lần trên Violentmonkey / Tampermonkey qua GitHub (tự cập nhật)',
    detail:
      'Sau khi bấm Push changes to GitHub trên AI Studio, mở link GitHub Raw của file auto-su-kien-fco.user.js (hoặc dán link đó vào mục Cài từ URL trong Violentmonkey). Từ các lần sau khi có bản mới đẩy lên GitHub (v1.1, v1.2...), Violentmonkey tự kiểm tra @updateURL và tự cập nhật.',
  },
  {
    title: 'Chạy nhiều tài khoản (Multi-Acc) an toàn ngay trong panel',
    detail:
      'Mở ngăn Nhiều tài khoản (Multi-Acc) ngay trên bảng điều khiển của tool để nhập từng tài khoản hoặc dán hàng loạt tk|mk. Danh sách chỉ lưu cục bộ trong Violentmonkey trên máy bạn — tool tự đăng xuất acc cũ, đăng nhập acc mới qua auth.garena.com, nhận hết sự kiện rồi đổi tiếp sang acc kế tiếp.',
  },
];

type ActiveTab = 'builder' | 'code' | 'guide';

export default function App() {
  const [template, setTemplate] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('builder');
  const [config, setConfig] = useState<OrchestratorConfig>(DEFAULT_ORCH_CONFIG);
  const [statusMap, setStatusMap] = useState<Record<string, EventStatusInfo>>({});
  const [probing, setProbing] = useState<boolean>(true);
  const [probeError, setProbeError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const initialSyncDone = useRef<boolean>(false);

  const loadScript = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${SCRIPT_URL}?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) throw new Error(`Không tải được tệp mã nguồn (HTTP ${res.status})`);
      const text = await res.text();
      setTemplate(text);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi tải mã nguồn');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLiveStatuses = useCallback(async (forceRefresh = false) => {
    setProbing(true);
    setProbeError(null);
    try {
      const url = forceRefresh ? '/api/events/status?refresh=1' : '/api/events/status';
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = (await res.json()) as { events?: EventStatusInfo[] };
      const list = Array.isArray(payload.events) ? payload.events : [];
      const nextMap: Record<string, EventStatusInfo> = {};
      for (const item of list) {
        nextMap[item.host] = item;
      }
      setStatusMap(nextMap);

      setConfig((prev) => {
        if (!initialSyncDone.current) {
          initialSyncDone.current = true;
          const activeHosts = getActiveHostsFromStatus(nextMap);
          return {
            ...prev,
            queue: activeHosts.length > 0 ? activeHosts : filterExpiredFromQueue(prev.queue, nextMap),
          };
        }
        // Khi quét lại sau đó: tự lọc bỏ các trang vừa hết hạn khỏi hàng đợi hiện tại
        return {
          ...prev,
          queue: filterExpiredFromQueue(prev.queue, nextMap),
        };
      });
    } catch {
      setProbeError('Không quét được trạng thái trực tiếp từ Garena — đang dùng danh sách mặc định.');
    } finally {
      setProbing(false);
    }
  }, []);

  useEffect(() => {
    void loadScript();
    void fetchLiveStatuses(false);
  }, [loadScript, fetchLiveStatuses]);

  const customizedScript = useMemo(
    () => (template ? buildCustomizedUserscript(template, config) : ''),
    [template, config],
  );

  const meta = useMemo(
    () => (customizedScript ? parseUserscriptMeta(customizedScript) : null),
    [customizedScript],
  );
  const lines = useMemo(
    () => (customizedScript ? customizedScript.split(/\r?\n/) : []),
    [customizedScript],
  );

  const expiredCount = useMemo(
    () => Object.values(statusMap).filter((s) => s.status === 'expired').length,
    [statusMap],
  );

  const handleCopy = async () => {
    if (!customizedScript) return;
    try {
      await navigator.clipboard.writeText(customizedScript);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = customizedScript;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownload = () => {
    if (!customizedScript) return;
    const blob = new Blob([customizedScript], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = DOWNLOAD_FILENAME;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleInspectCode = () => {
    setQuery('ORCH_DEFAULTS');
    setActiveTab('code');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            AUTO SỰ KIỆN FCO
          </span>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => setActiveTab('builder')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'builder'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-emerald-600'
                  : 'hover:text-slate-900'
              }`}
            >
              Chuỗi tự động
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'code'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-emerald-600'
                  : 'hover:text-slate-900'
              }`}
            >
              Mã nguồn
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className={`transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'guide'
                  ? 'text-slate-900 underline underline-offset-8 decoration-2 decoration-emerald-600'
                  : 'hover:text-slate-900'
              }`}
            >
              Hướng dẫn
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!customizedScript}
              className="hidden sm:inline-flex h-10 px-3.5 items-center gap-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>Sao chép</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!customizedScript}
              className="h-10 px-4 inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Tải .user.js</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1.5 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              AUTO SỰ KIỆN FCO v{meta?.version || '1.0.3'}
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
              <span>{config.queue.length} sự kiện trong chuỗi</span>
              {config.accounts.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700 font-medium">
                    {config.accounts.filter((a) => a.on).length}/{config.accounts.length} tài khoản
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {probing
                  ? 'Đang quét hạn sự kiện...'
                  : `${expiredCount} trang hết hạn đã tự lọc`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{meta ? `${meta.lineCount.toLocaleString('vi-VN')} dòng` : 'Đang tải...'}</span>
              <span aria-hidden="true">·</span>
              <span>{meta ? formatBytes(meta.byteSize) : '—'}</span>
            </div>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit md:hidden"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'builder'}
              onClick={() => setActiveTab('builder')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'builder' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Chuỗi tự động
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'code'}
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'code' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Mã nguồn
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'guide'}
              onClick={() => setActiveTab('guide')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                activeTab === 'guide' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Hướng dẫn
            </button>
          </div>
        </div>

        {loading ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-3" aria-busy="true">
            <div className="h-5 w-48 bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-slate-100 rounded animate-pulse" />
            <div className="h-64 w-full bg-slate-100 rounded animate-pulse" />
          </div>
        ) : error ? (
          <div className="bg-white border border-red-200 rounded-xl p-8 text-center space-y-3">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => void loadScript()}
              className="h-10 px-4 inline-flex items-center gap-2 text-sm font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Thử tải lại</span>
            </button>
          </div>
        ) : activeTab === 'builder' ? (
          <AutomationBuilder
            config={config}
            onChange={setConfig}
            statusMap={statusMap}
            probing={probing}
            probeError={probeError}
            onRefreshStatus={() => void fetchLiveStatuses(true)}
            onCopyScript={handleCopy}
            copied={copied}
            onInspectCode={handleInspectCode}
            hasTemplate={Boolean(customizedScript)}
          />
        ) : activeTab === 'code' ? (
          <CodeViewer
            lines={lines}
            query={query}
            onQueryChange={setQuery}
            page={page}
            onPageChange={setPage}
          />
        ) : (
          <section className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Cách hoạt động AUTO SỰ KIỆN FCO v{meta?.version || '1.0.3'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Công cụ tự kiểm tra hạn từng sự kiện trực tiếp từ máy chủ Garena để lọc bỏ trang đã kết thúc, hỗ trợ chạy tuần tự nhiều tài khoản Garena (lưu cục bộ qua <span className="font-mono text-slate-800">GM_getValue / GM_setValue</span>) và gắn sẵn <span className="font-mono text-slate-800">@updateURL / @downloadURL</span> để Violentmonkey tự cập nhật từ GitHub <span className="font-mono text-slate-800">httsvb/fco</span>.
              </p>
            </div>
            {SETUP_STEPS.map((item, idx) => (
              <div key={item.title} className="p-6 flex gap-4">
                <span className="font-mono text-sm font-semibold text-emerald-700 tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
            {meta && (
              <div className="p-6 space-y-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Danh sách tên miền trong phạm vi Userscript ({meta.matches.length})
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 font-mono text-xs text-slate-700">
                  {meta.matches.map((m) => (
                    <li key={m} className="truncate">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
