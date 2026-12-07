import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  AlertTriangle,
  CloudRain,
  Satellite,
  History,
  FileText,
  SlidersHorizontal,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  Settings,
  User,
  X,
} from 'lucide-react';

export interface NavItem {
  name: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Risk Map', path: '/risk-map', icon: MapPin },
  { name: 'Alerts', path: '/alerts', icon: AlertTriangle },
  { name: 'Weather', path: '/weather', icon: CloudRain },
  { name: 'Satellite Data', path: '/satellite', icon: Satellite },
  { name: 'Historical Analysis', path: '/historical', icon: History },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Simulation', path: '/simulation', icon: SlidersHorizontal },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-slate-950 text-slate-200 border-r border-slate-800 transition-all duration-200 ease-in-out
          lg:static lg:translate-x-0
          ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'lg:w-20' : 'lg:w-64'}
        `}
      >
        {/* Brand / Logo Area */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white shadow-sm">
              <ShieldAlert className="h-6 w-6" />
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold tracking-tight text-white truncate">
                  Landslide EarlyWarn
                </span>
                <span className="text-[10px] text-slate-400 font-medium truncate uppercase tracking-wider">
                  Risk Assessment System
                </span>
              </div>
            )}
          </div>

          {/* Close button for mobile */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onCloseMobile}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-rose-600/15 text-rose-400 border border-rose-500/30'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                  } ${collapsed ? 'justify-center' : ''}`
                }
                title={collapsed ? item.name : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer / Profile / Settings Area */}
        <div className="p-3 border-t border-slate-800/80 space-y-1">
          <button
            onClick={() => {}}
            className={`flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-900 hover:text-slate-100 ${
              collapsed ? 'justify-center' : ''
            }`}
            title={collapsed ? 'Settings' : undefined}
          >
            <Settings className="h-5 w-5 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>

          <div
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 bg-slate-900/60 ${
              collapsed ? 'justify-center' : ''
            }`}
            title={collapsed ? 'Operator Session' : undefined}
          >
            <div className="h-7 w-7 rounded-full bg-slate-700 flex items-center justify-center shrink-0 text-slate-300">
              <User className="h-4 w-4" />
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-xs font-semibold text-white truncate">System User</span>
                <span className="text-[10px] text-slate-400">
                  Local Session
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <div className="hidden lg:block pt-1">
            <button
              onClick={onToggleCollapse}
              className="flex w-full items-center justify-center py-1.5 rounded-md text-slate-500 hover:text-slate-300 hover:bg-slate-900 text-xs gap-1 transition-colors"
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <>
                  <ChevronLeft className="h-4 w-4" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
