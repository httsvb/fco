import { FormEvent, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import {
  FcoAccountItem,
  maskPassword,
  mergeAccountLists,
  normalizeAccountUsername,
  parseAccountsBulk,
} from '../utils/multiAccount';

interface MultiAccountSectionProps {
  enabled: boolean;
  accounts: FcoAccountItem[];
  onChange: (next: { multiAccEnabled: boolean; accounts: FcoAccountItem[] }) => void;
}

export function MultiAccountSection({
  enabled,
  accounts,
  onChange,
}: MultiAccountSectionProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [showBulk, setShowBulk] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [bulkNotice, setBulkNotice] = useState<string | null>(null);

  const activeCount = accounts.filter((a) => a.on).length;

  const handleToggleEnabled = (checked: boolean) => {
    onChange({ multiAccEnabled: checked, accounts });
  };

  const handleAddSingle = (e: FormEvent) => {
    e.preventDefault();
    const u = normalizeAccountUsername(username);
    const p = password.trim();
    if (!u || !p) {
      setFormError('Vui lòng nhập đầy đủ cả tài khoản và mật khẩu.');
      return;
    }
    const merged = mergeAccountLists(accounts, [{ u, p, on: true }]);
    onChange({
      multiAccEnabled: accounts.length === 0 ? true : enabled,
      accounts: merged,
    });
    setUsername('');
    setPassword('');
    setFormError(null);
    setBulkNotice(null);
  };

  const handleImportBulk = () => {
    const parsed = parseAccountsBulk(bulkText);
    if (parsed.length === 0) {
      setBulkNotice(
        'Chưa nhận diện được dòng hợp lệ. Dùng định dạng tk|mk hoặc tk:mk (mỗi dòng 1 tài khoản).',
      );
      return;
    }
    const merged = mergeAccountLists(accounts, parsed);
    onChange({
      multiAccEnabled: accounts.length === 0 ? true : enabled,
      accounts: merged,
    });
    setBulkText('');
    setBulkNotice(`Đã thêm / cập nhật ${parsed.length} tài khoản (tổng ${merged.length}).`);
  };

  const handleToggleAccount = (targetUser: string) => {
    const key = targetUser.toLowerCase();
    onChange({
      multiAccEnabled: enabled,
      accounts: accounts.map((a) =>
        a.u.toLowerCase() === key ? { ...a, on: !a.on } : a,
      ),
    });
  };

  const handleDeleteAccount = (targetUser: string) => {
    const key = targetUser.toLowerCase();
    const nextList = accounts.filter((a) => a.u.toLowerCase() !== key);
    onChange({
      multiAccEnabled: nextList.length === 0 ? false : enabled,
      accounts: nextList,
    });
  };

  const handleClearAll = () => {
    onChange({ multiAccEnabled: false, accounts: [] });
    setBulkNotice(null);
  };

  return (
    <section
      aria-label="Quản lý nhiều tài khoản Garena"
      className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200"
    >
      <div className="p-5 flex items-start justify-between gap-3">
        <div className="flex-1 space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">
              Nhiều tài khoản (Multi-Acc)
            </h2>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Nhập danh sách tài khoản Garena để tool tự đăng xuất acc cũ, đăng nhập acc mới và nhận sự kiện lần lượt cho từng tài khoản.
          </p>
        </div>

        <span
          data-testid="multi-acc-count"
          className="text-xs font-mono font-medium text-emerald-700 tabular-nums whitespace-nowrap shrink-0 pt-0.5"
        >
          {accounts.length === 0
            ? '0 tài khoản'
            : `${activeCount}/${accounts.length} đang bật`}
        </span>
      </div>

      <div className="p-5 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => handleToggleEnabled(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
          />
          <span className="text-sm text-slate-800 leading-snug">
            <strong className="font-medium block text-slate-900">
              Bật chế độ tự chạy tuần tự nhiều tài khoản
            </strong>
            <span className="text-xs text-slate-500">
              Chạy xong toàn bộ sự kiện cho Acc 1 sẽ tự đổi sang Acc 2, Acc 3... (nếu Garena hỏi CAPTCHA/2FA, tool dừng chờ bạn xác nhận).
            </span>
          </span>
        </label>

        <form onSubmit={handleAddSingle} className="space-y-2.5" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-5 space-y-1">
              <label
                htmlFor="multi-acc-username"
                className="block text-xs font-medium text-slate-700"
              >
                Tài khoản Garena
              </label>
              <input
                id="multi-acc-username"
                type="text"
                autoComplete="off"
                spellCheck={false}
                placeholder="Tên đăng nhập / Email"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (formError) setFormError(null);
                }}
                className="w-full h-9 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
            </div>

            <div className="sm:col-span-4 space-y-1">
              <label
                htmlFor="multi-acc-password"
                className="block text-xs font-medium text-slate-700"
              >
                Mật khẩu
              </label>
              <div className="relative">
                <input
                  id="multi-acc-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Mật khẩu Garena"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  className="w-full h-9 pl-3 pr-9 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 inline-flex items-center justify-center text-slate-500 hover:text-slate-800 rounded"
                >
                  {showPassword ? (
                    <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-9 px-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thêm tài khoản</span>
              </button>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs text-rose-600">
              {formError}
            </p>
          )}
        </form>

        <div className="border border-slate-200 rounded-lg bg-slate-50/70">
          <button
            type="button"
            onClick={() => setShowBulk((prev) => !prev)}
            aria-expanded={showBulk}
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 min-w-0">
              {showBulk ? (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>Dán danh sách nhiều tài khoản (mỗi dòng tk|mk hoặc tk:mk)</span>
            </span>
            <span className="text-slate-400 whitespace-nowrap shrink-0">
              {showBulk ? 'Thu gọn' : 'Mở nhanh'}
            </span>
          </button>

          {showBulk && (
            <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-slate-200/80">
              <label htmlFor="multi-acc-bulk" className="sr-only">
                Danh sách nhiều tài khoản định dạng tk|mk
              </label>
              <textarea
                id="multi-acc-bulk"
                rows={4}
                spellCheck={false}
                placeholder={'taikhoan1|matkhau1\ntaikhoan2|matkhau2\ntaikhoan3:matkhau3'}
                value={bulkText}
                onChange={(e) => {
                  setBulkText(e.target.value);
                  if (bulkNotice) setBulkNotice(null);
                }}
                className="w-full p-2.5 font-mono text-xs bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleImportBulk}
                  className="h-8 px-3 inline-flex items-center justify-center text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
                >
                  Nhập danh sách
                </button>
                {bulkNotice && (
                  <span className="text-xs text-slate-600">{bulkNotice}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {accounts.length > 0 ? (
        <div className="divide-y divide-slate-200">
          <div className="px-5 py-2 bg-slate-50 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">
              Danh sách tài khoản ({accounts.length})
            </span>
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-medium text-rose-600 hover:text-rose-700 transition-colors"
            >
              Xóa tất cả
            </button>
          </div>

          <ul className="divide-y divide-slate-200">
            {accounts.map((acc, index) => (
              <li
                key={acc.u.toLowerCase()}
                className="px-5 py-2.5 flex items-center gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <input
                  id={`acc-cb-${index}`}
                  type="checkbox"
                  checked={acc.on}
                  onChange={() => handleToggleAccount(acc.u)}
                  aria-label={`Bật tài khoản ${acc.u}`}
                  className="h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer shrink-0"
                />
                <span className="w-6 font-mono text-xs font-semibold text-emerald-700 tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 min-w-0 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span
                    className={`font-mono text-sm truncate ${
                      acc.on ? 'font-medium text-slate-900' : 'text-slate-400 line-through'
                    }`}
                  >
                    {acc.u}
                  </span>
                  <span className="font-mono text-xs text-slate-400 select-none">
                    {maskPassword(acc.p)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAccount(acc.u)}
                  aria-label={`Xóa tài khoản ${acc.u}`}
                  className="h-7 w-7 inline-flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-colors shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="px-5 py-4 text-xs text-slate-500">
          Chưa có tài khoản nào trong danh sách. Nếu để trống, tool chạy bình thường trên tài khoản bạn đang đăng nhập sẵn.
        </div>
      )}

      <div className="px-5 py-3.5 bg-slate-50/60 flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
        <Lock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong className="font-medium text-slate-700">Riêng tư:</strong> Mật khẩu chỉ lưu cục bộ khi bạn tải/sao chép file <span className="font-mono text-slate-700">.user.js</span> — không gửi lên máy chủ hay GitHub. Nếu dùng bản <strong className="font-medium text-slate-700">tự cập nhật qua GitHub</strong>, bạn hãy nhập tài khoản trực tiếp ngay trong ngăn <strong className="font-medium text-slate-700">Nhiều tài khoản (Multi-Acc)</strong> trên bảng điều khiển của tool ở trang sự kiện (lưu riêng trong Violentmonkey trên máy bạn).
        </span>
      </div>
    </section>
  );
}
