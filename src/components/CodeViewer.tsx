import { useMemo } from 'react';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { getSliceWindow, searchLines } from '../utils/scriptParser';

interface CodeViewerProps {
  lines: string[];
  query: string;
  onQueryChange: (q: string) => void;
  page: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
}

const QUICK_JUMPS = [
  { label: 'Cấu hình Chuỗi Auto', query: 'ORCH_DEFAULTS' },
  { label: 'Engine đổi web', query: 'function orchTick' },
  { label: 'All-Star 2026', query: 'allstar.fconline.garena.vn' },
  { label: 'Vùng cấm Shop', query: 'OFFLIMIT_RE' },
];

export function CodeViewer({
  lines,
  query,
  onQueryChange,
  page,
  onPageChange,
  pageSize = 200,
}: CodeViewerProps) {
  const isSearching = query.trim().length > 0;

  const searchResult = useMemo(
    () => (isSearching ? searchLines(lines, query, 300) : { hits: [], totalMatches: 0 }),
    [lines, query, isSearching],
  );

  const windowInfo = useMemo(
    () => getSliceWindow(lines.length, page, pageSize),
    [lines.length, page, pageSize],
  );

  const visibleRows = useMemo(() => {
    if (isSearching) {
      return searchResult.hits;
    }
    return lines
      .slice(windowInfo.startIndex, windowInfo.endIndex)
      .map((text, idx) => ({ lineNumber: windowInfo.startIndex + idx + 1, text }));
  }, [isSearching, searchResult.hits, lines, windowInfo.startIndex, windowInfo.endIndex]);

  const jumpToLine = (lineNumber: number) => {
    onQueryChange('');
    const targetPage = Math.floor((lineNumber - 1) / pageSize) + 1;
    onPageChange(targetPage);
  };

  return (
    <section aria-label="Trình xem mã nguồn" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex flex-col gap-3 p-4 border-b border-slate-200 bg-slate-50/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[260px] max-w-md">
            <label htmlFor="code-search-input" className="sr-only">
              Tìm trong mã nguồn
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="code-search-input"
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Tìm trong mã nguồn (vd: allstar, HAS_ALLSTAR)..."
              className="w-full h-10 pl-9 pr-9 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-600 tabular-nums">
            {isSearching ? (
              <span>
                Tìm thấy <strong className="text-slate-900">{searchResult.totalMatches.toLocaleString('vi-VN')}</strong> dòng khớp
                {searchResult.totalMatches > 300 ? ' (hiển thị 300 đầu tiên)' : ''}
              </span>
            ) : (
              <div className="flex items-center gap-2">
                <span>
                  Dòng {(windowInfo.startIndex + 1).toLocaleString('vi-VN')}–{windowInfo.endIndex.toLocaleString('vi-VN')} / {lines.length.toLocaleString('vi-VN')}
                </span>
                <div className="flex items-center gap-1 ml-2">
                  <button
                    type="button"
                    onClick={() => onPageChange(windowInfo.page - 1)}
                    disabled={windowInfo.page <= 1}
                    aria-label="Trang trước"
                    className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-xs font-mono text-slate-700 whitespace-nowrap">
                    {windowInfo.page} / {windowInfo.totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => onPageChange(windowInfo.page + 1)}
                    disabled={windowInfo.page >= windowInfo.totalPages}
                    aria-label="Trang sau"
                    className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500">Đi nhanh:</span>
          {QUICK_JUMPS.map((item) => {
            const active = query === item.query;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onQueryChange(active ? '' : item.query)}
                className={`px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-h-[560px] overflow-auto bg-slate-950 text-slate-100">
        {visibleRows.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-sm text-slate-300">Không có dòng nào khớp với "{query}".</p>
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="mt-3 px-4 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          </div>
        ) : (
          <table className="w-full border-collapse font-mono text-xs leading-6">
            <tbody>
              {visibleRows.map((row) => (
                <tr key={row.lineNumber} className="hover:bg-slate-900/90">
                  <td className="w-16 px-3 py-0.5 text-right select-none text-slate-500 border-r border-slate-800/80 align-top tabular-nums">
                    {isSearching ? (
                      <button
                        type="button"
                        onClick={() => jumpToLine(row.lineNumber)}
                        title={`Mở xung quanh dòng ${row.lineNumber}`}
                        className="text-emerald-400 hover:underline"
                      >
                        {row.lineNumber}
                      </button>
                    ) : (
                      row.lineNumber
                    )}
                  </td>
                  <td className="px-4 py-0.5 whitespace-pre text-slate-100">
                    {row.text || ' '}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
