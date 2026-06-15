import { useState, useRef, useEffect } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Droplets,
  Flame,
  Shuffle,
  Warehouse,
  ArrowUpDown,
  Wine,
  Package,
  ChevronRight,
  User,
  Bell,
  Menu,
  X,
  Download,
  Upload,
  RotateCcw,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import ConfirmDialog from './ConfirmDialog';
import Modal from './Modal';

interface NavItem {
  path: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  { path: '/', label: '首页', icon: Home },
  { path: '/moisten-grain', label: '粮食润粮', icon: Droplets },
  { path: '/steaming', label: '蒸煮糊化', icon: Flame },
  { path: '/fermentation-prep', label: '配糟入窖', icon: Shuffle },
  { path: '/cellar-fermentation', label: '窖池发酵', icon: Warehouse },
  { path: '/distillation', label: '起窖蒸馏', icon: ArrowUpDown },
  { path: '/quality-selection', label: '量质摘酒', icon: Wine },
  { path: '/stock-in', label: '基酒入库', icon: Package }
];

const breadcrumbMap: Record<string, string> = {
  '/': '首页',
  '/moisten-grain': '粮食润粮',
  '/steaming': '蒸煮糊化',
  '/fermentation-prep': '配糟入窖',
  '/cellar-fermentation': '窖池发酵',
  '/distillation': '起窖蒸馏',
  '/quality-selection': '量质摘酒',
  '/stock-in': '基酒入库'
};

const formatDate = (d: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [importModeOpen, setImportModeOpen] = useState(false);
  const [pendingImportData, setPendingImportData] = useState<any>(null);
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const resetAllData = useStore((s) => s.resetAllData);
  const exportAllData = useStore((s) => s.exportAllData);
  const importAllData = useStore((s) => s.importAllData);

  const currentBreadcrumb = breadcrumbMap[location.pathname] || '首页';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleExport = () => {
    setDropdownOpen(false);
    const data = exportAllData();
    const totalCount =
      data.productionBatches.length +
      data.pits.length +
      data.moisteningRecords.length +
      data.steamingRecords.length +
      data.fermentationPrepRecords.length +
      data.fermentationRecords.length +
      data.distillationRecords.length +
      data.liquorCollectionRecords.length +
      data.baseLiquorInventories.length;
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `白酒酿造数据-${formatDate(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    alert(`导出成功，共 ${totalCount} 条数据`);
  };

  const handleImportClick = () => {
    setDropdownOpen(false);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const text = evt.target?.result as string;
        const parsed = JSON.parse(text);
        setPendingImportData(parsed);
        setImportModeOpen(true);
      } catch (err) {
        alert('文件解析失败，请检查文件格式');
      }
    };
    reader.readAsText(file, 'utf-8');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImportConfirm = (mode: 'overwrite' | 'merge') => {
    if (!pendingImportData) return;
    const success = importAllData(pendingImportData, mode);
    setImportModeOpen(false);
    setPendingImportData(null);
    if (success) {
      alert('导入成功');
      window.location.reload();
    } else {
      alert('导入失败：数据格式错误');
    }
  };

  const handleResetClick = () => {
    setDropdownOpen(false);
    setResetConfirmOpen(true);
  };

  const handleResetConfirm = () => {
    resetAllData();
    setResetConfirmOpen(false);
    alert('已重置为初始数据');
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex bg-[#FDF5E6]">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />

      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 flex flex-col bg-gradient-to-b from-[#4A2A0F] to-[#5D3A1A] text-[#FDF5E6] transition-all duration-300',
          collapsed ? 'lg:w-16' : 'lg:w-60',
          mobileOpen ? 'w-60 translate-x-0' : 'w-60 -translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-[#8B4513]/30">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#B8860B] flex items-center justify-center text-white font-bold">
                酒
              </div>
              <span className="font-bold text-lg whitespace-nowrap">窖池车间管理</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 mx-auto rounded-lg bg-[#B8860B] flex items-center justify-center text-white font-bold">
              酒
            </div>
          )}
          <button
            className="lg:hidden p-1 hover:bg-white/10 rounded"
            onClick={() => setMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group',
                    isActive
                      ? 'bg-[#B8860B] text-white shadow-lg shadow-[#B8860B]/30'
                      : 'hover:bg-white/10 text-[#F5DEB3] hover:text-white'
                  )
                }
              >
                <Icon className={cn('w-5 h-5 shrink-0', collapsed && 'mx-auto')} />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#8B4513]/30 p-3">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-full py-2 rounded-lg hover:bg-white/10 transition-colors text-[#F5DEB3] hover:text-white"
          >
            <Menu className={cn('w-5 h-5 transition-transform', collapsed && 'rotate-180')} />
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#D2B48C]/50 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-[#F5DEB3]/50 transition-colors"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5 text-[#5D3A1A]" />
            </button>

            <nav className="flex items-center gap-2 text-sm">
              <span className="text-[#8B7355]">白酒酿造窖池车间管理系统</span>
              <ChevronRight className="w-4 h-4 text-[#D2B48C]" />
              <span className="text-[#5D3A1A] font-medium">{currentBreadcrumb}</span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-[#F5DEB3]/50 transition-colors">
              <Bell className="w-5 h-5 text-[#5D3A1A]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#8B2500]" />
            </button>

            <div className="h-8 w-px bg-[#D2B48C]" />

            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-[#F5DEB3]/50 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B8860B] to-[#8B4513] flex items-center justify-center text-white">
                  <User className="w-5 h-5" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-medium text-[#5D3A1A]">张班长</p>
                    <ChevronDown className={cn('w-4 h-4 text-[#8B7355] transition-transform', dropdownOpen && 'rotate-180')} />
                  </div>
                  <p className="text-xs text-[#8B7355]">酿酒车间 · 甲班</p>
                </div>
                <ChevronDown className={cn('w-4 h-4 text-[#8B7355] md:hidden transition-transform', dropdownOpen && 'rotate-180')} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-[#D2B48C]/50 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <button
                    onClick={handleExport}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#FDF5E6] transition-colors text-[#5D3A1A]"
                  >
                    <Download className="w-4 h-4 text-[#B8860B]" />
                    <span className="text-sm font-medium">导出所有数据</span>
                  </button>
                  <button
                    onClick={handleImportClick}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#FDF5E6] transition-colors text-[#5D3A1A]"
                  >
                    <Upload className="w-4 h-4 text-[#4682B4]" />
                    <span className="text-sm font-medium">导入数据</span>
                  </button>
                  <button
                    onClick={handleResetClick}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#FDF5E6] transition-colors text-[#5D3A1A]"
                  >
                    <RotateCcw className="w-4 h-4 text-[#8B2500]" />
                    <span className="text-sm font-medium">重置为初始数据</span>
                  </button>
                  <div className="my-2 border-t border-[#D2B48C]/50" />
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-[#FDF5E6] transition-colors text-[#8B7355]">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">退出登录</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <Outlet />
        </main>

        <footer className="h-10 border-t border-[#D2B48C]/50 bg-white/50 flex items-center justify-center text-xs text-[#8B7355]">
          白酒酿造窖池车间管理系统 © 2026 · 传统工艺 · 匠心酿造
        </footer>
      </div>

      <ConfirmDialog
        open={resetConfirmOpen}
        title="确认重置数据"
        message="确定要把所有数据恢复到初始状态吗？当前所有已保存数据将被清除！"
        confirmText="确定重置"
        cancelText="取消"
        type="danger"
        onConfirm={handleResetConfirm}
        onCancel={() => setResetConfirmOpen(false)}
      />

      <Modal open={importModeOpen} title="选择导入方式" onClose={() => { setImportModeOpen(false); setPendingImportData(null); }} width="max-w-sm">
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/30">
            <div className="w-10 h-10 rounded-full bg-[#B8860B]/20 flex items-center justify-center shrink-0">
              <Upload className="w-5 h-5 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#5D3A1A]">导入操作不可撤销</p>
              <p className="text-xs text-[#8B7355] mt-1">请选择以下导入方式：</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleImportConfirm('overwrite')}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-[#8B2500]/30 hover:border-[#8B2500] hover:bg-[#8B2500]/5 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#8B2500]/10 flex items-center justify-center">
                <RotateCcw className="w-6 h-6 text-[#8B2500]" />
              </div>
              <span className="text-sm font-bold text-[#8B2500]">覆盖</span>
              <span className="text-xs text-[#8B7355] text-center">用导入数据替换所有现有数据</span>
            </button>
            <button
              onClick={() => handleImportConfirm('merge')}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-[#4682B4]/30 hover:border-[#4682B4] hover:bg-[#4682B4]/5 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-[#4682B4]/10 flex items-center justify-center">
                <ArrowUpDown className="w-6 h-6 text-[#4682B4]" />
              </div>
              <span className="text-sm font-bold text-[#4682B4]">合并</span>
              <span className="text-xs text-[#8B7355] text-center">按ID合并，导入数据优先级高</span>
            </button>
          </div>
          <button
            onClick={() => { setImportModeOpen(false); setPendingImportData(null); }}
            className="w-full py-2.5 text-[#8B7355] text-sm hover:text-[#5D3A1A] transition-colors"
          >
            取消导入
          </button>
        </div>
      </Modal>
    </div>
  );
}
