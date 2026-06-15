import { useState } from 'react';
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
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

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

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const currentBreadcrumb = breadcrumbMap[location.pathname] || '首页';

  return (
    <div className="min-h-screen flex bg-[#FDF5E6]">
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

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

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B8860B] to-[#8B4513] flex items-center justify-center text-white">
                <User className="w-5 h-5" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-[#5D3A1A]">张班长</p>
                <p className="text-xs text-[#8B7355]">酿酒车间 · 甲班</p>
              </div>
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
    </div>
  );
}
